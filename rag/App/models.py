import requests
from typing import Dict, Any
from config import settings

class ESGModelClient:
    @staticmethod
    def predict(esg_type: str, model_params: Dict[str, Any]):
        url = f"{settings.ESG_GATEWAY_URL}/{esg_type.lower()}/ensemble"
        response = requests.post(url, json=model_params)
        response.raise_for_status()
        return response.json()

class LLMClient:
    @staticmethod
    def generate(prompt: str, model: str = None):
        model = model or settings.DEFAULT_LLM
        url = f"{settings.LLM_GATEWAY_URL}/{model}/generate"
        response = requests.post(url, json={"prompt": prompt})
        response.raise_for_status()
        return response.json()["response"]