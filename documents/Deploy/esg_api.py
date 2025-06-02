from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, validator
from typing import Optional, Dict, Any, List
import httpx
import chromadb
import asyncio
import logging
import os
import json
from contextlib import asynccontextmanager
import time
from enum import Enum

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Configuration
CHROMA_DIR = os.getenv("CHROMA_DIR", r"C:\Users\PC\Desktop\ESG DEEP CORTEX CHROMA DB DOCKER\chroma_db")
OLLAMA_EMBED_ENDPOINT = os.getenv("OLLAMA_EMBED_ENDPOINT", "http://localhost:90/nomic-embed-text/api/embeddings")

# LLM Endpoints Configuration
LLM_ENDPOINTS = {
    "smollm2-360m": {
        "url": "http://localhost:90/smollm2-360m/api/generate",
        "model_name": "smollm2:360m"
    },
    "llama3-1b": {
        "url": "http://localhost:90/llama3-1b/api/generate", 
        "model_name": "llama3.2:1b"
    },
    "qwen3-06b": {
        "url": "http://localhost:90/qwen3-06b/api/generate",
        "model_name": "qwen3:0.6b"
    }
}

DEFAULT_MODEL = "qwen3-06b"  # Default model to use if not specified

# Global variables for ChromaDB client and HTTP client
chroma_client = None
http_client = None

class ESGType(str, Enum):
    ENVIRONMENT = "Environnement"
    GOVERNANCE = "Gouvernance" 
    SOCIAL = "Social"

class ESGAnalysisRequest(BaseModel):
    esg_type: ESGType = Field(..., description="ESG category to analyze")
    esg_subtype: Optional[str] = Field(None, description="ESG subcategory for more targeted search")
    esg_target: Optional[str] = Field(None, description="Specific ESG target or goal")
    esg_target_metrics: Optional[Dict[str, Any]] = Field(None, description="ESG metrics data")
    prompt: str = Field(..., description="Analysis request or question")
    model_preference: Optional[str] = Field(DEFAULT_MODEL, description="Preferred LLM model")
    max_context_chunks: Optional[int] = Field(5, description="Maximum RAG context chunks", ge=1, le=10)
    
    @validator('model_preference')
    def validate_model(cls, v):
        if v and v not in LLM_ENDPOINTS:
            raise ValueError(f"Model must be one of: {list(LLM_ENDPOINTS.keys())}")
        return v or DEFAULT_MODEL

class ESGAnalysisResponse(BaseModel):
    generated_text: str
    model_used: str
    rag_context_used: bool
    context_chunks_count: int
    processing_time_seconds: float

class HealthResponse(BaseModel):
    status: str
    chroma_db_connected: bool
    available_collections: List[str]
    available_models: List[str]
    embedding_service_status: str

class ModelsResponse(BaseModel):
    available_models: List[str]
    default_model: str
    model_endpoints: Dict[str, str]

class RAGService:
    def __init__(self, chroma_client, embed_endpoint: str):
        self.chroma_client = chroma_client
        self.embed_endpoint = embed_endpoint
        
    async def get_embeddings(self, text: str) -> Optional[List[float]]:
        """Get embeddings for text using the embedding service"""
        try:
            data = {
                "model": "nomic-embed-text:v1.5",
                "prompt": text.strip()[:7000],  # Truncate to stay within limits
                "stream": False
            }
            
            # Use the global http_client directly, don't use 'async with'
            response = await http_client.post(
                self.embed_endpoint,
                json=data,
                timeout=30.0
            )
        
            if response.status_code == 200:
                result = response.json()
                return result.get("embedding")
            else:
                logger.error(f"Embedding service error: {response.status_code}")
                return None
                    
        except Exception as e:
            logger.error(f"Error getting embeddings: {str(e)}")
            return None
    
    async def search_context(self, esg_type: ESGType, query: str, 
                           esg_subtype: Optional[str] = None,
                           esg_target: Optional[str] = None,
                           max_chunks: int = 5) -> Dict[str, Any]:
        """Search for relevant context using RAG"""
        try:
            # Get collection for the ESG type
            collection_name = f"esg_{esg_type.value.lower()}"
            collection = self.chroma_client.get_collection(collection_name)
            # Enhance query with subtype and target if provided
            enhanced_query = query
            if esg_subtype:
                enhanced_query += f" {esg_subtype}"
            if esg_target:
                enhanced_query += f" {esg_target}"
            # Get query embeddings
            query_embedding = await self.get_embeddings(enhanced_query)
          
            if not query_embedding:
                return {"chunks": [], "error": "Could not generate query embeddings"}
            
            # Search ChromaDB
            results = collection.query(
                query_embeddings=[query_embedding],
                n_results=max_chunks,
                include=["documents", "metadatas", "distances"]
            )
            print(f"Search results: {results}")
            
            # Format results
            chunks = []
            if results["documents"] and results["documents"][0]:
                for i, (doc, metadata, distance) in enumerate(zip(
                    results["documents"][0],
                    results["metadatas"][0],
                    results["distances"][0]
                )):
                    chunks.append({
                        "content": doc,
                        "metadata": metadata,
                        "relevance_score": 1 - distance,  # Convert distance to similarity
                        "rank": i + 1
                    })
            
            return {
                "chunks": chunks,
                "collection_used": collection_name,
                "query_enhanced": enhanced_query
            }
            
        except Exception as e:
            logger.error(f"Error in RAG search: {str(e)}")
            return {"chunks": [], "error": str(e)}

class LLMService:
    @staticmethod
    async def generate_response(model_name: str, prompt: str) -> Dict[str, Any]:
        """Generate response from specified LLM"""
        if model_name not in LLM_ENDPOINTS:
            raise ValueError(f"Unknown model: {model_name}")
        
        endpoint_config = LLM_ENDPOINTS[model_name]
        
        try:
            data = {
                "model": endpoint_config["model_name"],
                "prompt": prompt,
                "stream": False
            }
            
            # Use the global http_client directly, don't use 'async with'
            response = await http_client.post(
                endpoint_config["url"],
                json=data,
                timeout=120.0  # Longer timeout for generation
            )
                
            if response.status_code == 200:
                result = response.json()
                return {
                    "generated_text": result.get("response", ""),
                    "success": True
                }
            else:
                logger.error(f"LLM service error: {response.status_code} - {response.text}")
                return {
                    "generated_text": "",
                    "success": False,
                    "error": f"HTTP {response.status_code}"
                }
                    
        except Exception as e:
            logger.error(f"Error calling LLM {model_name}: {str(e)}")
            return {
                "generated_text": "",
                "success": False,
                "error": str(e)
            }

def construct_enriched_prompt(request: ESGAnalysisRequest, rag_context: Dict[str, Any]) -> str:
    """Construct enriched prompt with RAG context and ESG metrics"""
    
    prompt_parts = []
    
    # Add system context
    prompt_parts.append(f"""You are an ESG (Environmental, Social, Governance) analysis expert. 
You are analyzing {request.esg_type.value} aspects of ESG performance.""")
    
    # Add RAG context if available
    if rag_context["chunks"]:
        prompt_parts.append("\n--- RELEVANT ESG KNOWLEDGE BASE ---")
        for i, chunk in enumerate(rag_context["chunks"][:3], 1):  # Limit to top 3 for prompt size
            prompt_parts.append(f"\nContext {i} (Relevance: {chunk['relevance_score']:.2f}):")
            prompt_parts.append(f"Source: {chunk['metadata'].get('source_file', 'Unknown')}")
            prompt_parts.append(f"Content: {chunk['content'][:500]}...")  # Truncate for prompt size
    
    # Add ESG specifics
    if request.esg_subtype:
        prompt_parts.append(f"\n--- ESG SUBTYPE ---\n{request.esg_subtype}")
    
    if request.esg_target:
        prompt_parts.append(f"\n--- ESG TARGET ---\n{request.esg_target}")
    
    # Add metrics if provided
    if request.esg_target_metrics:
        prompt_parts.append(f"\n--- ESG METRICS DATA ---")
        prompt_parts.append(json.dumps(request.esg_target_metrics, indent=2))
    
    # Add user prompt
    prompt_parts.append(f"\n--- USER REQUEST ---\n{request.prompt}")
    
    # Add instruction
    prompt_parts.append(f"""\n--- INSTRUCTIONS ---
Based on the above context, ESG knowledge, and metrics data, provide a comprehensive analysis.
Focus on {request.esg_type.value} aspects and be specific about recommendations and insights.
If metrics are provided, include quantitative analysis where relevant.""")
    
    return "\n".join(prompt_parts)

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager"""
    global chroma_client, http_client
    
    # Startup
    logger.info("Starting ESG RAG Analysis API...")
    
    try:
        # Initialize ChromaDB client
        chroma_client = chromadb.PersistentClient(path=CHROMA_DIR)
        logger.info("ChromaDB client initialized")
        
        # Initialize HTTP client
        http_client = httpx.AsyncClient(
            timeout=httpx.Timeout(connect=10.0, read=120.0, write=10.0, pool=10.0)
        )
        logger.info("HTTP client initialized")
        
        # Test embedding service
        rag_service = RAGService(chroma_client, OLLAMA_EMBED_ENDPOINT)
        test_embedding = await rag_service.get_embeddings("test")
        if test_embedding:
            logger.info("✓ Embedding service is working")
        else:
            logger.warning("⚠ Embedding service test failed - RAG may not work properly")
        
        logger.info("✓ ESG RAG Analysis API started successfully")
        
    except Exception as e:
        logger.error(f"Failed to initialize services: {str(e)}")
        raise
    
    yield
    
    # Shutdown
    logger.info("Shutting down ESG RAG Analysis API...")
    if http_client:
        await http_client.aclose()
    logger.info("✓ ESG RAG Analysis API stopped")

# Initialize FastAPI app
app = FastAPI(
    title="ESG RAG Analysis API",
    description="FastAPI wrapper for ESG analysis using RAG and multiple LLM endpoints",
    version="1.0.0",
    lifespan=lifespan
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency to get RAG service
async def get_rag_service() -> RAGService:
    if not chroma_client:
        raise HTTPException(status_code=503, detail="ChromaDB client not initialized")
    return RAGService(chroma_client, OLLAMA_EMBED_ENDPOINT)

@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    
    chroma_connected = False
    collections = []
    embedding_status = "disconnected"
    
    try:
        if chroma_client:
            collections = [col.name for col in chroma_client.list_collections()]
            chroma_connected = True
            
        # Test embedding service
        rag_service = RAGService(chroma_client, OLLAMA_EMBED_ENDPOINT) if chroma_client else None
        if rag_service:
            test_embedding = await rag_service.get_embeddings("test")
            embedding_status = "connected" if test_embedding else "error"
        
    except Exception as e:
        logger.error(f"Health check error: {str(e)}")
    
    return HealthResponse(
        status="healthy" if chroma_connected else "degraded",
        chroma_db_connected=chroma_connected,
        available_collections=collections,
        available_models=list(LLM_ENDPOINTS.keys()),
        embedding_service_status=embedding_status
    )

@app.get("/models", response_model=ModelsResponse)
async def get_available_models():
    """Get available LLM models"""
    return ModelsResponse(
        available_models=list(LLM_ENDPOINTS.keys()),
        default_model=DEFAULT_MODEL,
        model_endpoints={name: config["url"] for name, config in LLM_ENDPOINTS.items()}
    )

@app.post("/analyze", response_model=ESGAnalysisResponse)
async def analyze_esg(
    request: ESGAnalysisRequest,
    rag_service: RAGService = Depends(get_rag_service)
):
    """
    Main ESG analysis endpoint using RAG and LLM generation
    """
    start_time = time.time()
    
    try:
        logger.info(f"Starting ESG analysis for {request.esg_type.value}")
        
        # Step 1: Get RAG context
        rag_context = await rag_service.search_context(
            esg_type=request.esg_type,
            query=request.prompt,
            esg_subtype=request.esg_subtype,
            esg_target=request.esg_target,
            max_chunks=request.max_context_chunks
        )
        
        
        context_used = len(rag_context.get("chunks", []))
        logger.info(f"Retrieved {context_used} context chunks from RAG")
        
        # Step 2: Construct enriched prompt
        enriched_prompt = construct_enriched_prompt(request, rag_context)
        logger.debug(f"Enriched prompt length: {len(enriched_prompt)} characters")
        
        # Step 3: Generate response using selected LLM
        llm_response = await LLMService.generate_response(
            model_name=request.model_preference,
            prompt=enriched_prompt
        )
        
        if not llm_response.get("success"):
            raise HTTPException(
                status_code=502,
                detail=f"LLM generation failed: {llm_response.get('error', 'Unknown error')}"
            )
        
        processing_time = time.time() - start_time
        logger.info(f"ESG analysis completed in {processing_time:.2f}s")
        
        return ESGAnalysisResponse(
            generated_text=llm_response["generated_text"],
            model_used=request.model_preference,
            rag_context_used=context_used > 0,
            context_chunks_count=context_used,
            processing_time_seconds=round(processing_time, 2)
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in ESG analysis: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

@app.get("/collections/{esg_type}/stats")
async def get_collection_stats(esg_type: ESGType):
    """Get statistics for a specific ESG collection"""
    try:
        if not chroma_client:
            raise HTTPException(status_code=503, detail="ChromaDB not available")
        
        collection_name = f"esg_{esg_type.value.lower()}"
        collection = chroma_client.get_collection(collection_name)
        
        count = collection.count()
        
        # Get sample metadata to understand the collection structure
        sample_results = collection.peek(limit=5)
        sample_metadata = sample_results.get("metadatas", [])
        
        # Extract unique source files
        source_files = set()
        for metadata in sample_metadata:
            if metadata and "source_file" in metadata:
                source_files.add(metadata["source_file"])
        
        return {
            "collection_name": collection_name,
            "esg_type": esg_type.value,
            "total_chunks": count,
            "sample_source_files": list(source_files)[:10],  # Show first 10
            "total_source_files": len(source_files)
        }
        
    except Exception as e:
        logger.error(f"Error getting collection stats: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/test-rag")
async def test_rag_search(
    esg_type: ESGType,
    query: str,
    max_chunks: int = 3,
    rag_service: RAGService = Depends(get_rag_service)
):
    """Test RAG search functionality"""
    try:
        results = await rag_service.search_context(
            esg_type=esg_type,
            query=query,
            max_chunks=max_chunks
        )
        
        return {
            "query": query,
            "esg_type": esg_type.value,
            "results_count": len(results.get("chunks", [])),
            "collection_used": results.get("collection_used"),
            "enhanced_query": results.get("query_enhanced"),
            "chunks": results.get("chunks", [])
        }
        
    except Exception as e:
        logger.error(f"Error in RAG test: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")