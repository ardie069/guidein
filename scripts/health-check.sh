#!/bin/bash

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "=== Docker Health Monitor ==="
echo "Monitoring containers at $(date)"
echo ""

# Check nginx
echo -n "Checking Nginx... "
if docker exec perjalanan-nginx curl -f http://localhost/health > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Healthy${NC}"
else
    echo -e "${RED}✗ Unhealthy${NC}"
    echo "Attempting to restart Nginx..."
    docker restart perjalanan-nginx
fi

# Check API
echo -n "Checking API... "
if docker exec perjalanan-api curl -f http://localhost:3000/health > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Healthy${NC}"
else
    echo -e "${RED}✗ Unhealthy${NC}"
    echo "Attempting to restart API..."
    docker restart perjalanan-api
fi

# Check Database
echo -n "Checking Database... "
if docker exec perjalanan-db pg_isready -U postgres > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Healthy${NC}"
    
    # Check database connection
    if docker exec perjalanan-db psql -U postgres -d guidein -c "SELECT 1" > /dev/null 2>&1; then
        echo -e "  ${GREEN}✓ Connection test passed${NC}"
    else
        echo -e "  ${RED}✗ Connection test failed${NC}"
    fi
else
    echo -e "${RED}✗ Unhealthy${NC}"
    echo "Attempting to restart Database..."
    docker restart perjalanan-db
fi

echo ""
echo "=== Container Status ==="
docker ps --filter "name=perjalanan" --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

echo ""
echo "=== Memory Usage ==="
docker stats --no-stream --format "table {{.Container}}\t{{.MemUsage}}" perjalanan-nginx perjalanan-api perjalanan-db 2>/dev/null || echo "Stats not available"
