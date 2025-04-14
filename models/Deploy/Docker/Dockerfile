# Dockerfile

FROM python:3.10-slim

WORKDIR /app

COPY . .

RUN pip install --no-cache-dir fastapi uvicorn pandas openpyxl

EXPOSE 8000

CMD ["uvicorn", "deploy.predictor:app", "--host", "0.0.0.0", "--port", "8000"]
