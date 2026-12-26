# ESG RAG Analysis API - Docker Deployment

## Project Structure
After setting up, your project structure should look like this:

```
ESG DEEP CORTEX CHROMA DB DOCKER/
├── API/
│   ├── esg_api.py
│   └── __pycache__/
├── chroma_db/
│   ├── [your existing ChromaDB data]
│   └── chroma.sqlite3
├── Deploy/
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── nginx.conf
│   └── .dockerignore
├── requirements.txt
└── [other folders...]
```

## Setup Instructions

### 1. Create the Deploy Directory and Files
Navigate to your project root and create the Deploy folder with all the necessary files:

```bash
cd "C:\Users\PC\Desktop\ESG DEEP CORTEX CHROMA DB DOCKER"
mkdir Deploy
```

Then place the following files in the `Deploy/` folder:
- `Dockerfile`
- `docker-compose.yml`
- `nginx.conf`
- `.dockerignore`

### 2. Update Your API Configuration (Optional)
If your LLM endpoints are running on the host machine, you might need to update the endpoints in your `esg_api.py` to use host networking:

```python
# Replace localhost with host.docker.internal for Windows/Mac
# or use the host IP address for Linux
LLM_ENDPOINTS = {
    "smollm2-360m": {
        "url": "http://host.docker.internal:90/smollm2-360m/api/generate",
        "model_name": "smollm2:360m"
    },
    # ... other endpoints
}

OLLAMA_EMBED_ENDPOINT = "http://host.docker.internal:90/nomic-embed-text/api/embeddings"
```

### 3. Build and Run with Docker Compose

Navigate to the Deploy directory:
```bash
cd Deploy
```

Build and start the services:
```bash
docker-compose up --build -d
```

### 4. Verify Deployment

Check if services are running:
```bash
docker-compose ps
```

Check logs:
```bash
docker-compose logs -f esg-api
docker-compose logs -f nginx
```

Test the API:
```bash
curl http://localhost:70/health
```

### 5. Access Your API

Your ESG RAG Analysis API will be available at:
- **Main endpoint**: `http://localhost:70`
- **Health check**: `http://localhost:70/health`
- **API documentation**: `http://localhost:70/docs` (FastAPI auto-generated)

## Management Commands

### Stop services:
```bash
docker-compose down
```

### Stop and remove volumes:
```bash
docker-compose down -v
```

### View logs:
```bash
docker-compose logs -f [service-name]
```

### Rebuild after code changes:
```bash
docker-compose up --build -d
```

### Scale the API service:
```bash
docker-compose up --scale esg-api=2 -d
```

## Environment Variables

You can customize the deployment by setting environment variables in the `docker-compose.yml` file:

- `CHROMA_DIR`: Path to ChromaDB data directory (default: `/app/chroma_data`)
- `CHROMA_BACKUP_DIR`: Path to backup directory
- `OLLAMA_EMBED_ENDPOINT`: Embedding service endpoint

## Troubleshooting

### Common Issues:

1. **Port 70 already in use**:
   - Change the external port in `docker-compose.yml`: `"8070:80"` instead of `"70:80"`

2. **ChromaDB permission issues**:
   - Ensure the `chroma_db` directory has proper permissions:
   ```bash
   chmod -R 755 ../chroma_db
   ```

3. **LLM endpoints not accessible**:
   - Update the endpoints to use `host.docker.internal` instead of `localhost`
   - Or add your services to the same Docker network

4. **API not responding**:
   - Check logs: `docker-compose logs esg-api`
   - Verify health check: `curl http://localhost:70/health`

### Health Monitoring

The setup includes health checks for the API service. You can monitor the health status:

```bash
docker-compose ps  # Shows health status
docker inspect esg-rag-api | grep Health  # Detailed health info
```

## Production Considerations

For production deployment, consider:

1. **Security**: Add authentication, rate limiting, and input validation
2. **SSL/TLS**: Configure HTTPS in nginx
3. **Monitoring**: Add logging aggregation and monitoring tools
4. **Scaling**: Use container orchestration platforms like Kubernetes
5. **Backup**: Regular backup of ChromaDB data
6. **Resource Limits**: Set memory and CPU limits in docker-compose.yml

## Data Persistence

The ChromaDB data is persisted through volume mounting. Your existing `chroma_db` directory is mounted into the container, so your data will be preserved across container restarts.

## Network Architecture

```
Internet → nginx (port 70) → ESG API (internal port 70) → ChromaDB (volume mount)
```

The nginx reverse proxy handles:
- Load balancing (if scaling)
- CORS headers
- Request timeouts
- Static file serving
- SSL termination (when configured)