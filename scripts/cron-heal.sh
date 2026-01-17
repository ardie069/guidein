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

# Array dari containers yang ingin di-monitor
containers=("perjalanan-nginx" "perjalanan-api" "perjalanan-db")

for container in "${containers[@]}"; do
    if ! docker ps --filter "name=$container" --filter "status=running" | grep -q "$container"; then
        log_message "Container $container is DOWN. Attempting recovery..."
        bash "$SCRIPT_DIR/auto-heal.sh" "$container" >> "$LOG_FILE" 2>&1
    fi
done

log_message "Health check cycle completed"
