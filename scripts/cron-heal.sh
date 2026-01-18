#!/bin/bash

# Cron wrapper untuk auto healing dengan interval
# Run: */5 * * * * /path/to/scripts/cron-heal.sh (every 5 minutes)

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG_FILE="/var/log/perjalanan-heal.log"

# Buat log directory jika belum ada
mkdir -p /var/log

# Function untuk log
log_message() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" >> "$LOG_FILE"
}

log_message "Starting health check cycle..."

# Detect production mode: no nginx container, nginx runs on host
if ! docker ps --filter "name=perjalanan-nginx" --format "{{.Names}}" | grep -q "perjalanan-nginx"; then
    PRODUCTION_MODE=1
else
    PRODUCTION_MODE=0
fi

# Always check API via host port (dev: 0.0.0.0:3000, prod: 127.0.0.1:3000)
if curl -sf http://127.0.0.1:3000/health > /dev/null 2>&1; then
    log_message "API: Healthy"
else
    log_message "API: Unhealthy, attempting restart..."
    docker restart perjalanan-api >> "$LOG_FILE" 2>&1 || true
fi

# Database health
if docker exec perjalanan-db pg_isready -U postgres > /dev/null 2>&1; then
    log_message "DB: Healthy"
else
    log_message "DB: Unhealthy, attempting restart..."
    docker restart perjalanan-db >> "$LOG_FILE" 2>&1 || true
fi

# Nginx health: container (dev) or system service (prod)
if [ "$PRODUCTION_MODE" = "0" ]; then
    # Dev: check nginx container
    if docker ps --filter "name=perjalanan-nginx" --filter "status=running" | grep -q "perjalanan-nginx"; then
        if docker exec perjalanan-nginx curl -sf http://localhost/health > /dev/null 2>&1; then
            log_message "Nginx (container): Healthy"
        else
            log_message "Nginx (container): Unhealthy, attempting restart..."
            docker restart perjalanan-nginx >> "$LOG_FILE" 2>&1 || true
        fi
    else
        log_message "Nginx (container): DOWN, attempting restart..."
        docker start perjalanan-nginx >> "$LOG_FILE" 2>&1 || true
    fi
else
    # Prod: nginx on host
    if systemctl is-active --quiet nginx; then
        if curl -sf http://127.0.0.1/health > /dev/null 2>&1; then
            log_message "Nginx (system): Healthy"
        else
            log_message "Nginx (system): Unhealthy health endpoint, restarting service..."
            sudo systemctl restart nginx >> "$LOG_FILE" 2>&1 || true
        fi
    else
        log_message "Nginx (system): INACTIVE, starting service..."
        sudo systemctl start nginx >> "$LOG_FILE" 2>&1 || true
    fi
fi

log_message "Health check cycle completed"
