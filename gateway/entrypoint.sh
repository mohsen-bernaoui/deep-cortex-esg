#!/bin/bash
set -e

echo "Starting Ollama server in background..."
OLLAMA_HOST=${OLLAMA_HOST:-0.0.0.0:11434}

# Start Ollama server in background
ollama serve &

# Wait for Ollama server to be ready
echo "Waiting for Ollama server at $OLLAMA_HOST to be ready..."
until curl -s "http://$OLLAMA_HOST/tags" > /dev/null; do
  sleep 1
done

echo "Pulling model: ${OLLAMA_MODEL}"
ollama pull "${OLLAMA_MODEL}"

# Now bring the server to the foreground
fg %1
