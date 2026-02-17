#!/bin/bash

# QUICK REFERENCE - Perjalanan Adventure DevOps Commands

# Copy paste commands dari file ini untuk quick operations

echo "
╔════════════════════════════════════════════════════════════════════╗
║ QUICK REFERENCE CARD ║
║ Perjalanan Adventure - Docker & DevOps ║
╚════════════════════════════════════════════════════════════════════╝

🚀 STARTUP & SETUP
════════════════════════════════════════════════════════════════════

# First time setup (automatic)

bash scripts/setup.sh

# Or manual setup

cp .env.example .env
docker-compose up -d

# Start services

docker-compose up -d

# Stop services

docker-compose down

# Force stop

docker-compose kill

📊 MONITORING & HEALTH
════════════════════════════════════════════════════════════════════

# Real-time dashboard

bash scripts/monitor.sh

# Manual health check (once)

bash scripts/health-check.sh

# Continuous monitoring (every 30 seconds)

watch -n 30 bash scripts/health-check.sh

# View all logs

docker-compose logs -f

# View specific service

docker-compose logs -f api
docker-compose logs -f db
docker-compose logs -f nginx

# Check resource usage

docker stats

# Check container status

docker ps -a

🔄 AUTO HEALING & RESTART
════════════════════════════════════════════════════════════════════

# Auto heal specific container

bash scripts/auto-heal.sh perjalanan-api
bash scripts/auto-heal.sh perjalanan-db
bash scripts/auto-heal.sh perjalanan-nginx

# Restart service manually

docker restart perjalanan-api
docker restart perjalanan-db
docker restart perjalanan-nginx

# Restart all

docker-compose restart

🗄️ DATABASE OPERATIONS
════════════════════════════════════════════════════════════════════

# Access database CLI

docker exec -it perjalanan-db psql -U postgres -d guidein

# Manual backup

docker exec perjalanan-db pg_dump -U postgres -d guidein > backup.sql

# Restore from backup

docker exec -i perjalanan-db psql -U postgres -d guidein < backup.sql

# Test database connection

docker exec perjalanan-db pg_isready -U postgres

# Run SQL command

docker exec perjalanan-db psql -U postgres -d guidein -c \"SELECT 1\"

🌐 API & NGINX
════════════════════════════════════════════════════════════════════

# Test API directly

curl http://localhost:3000/health

# Test via Nginx

curl http://localhost/health

# Test full API route

curl http://localhost/api/your-endpoint

# Check Nginx config

docker exec perjalanan-nginx nginx -t

# Reload Nginx (no downtime)

docker exec perjalanan-nginx nginx -s reload

# Restart Nginx

docker restart perjalanan-nginx

🔧 DEBUGGING & LOGS
════════════════════════════════════════════════════════════════════

# Full logs with timestamps

docker-compose logs --timestamps

# Last 50 lines

docker-compose logs --tail=50

# Follow logs in real-time

docker-compose logs -f

# API debug logs

docker logs -f perjalanan-api

# Database logs

docker logs -f perjalanan-db

# Nginx error logs

docker exec perjalanan-nginx cat /var/log/nginx/error.log

🏗️ BUILD & DEPLOYMENT
════════════════════════════════════════════════════════════════════

# Build frontend

pnpm build --filter=backend

# Install dependencies

pnpm install

# Clean build

docker-compose down -v
docker-compose build --no-cache
docker-compose up -d

# Production deployment

docker-compose -f docker-compose.prod.yml up -d

🧹 CLEANUP & MAINTENANCE
════════════════════════════════════════════════════════════════════

# Remove stopped containers

docker container prune

# Remove unused images

docker image prune

# Remove unused volumes

docker volume prune

# Clean everything (WARNING: removes data!)

docker system prune -a

# Remove specific volume (WARNING!)

docker volume rm perjalanan-adventure_postgres_data

# View disk usage

docker system df

💾 BACKUP & RESTORE
════════════════════════════════════════════════════════════════════

# Full database backup

docker exec perjalanan-db pg_dump -U postgres -d guidein > backup-\$(date +%Y%m%d).sql

# Compressed backup

docker exec perjalanan-db pg_dump -U postgres -d guidein | gzip > backup-\$(date +%Y%m%d).sql.gz

# Restore full database

docker exec -i perjalanan-db psql -U postgres -d guidein < backup.sql

# List backups

docker exec perjalanan-db ls -la /var/lib/postgresql/backup/

📈 PERFORMANCE
════════════════════════════════════════════════════════════════════

# Check memory usage

docker stats --no-stream

# Top containers by memory

docker stats --no-stream --format \"table {{.Container}}\t{{.MemUsage}}\" | sort

# Check disk space

df -h

# Docker disk usage

docker system df

# View container config

docker inspect perjalanan-api

🔐 SECURITY & NETWORKING
════════════════════════════════════════════════════════════════════

# View networks

docker network ls

# Inspect network

docker network inspect perjalanan-adventure_app-network

# Check open ports

ss -tulpn | grep LISTEN

# View environment variables

docker exec perjalanan-api env

# Run command in container

docker exec perjalanan-api curl http://localhost:3000/health

⚠️ EMERGENCY
════════════════════════════════════════════════════════════════════

# Kill all containers

docker kill \$(docker ps -q)

# Reset everything (DANGER!)

docker-compose down -v && docker-compose up -d

# Emergency API restart

docker kill perjalanan-api && docker restart perjalanan-api

# Force remove container

docker rm -f perjalanan-api

📚 DOCUMENTATION
════════════════════════════════════════════════════════════════════

Development Guide: cat DEPLOYMENT.md
Production Guide: cat VPS_DEPLOYMENT.md
Setup Summary: cat SETUP_SUMMARY.md
Main README: cat README.md

💡 TIPS & TRICKS
════════════════════════════════════════════════════════════════════

# Auto-restart monitoring every 5 minutes

_/5 _ \* \* \* /path/to/scripts/cron-heal.sh

# Get IP address of service

docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' perjalanan-api

# Check if port is in use

lsof -i :3000
lsof -i :5432

# View real-time network stats

docker stats --format \"table {{.Container}}\t{{.NetIO}}\"

# Run specific container in background

docker run -d --name myservice image:tag

# Execute script in container

docker exec perjalanan-api bash -c 'your-command-here'

════════════════════════════════════════════════════════════════════

🆘 NEED HELP?

1. Check health: bash scripts/health-check.sh
2. View logs: docker-compose logs
3. Read docs: cat DEPLOYMENT.md | less
4. Monitor realtime: bash scripts/monitor.sh
5. Reset services: docker-compose restart

════════════════════════════════════════════════════════════════════
Last Updated: January 2026
"
