FROM python:3.10-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    libgomp1 \
    && rm -rf /var/lib/apt/lists/*

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Copy ML models specifically (optional extra step to guarantee it)
RUN mkdir -p /app/Models
COPY ./Models /app/Models

# Expose port for uvicorn
EXPOSE 8000

# Start FastAPI app (production mode)
CMD ["uvicorn", "predictor:app", "--host", "0.0.0.0", "--port", "8000"]