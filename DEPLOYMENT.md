# Perjalanan Adventure - Setup Guide

## 🚀 Quick Start dengan Reverse Proxy & Auto Healing

### Prerequisites

- Docker & Docker Compose
- curl (untuk health checks)

### 1. Initial Setup

```bash
# Copy environment file
cp .env.example .env

# Build dan start services
docker-compose up -d

# Verify services
bash scripts/health-check.sh
```

### 2. Auto Healing Setup

Untuk development, ada 2 cara setup:

#### Option A: Manual Health Check (Best for Development)

```bash
# Run health check anytime
bash scripts/health-check.sh

# Or dengan auto-restart on failure
watch -n 60 bash scripts/health-check.sh  # Run setiap 60 detik
```

#### Option B: Cron Job (For Server)

```bash
# Edit crontab
crontab -e

# Add this line untuk check every 5 minutes:
*/5 * * * * /path/to/perjalanan-adventure/scripts/cron-heal.sh

# View cron logs (Linux):
tail -f /var/log/perjalanan-heal.log
```

### 3. Monitoring & Logs

```bash
# View container logs
docker-compose logs -f nginx
docker-compose logs -f api
docker-compose logs -f db

# Check container status
docker ps --filter "name=perjalanan"

# Stats real-time
docker stats
```

### 4. Access Services

| Service         | URL                     | Status    |
| --------------- | ----------------------- | --------- |
| API             | http://localhost:3000   | Direct    |
| Health          | http://localhost/health | Via Nginx |
| API (via Nginx) | http://localhost/api/\* | Proxied   |

### 5. Database Backup

Database backup otomatis setiap 24 jam ke `/var/lib/postgresql/backup/`

```bash
# Manual backup
docker exec perjalanan-db pg_dump -U postgres -d guidein > backup.sql

# Restore dari backup
docker exec -i perjalanan-db psql -U postgres -d guidein < backup.sql
```

### 6. Troubleshooting

#### API Service Mati

```bash
# Manual restart
docker restart perjalanan-api

# Atau gunakan auto-heal
bash scripts/auto-heal.sh perjalanan-api
```

#### Database Hilang

```bash
# Check database status
docker exec perjalanan-db psql -U postgres -d guidein -c "SELECT 1"

# If corrupt, reset
docker-compose down -v
docker-compose up -d
```

#### Nginx Error

```bash
# Check nginx config
docker exec perjalanan-nginx nginx -t

# Reload nginx
docker exec perjalanan-nginx nginx -s reload
```

### 7. Health Check Features

- **Automatic Restart**: Services dengan `restart: unless-stopped` auto-restart jika crash
- **Health Probes**: Setiap service punya health check endpoint
- **Upstream Retry**: Nginx automatically retry jika API fails (2 attempts)
- **Connection Pooling**: Postgres dengan max_connections=200 untuk handle load

### 8. Nginx Configuration

Config sudah include:

- ✅ Reverse proxy ke API
- ✅ Gzip compression
- ✅ Static asset caching (7 days)
- ✅ Connection pooling & keepalive
- ✅ Failed upstream retry logic
- ✅ CORS headers support (jika diperlukan)
- ✅ SSL/TLS ready (uncomment di nginx.conf)

### 9. Production Deployment

Untuk production di VPS:

1. Install Nginx langsung di OS
2. Docker hanya untuk backend & database
3. Update `docker-compose.yml`: remove nginx service, change api port ke 3000 internal only
4. Nginx di server forward ke `localhost:3000`

## 📊 Architecture

```
User Request
    ↓
Nginx (Reverse Proxy) - Port 80/443
    ↓
API Service (NestJS) - Port 3000 (internal)
    ↓
PostgreSQL Database - Port 5432 (internal)
```

## ⚙️ Environment Variables

Default values di `.env.example`. Dapat di-override saat startup:

```bash
DATABASE_URL=... docker-compose up -d
```

## 🔍 Monitoring Commands

```bash
# Real-time health check
watch -n 30 'docker ps --filter "name=perjalanan" && curl -s http://localhost/health | jq'

# Check disk usage
docker system df

# Clean up old resources
docker system prune -a
```

---

**Last Updated**: January 2026
