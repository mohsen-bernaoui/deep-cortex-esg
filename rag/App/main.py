from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Dict, Any, Optional
from .rag import ESGRetriever
from models import ESGModelClient, LLMClient
import json
import os
# uvicorn main:app --reload

app = FastAPI()
retriever = ESGRetriever()
esg_client = ESGModelClient()
llm_client = LLMClient()

class ESGRequest(BaseModel):
    esg_type: str  # "environnement", "social", or "gouvernance"
    model_params: Dict[str, Any]
    query: Optional[str] = None
    strategy: str = "ensemble"  # "ensemble" or "best"
    include_sources: bool = False  # Whether to include document sources in response

@app.on_event("startup")
async def startup_event():
    # Verify documents exist
    base_path = "../ESG Documents"
    for esg_type in ["Environnement", "Social", "Gouvernance"]:
        path = os.path.join(base_path, esg_type)
        if not os.path.exists(path):
            print(f"Warning: No documents found for {esg_type} at {path}")
        elif not os.listdir(path):
            print(f"Warning: Empty directory for {esg_type} at {path}")

@app.post("/predict")
async def predict(request: ESGRequest):
    try:
        # Validate ESG type
        if request.esg_type.lower() not in ["environnement", "social", "gouvernance"]:
            raise HTTPException(
                status_code=400,
                detail="Invalid ESG type. Must be one of: environnement, social, gouvernance"
            )
        
        # Get relevant documents
        context = ""
        sources = []
        if request.query:
            docs = retriever.get_relevant_documents(
                query=request.query,
                esg_type=request.esg_type
            )
            context = "\n\n".join([doc.page_content for doc in docs])
            sources = [doc.metadata for doc in docs] if request.include_sources else []
        
        # Get model predictions
        model_results = esg_client.predict(
            esg_type=request.esg_type,
            model_params=request.model_params
        )
        
        # Prepare prompt for LLM
        prompt = f"""
        ESG Analysis Request:
        - Type: {request.esg_type.capitalize()}
        - Context from documents: {context}
        - Model Results: {json.dumps(model_results, indent=2)}
        
        Task:
        1. Analyze the context documents and model results
        2. Provide a comprehensive analysis combining both sources
        3. Format response as JSON with:
           - "analysis": Detailed insights
           - "recommendations": Actionable suggestions
           - "confidence_score": 0-1 rating of confidence
        """
        
        # Get LLM response
        llm_response = llm_client.generate(prompt)
        
        try:
            response_data = json.loads(llm_response)
            if not isinstance(response_data, dict):
                raise ValueError("LLM response is not a JSON object")
        except (json.JSONDecodeError, ValueError) as e:
            response_data = {
                "analysis": llm_response,
                "recommendations": "Could not parse LLM response",
                "confidence_score": 0.5
            }
        
        # Build final response
        response = {
            "status": "success",
            "esg_type": request.esg_type,
            "strategy": request.strategy,
            "analysis": response_data.get("analysis", ""),
            "recommendations": response_data.get("recommendations", []),
            "confidence_score": response_data.get("confidence_score", 0.5),
            "model_results": model_results
        }
        
        if request.include_sources:
            response["sources"] = sources
        
        return response
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))