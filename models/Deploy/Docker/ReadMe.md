ESG Services: Build, Run & API Usage Guide
🚧 Build Docker Images
Run the following commands from the project root to build each ESG service:

bash
Copy
Edit
docker build -t esg-environnement -f Deploy/Docker/Dockerfile.environnement .
docker build -t esg-social -f Deploy/Docker/Dockerfile.social .
docker build -t esg-gouvernance -f Deploy/Docker/Dockerfile.gouvernance .
🚀 Run Docker Containers
Launch each service using the following commands:

bash
Copy
Edit
docker run -d -p 8000:8000 esg-environnement
docker run -d -p 8001:8001 esg-social
docker run -d -p 8002:8002 esg-gouvernance
📦 Alternatively: Use Docker Compose
To build and run all services at once:

bash
Copy
Edit
docker-compose -f Deploy/Docker/docker-compose.yml up --build
🌐 API Endpoints
Once running, the services can be accessed at:

Environment: http://localhost:80/environnement

Social: http://localhost:80/social

Governance: http://localhost:80/gouvernance

📁 List Available Models
To get a list of models for each ESG service, append /models to the endpoint:

GET /environnement/models

GET /social/models

GET /gouvernance/models

The response will be a JSON object:

json
Copy
Edit
{
  "Path": [
    "ModelName1",
    "ModelName2"
  ]
}
Note: A Path can contain one or multiple model names.

📊 Get Metrics from a Specific Model
To retrieve metrics from a specific model, use the /ensemble endpoint with two query parameters:

Endpoint structure:

/environnement/ensemble

/social/ensemble

/gouvernance/ensemble

Required query parameters:

model_path: the model path listed in the /models response

target_name: the specific model name you want to target

Example request:

http
Copy
Edit
GET /environnement/ensemble?model_path=some/path&target_name=ModelA