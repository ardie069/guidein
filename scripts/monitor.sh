#!/bin/bash

# Real-time monitoring dashboard untuk development
# Menampilkan status semua services dalam satu tampilan

clear

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

# Header
echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║     Perjalanan Adventure - Real-time Monitor Dashboard     ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Function to check service
check_service() {
    local name=$1
    local check_cmd=$2
    local status_icon=""
    local status_color=""
    
    if eval "$check_cmd" > /dev/null 2>&1; then
        status_icon="✓"
        status_color="${GREEN}"
    else
        status_icon="✗"
        status_color="${RED}"
    fi
    
    printf "%-25s [${status_color}%s${NC}]\n" "$name" "$status_icon"
}

# Services Check
echo -e "${CYAN}Services Status:${NC}"
echo "───────────────────────────────────────────────────────────"

check_service "Nginx" "docker exec perjalanan-nginx curl -sf http://localhost/health"
check_service "API Server" "docker exec perjalanan-api curl -sf http://localhost:3000/health"
check_service "Database" "docker exec perjalanan-db pg_isready -U postgres"

echo ""

# Container Status
echo -e "${CYAN}Container Status:${NC}"
echo "───────────────────────────────────────────────────────────"
docker ps --filter "name=perjalanan" --format "{{.Names}}\t{{.Status}}" | while read container status; do
    if [ -n "$container" ]; then
        if echo "$status" | grep -q "Up"; then
            printf "%-25s ${GREEN}%s${NC}\n" "$container" "$status"
        else
            printf "%-25s ${RED}%s${NC}\n" "$container" "$status"
        fi
    fi
done

echo ""

# Resource Usage
echo -e "${CYAN}Resource Usage:${NC}"
echo "───────────────────────────────────────────────────────────"
docker stats --no-stream --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}" | tail -n +2

echo ""

# Network Status
echo -e "${CYAN}Network Information:${NC}"
echo "───────────────────────────────────────────────────────────"
echo -e "Nginx:      ${YELLOW}http://localhost${NC}"
echo -e "API:        ${YELLOW}http://localhost:3000${NC}"
echo -e "Database:   ${YELLOW}localhost:5432${NC}"

echo ""

# Recent Logs
echo -e "${CYAN}Recent Events (last 5):${NC}"
echo "───────────────────────────────────────────────────────────"
docker-compose logs --tail=5 --timestamps=false 2>/dev/null | tail -10

echo ""
echo -e "${BLUE}Last updated: $(date '+%Y-%m-%d %H:%M:%S')${NC}"
echo ""
