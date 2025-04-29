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
    target_name: str = Query(..., description="Target variable name (without .joblib extension)")
):
    """Return model results for specified target"""
    try:
        # Sanitize and construct full model path
        rel_path = clean_path(model_path)
        full_path = MODELS_BASE / rel_path
        
        if not full_path.exists():
            raise HTTPException(status_code=404, detail=f"Model path not found: {rel_path}")
        
        model_data = load_ensemble(full_path, target_name)
        
        return {
            "train": model_data['training_data'],
            "test_actual": model_data['test_data']['actual'],
            "test_predicted": model_data['test_data']['predicted'],
            "forecasts": model_data['forecasts'],
            "weights": model_data['weights'],
            "models": model_data['models'],
            "metadata": model_data['metadata'],
            "config": model_data['configuration']
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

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