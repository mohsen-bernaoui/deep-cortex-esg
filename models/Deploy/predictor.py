from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
import joblib
import os
from pydantic import BaseModel
from typing import Dict, List, Optional
from datetime import datetime
from pathlib import Path
import json
# uvicorn predictor:app --reload
app = FastAPI(
    title="ESG Models API",
    description="API for serving Environnement, Social, and Gouvernance models",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Use relative path for Docker compatibility
project_root = Path("C:/Users/PC/Desktop/DeepCortex BETA/ESG Data New")
MODELS_BASE = project_root / "Models"

class ForecastRequest(BaseModel):
    steps: int = 12
    target_name: str
    model_path: str

def clean_path(path: str) -> Path:
    """Sanitize and normalize path input"""
    # Remove any leading/trailing slashes or dots
    path = path.strip("/\\.")
    # Replace any path manipulation attempts
    path = path.replace("../", "").replace("..\\", "")
    return Path(path)

def load_ensemble(model_path: Path, target_name: str):
    """Load the ensemble model from the specified path"""
    full_path = model_path / f"{target_name}.pkl"
    if not full_path.exists():
        raise HTTPException(
            status_code=404, 
            detail=f"Model for target '{target_name}' not found at path '{model_path}'"
        )
    
    try:
        return joblib.load(full_path)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error loading model: {str(e)}. You may need to re-save your models without TensorFlow objects."
        )

@app.get("/ensemble")
async def get_ensemble_results(
    model_path: str = Query(..., description="Relative path to model from Models directory"),
    target_name: str = Query(..., description="Target variable name (without .pkl extension)")
):
    """Return model results for specified target"""
    try:
        # Sanitize and construct full model path
        rel_path = clean_path(model_path)
        full_path = MODELS_BASE / rel_path
        
        if not full_path.exists():
            raise HTTPException(status_code=404, detail=f"Model path not found: {rel_path}")
        
        # Load the model data
        model_data = joblib.load(full_path / f"{target_name}.pkl")
        
        # Structure the response to match your saved format
        response = {
            "metadata": model_data.get('metadata', {}),
            "weights": model_data.get('weights', {}),
            "models": model_data.get('models', {}),
            "training_data": {
                "last_features": model_data.get('data', {}).get('training', {}).get('features', {}).get('last_values'),
                "feature_columns": model_data.get('data', {}).get('training', {}).get('features', {}).get('columns'),
                "target": model_data.get('data', {}).get('training', {}).get('target', {})
            },
            "test_data": {
                "actual": model_data.get('data', {}).get('testing', {}).get('actual', {}),
                "predicted": model_data.get('data', {}).get('testing', {}).get('predicted', {})
            },
            "forecasts": model_data.get('forecasts', {}),
            "configuration": model_data.get('configuration', {}),
            "scalers": model_data.get('scalers', {}),
            "performance_metrics": model_data.get('metadata', {}).get('performance_metrics', {})
        }
        
        # Add ensemble details if they exist
        if 'ensemble_details' in model_data:
            response.update({
                "ensemble_details": {
                    "weights": model_data['ensemble_details'].get('weights', {}),
                    "combined_predictions": model_data['ensemble_details'].get('combined_predictions', {})
                }
            })
        
        return response
        
    except FileNotFoundError:
        raise HTTPException(
            status_code=404,
            detail=f"Model file '{target_name}.pkl' not found in path '{rel_path}'"
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error loading model data: {str(e)}")

@app.get("/models")
async def list_available_models():
    """List all available models organized by directory structure"""
    available_models = {}
    
    for root, _, files in os.walk(MODELS_BASE):
        rel_path = Path(root).relative_to(MODELS_BASE)
        joblib_files = [f[:-7] for f in files if f.endswith('.joblib')]
        if joblib_files:
            available_models[str(rel_path)] = joblib_files
    
    return available_models