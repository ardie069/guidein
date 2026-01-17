#!/bin/bash

# Auto healing script untuk menangani masalah server

set -e

CONTAINER_NAME=$1
MAX_RETRIES=3
RETRY_DELAY=5

if [ -z "$CONTAINER_NAME" ]; then
    echo "Usage: $0 <container_name>"
    exit 1
fi

echo "Starting auto-heal for $CONTAINER_NAME..."

attempt=0
while [ $attempt -lt $MAX_RETRIES ]; do
    attempt=$((attempt + 1))
    
    echo "Attempt $attempt of $MAX_RETRIES..."
    
    # Try to restart container
    docker restart "$CONTAINER_NAME" 2>/dev/null || true
    
    sleep $RETRY_DELAY
    
    # Check if container is running
    if docker ps --filter "name=$CONTAINER_NAME" --filter "status=running" | grep -q "$CONTAINER_NAME"; then
        echo "✓ Container $CONTAINER_NAME recovered successfully"
        exit 0
    fi
done

echo "✗ Failed to recover $CONTAINER_NAME after $MAX_RETRIES attempts"
exit 1
