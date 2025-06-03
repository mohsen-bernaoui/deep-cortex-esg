# Use official Python image
FROM python:3.10-slim

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    python3-dev \
    && rm -rf /var/lib/apt/lists/*

# Set work directory
WORKDIR /app

# Copy requirements and install
COPY ../requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the application code
COPY ../API /app/API
COPY ../chroma_db /app/chroma_db

# Expose the port the app runs on
EXPOSE 70

# Command to run the application
CMD ["uvicorn", "API.esg_api:app", "--host", "0.0.0.0", "--port", "70", "--workers", "2"]