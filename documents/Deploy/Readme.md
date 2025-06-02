# ESG RAG Analysis API - Setup and Usage

## Requirements (requirements.txt)

```txt
fastapi==0.104.1
uvicorn[standard]==0.24.0
httpx==0.25.2
chromadb==0.4.18
pydantic==2.5.0
python-multipart==0.0.6
```

## Installation and Setup

```bash
# Install dependencies
pip install -r requirements.txt

# Set environment variables (optional)
export CHROMA_DIR="C:\Users\PC\Desktop\ESG DEEP CORTEX CHROMA DB DOCKER\chroma_db"
export OLLAMA_EMBED_ENDPOINT="http://localhost:90/nomic-embed-text/api/embeddings"

# Run the API
python esg_api.py
# Or with uvicorn directly:
uvicorn esg_api:app --host 0.0.0.0 --port 8000 --reload
```

## API Endpoints

### 1. Health Check
```bash
GET http://localhost:8000/health
```

### 2. Available Models
```bash
GET http://localhost:8000/models
```

### 3. Main Analysis Endpoint
```bash
POST http://localhost:8000/analyze
```

### 4. Collection Statistics
```bash
GET http://localhost:8000/collections/Environment/stats
GET http://localhost:8000/collections/Social/stats  
GET http://localhost:8000/collections/Governance/stats
```

### 5. Test RAG Search
```bash
POST http://localhost:8000/test-rag?esg_type=Environment&query=carbon emissions&max_chunks=3
```

## Usage Examples

### Example 1: Basic ESG Analysis

```python
import requests
import json

# Basic environment analysis
request_data = {
    "esg_type": "Environment",
    "esg_subtype": "carbon emissions",
    "esg_target": "net zero by 2030",
    "esg_target_metrics": {
        "current_emissions": 1500,
        "target_emissions": 0,
        "reduction_percentage": 100,
        "timeline_years": 7
    },
    "prompt": "Analyze our carbon emission reduction strategy and provide recommendations",
    "model_preference": "qwen3-06b",
    "max_context_chunks": 5
}

response = requests.post(
    "http://localhost:8000/analyze",
    json=request_data
)

result = response.json()
print(f"Analysis: {result['generated_text']}")
print(f"Model used: {result['model_used']}")
print(f"Context chunks: {result['context_chunks_count']}")
```

### Example 2: Social ESG Analysis

```python
request_data = {
    "esg_type": "Social",
    "esg_subtype": "diversity and inclusion",
    "esg_target": "achieve 50% gender diversity in leadership",
    "esg_target_metrics": {
        "current_female_leadership": 0.35,
        "target_female_leadership": 0.50,
        "total_leadership_positions": 20,
        "current_female_count": 7,
        "target_female_count": 10
    },
    "prompt": "Evaluate our diversity progress and suggest actionable steps to reach our target",
    "model_preference": "llama3-1b"
}

response = requests.post("http://localhost:8000/analyze", json=request_data)
```

### Example 3: Governance Analysis

```python
request_data = {
    "esg_type": "Governance", 
    "esg_subtype": "board independence",
    "esg_target": "maintain 75% independent board members",
    "esg_target_metrics": {
        "total_board_members": 12,
        "independent_members": 8,
        "independence_ratio": 0.67,
        "target_independence_ratio": 0.75
    },
    "prompt": "Assess our board governance structure and independence levels",
    "model_preference": "smollm2-360m"
}

response = requests.post("http://localhost:8000/analyze", json=request_data)
```

### Example 4: Testing RAG Search

```python
# Test what context is available for environmental topics
response = requests.post(
    "http://localhost:8000/test-rag",
    params={
        "esg_type": "Environment",
        "query": "renewable energy transition strategies",
        "max_chunks": 3
    }
)

rag_results = response.json()
print(f"Found {rag_results['results_count']} relevant chunks")
for chunk in rag_results['chunks']:
    print(f"Relevance: {chunk['relevance_score']:.2f}")
    print(f"Content preview: {chunk['content'][:200]}...")
```

## Configuration

### Adding New LLM Models

Edit the `LLM_ENDPOINTS` dictionary in the main code:

```python
LLM_ENDPOINTS = {
    "smollm2-360m": {
        "url": "http://localhost:90/smollm2-360m/api/generate",
        "model_name": "smollm2-360m"
    },
    "your-new-model": {
        "url": "http://localhost:90/your-new-model/api/generate", 
        "model_name": "your-new-model"
    }
}
```

### Environment Variables

- `CHROMA_DIR`: Path to ChromaDB database
- `OLLAMA_EMBED_ENDPOINT`: Embedding service endpoint

## Response Format

```json
{
    "generated_text": "Detailed ESG analysis and recommendations...",
    "model_used": "qwen3-06b",
    "rag_context_used": true,
    "context_chunks_count": 5,
    "processing_time_seconds": 3.45
}
```

## Error Handling

The API provides detailed error responses:

- `400`: Invalid request parameters
- `502`: LLM service unavailable
- `503`: ChromaDB or embedding service unavailable  
- `500`: Internal server error

## Features

✅ **RAG Integration**: Searches relevant ESG knowledge base
✅ **Multiple LLM Support**: Easy to add/remove models
✅ **Async Operations**: Non-blocking request handling
✅ **Comprehensive Logging**: Detailed operation logs
✅ **Error Handling**: Graceful error responses
✅ **Health Monitoring**: Service status endpoints
✅ **Flexible Configuration**: Environment-based config
✅ **CORS Support**: Cross-origin requests enabled
✅ **Input Validation**: Pydantic model validation
✅ **Performance Metrics**: Response timing included

## Production Considerations

1. **Rate Limiting**: Add rate limiting for production use
2. **Authentication**: Implement API key or OAuth
3. **Monitoring**: Add metrics collection (Prometheus/Grafana)
4. **Load Balancing**: Use multiple API instances
5. **Caching**: Cache frequent RAG queries
6. **Database Connection Pooling**: For high concurrency