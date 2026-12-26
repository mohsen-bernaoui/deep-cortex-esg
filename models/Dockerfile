# One image for the three model services. MODELS_SCOPE picks which pillar a container serves.
FROM python:3.10-slim
RUN apt-get update && apt-get install -y --no-install-recommends libgomp1 && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY Deploy/Docker/requirements.txt .
RUN pip install --no-cache-dir --root-user-action=ignore -r requirements.txt
COPY Deploy/predictor.py .
COPY Models /app/all-models
USER nobody
EXPOSE 8000
ENV MODELS_SCOPE=Environnement MODELS_BASE=/app/all-models/Environnement
CMD ["sh", "-c", "MODELS_BASE=/app/all-models/$MODELS_SCOPE exec uvicorn predictor:app --host 0.0.0.0 --port 8000"]
