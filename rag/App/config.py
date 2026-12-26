# Replace this:
from pydantic import BaseSettings

# With:
from pydantic_settings import BaseSettings
import os

class Settings(BaseSettings):
    # ESG Models Gateway
    ESG_GATEWAY_URL: str = os.getenv("ESG_GATEWAY_URL", "http://localhost:80")
    
    # LLM Models Gateway
    LLM_GATEWAY_URL: str = os.getenv("LLM_GATEWAY_URL", "http://localhost:9000")
    
    # Default LLM to use
    DEFAULT_LLM: str = os.getenv("DEFAULT_LLM", "llama3-1b")
    
    # ChromaDB settings
    CHROMA_PERSIST_DIR: str = os.getenv("CHROMA_PERSIST_DIR", "./chroma_db")
    EMBEDDING_MODEL: str = os.getenv("EMBEDDING_MODEL", "sentence-transformers/all-MiniLM-L6-v2")
    
    # Document paths
    ESG_DOCUMENTS_PATH: str = os.getenv("ESG_DOCUMENTS_PATH", "../ESG Documents")

settings = Settings()