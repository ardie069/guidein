# VPS Production Deployment Guide

## 📋 Prerequisites

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install dependencies
sudo apt install -y docker.io docker-compose nginx curl wget git certbot python3-certbot-nginx

# Add user ke docker group
sudo usermod -aG docker $USER
newgrp docker

# Enable services
sudo systemctl enable docker nginx
```

## 🔧 Setup Steps

### 1. Clone Repository & Setup

```bash
# Clone repo
git clone https://github.com/khoirxz/guidein.git
cd guidein

# Copy environment file
cp .env.example .env

# Edit .env dengan production values
nano .env
```

### 2. Build Application

```bash
# Install dependencies
pnpm install

# Build backend
pnpm build --filter=backend

# Create dist folder
cd apps/backend && npm run build
```

### 3. Docker Setup (Development/Staging)

```bash
# Untuk development dengan Nginx di Docker
docker-compose up -d

# Verify
docker-compose ps
bash scripts/health-check.sh
```

### 4. Production Setup (Nginx di Server OS)

#### A. Start Docker Services (tanpa Nginx)

```bash
# Use production compose file
docker-compose -f docker-compose.prod.yml up -d

# Verify
docker ps
```

#### B. Setup Nginx di Server

```bash
# Copy config
sudo cp nginx.prod.conf /etc/nginx/sites-available/perjalanan-adventure

# Enable site
sudo ln -s /etc/nginx/sites-available/perjalanan-adventure /etc/nginx/sites-enabled/

# Test config
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

#### C. Setup SSL (Let's Encrypt)

```bash
# Generate certificate
sudo certbot certonly --nginx -d yourdomain.com -d www.yourdomain.com

# Update nginx.prod.conf dengan domain path
sudo nano /etc/nginx/sites-available/perjalanan-adventure

# Reload Nginx
sudo nginx -s reload
```

### 5. Auto-Healing Setup

#### Option A: Systemd Service

```bash
# Create service file
sudo nano /etc/systemd/system/perjalanan-heal.service
```

Paste ini:

```ini
[Unit]
Description=Perjalanan Adventure Auto Heal Service
After=docker.service
Requires=docker.service

[Service]
Type=simple
User=root
WorkingDirectory=/path/to/perjalanan-adventure
ExecStart=/bin/bash /path/to/perjalanan-adventure/scripts/cron-heal.sh
Restart=on-failure
RestartSec=60

[Install]
WantedBy=multi-user.target
```

Aktifkan:

```bash
sudo systemctl daemon-reload
sudo systemctl enable perjalanan-heal
sudo systemctl start perjalanan-heal

# Check status
sudo systemctl status perjalanan-heal
```

#### Option B: Cron Job

```bash
# Edit crontab
sudo crontab -e

# Add line:
*/5 * * * * /path/to/perjalanan-adventure/scripts/cron-heal.sh

# View logs
sudo tail -f /var/log/perjalanan-heal.log
```

### 6. Monitoring & Logging

```bash
# Docker logs
docker logs -f perjalanan-api
docker logs -f perjalanan-db

# Nginx logs
sudo tail -f /var/log/nginx/perjalanan-access.log
sudo tail -f /var/log/nginx/perjalanan-error.log

# System logs
sudo journalctl -u docker -f
sudo journalctl -u nginx -f
```

## 🔍 Maintenance

### Database Backup

```bash
# Manual backup
docker exec perjalanan-db pg_dump -U postgres -d guidein > backup-$(date +%Y%m%d).sql

# Automated backup (add to crontab)
0 2 * * * docker exec perjalanan-db pg_dump -U postgres -d guidein > /backups/db-$(date +\%Y\%m\%d).sql

# Restore
docker exec -i perjalanan-db psql -U postgres -d guidein < backup.sql
```

### Container Management

```bash
# Check status
docker ps -a

# View logs
docker logs -f <container_name>

# Restart service
docker restart perjalanan-api

# Stop all
docker-compose down

# Clean up
docker system prune -a
```

### Nginx Reload

```bash
# Test config
sudo nginx -t

# Reload (no downtime)
sudo nginx -s reload

# Restart (brief downtime)
sudo systemctl restart nginx
```

## 🚨 Troubleshooting

### API tidak respond

```bash
# Check if running
docker ps | grep perjalanan-api

# Check logs
docker logs -f perjalanan-api

# Restart
docker restart perjalanan-api

# Manual health check
curl http://127.0.0.1:3000/health
```

### Database connection failed

```bash
# Check database
docker exec perjalanan-db psql -U postgres -d guidein -c "SELECT 1"

# Check logs
docker logs -f perjalanan-db

# Restart
docker restart perjalanan-db
```

### Nginx error 502 Bad Gateway

```bash
# Check Nginx logs
sudo tail -f /var/log/nginx/perjalanan-error.log

# Verify upstream (API) is running
curl http://127.0.0.1:3000/health

# Reload Nginx config
sudo nginx -t && sudo nginx -s reload
```

### Disk space issue

```bash
# Check usage
df -h
docker system df

# Clean up Docker
docker system prune -a

# Clean old backups
find /backups -type f -mtime +30 -delete
```

## 📊 Monitoring Dashboard

Untuk real-time monitoring, bisa setup:

```bash
# Option 1: Portainer (Docker UI)
docker run -d -p 9000:9000 --name portainer \
  -v /var/run/docker.sock:/var/run/docker.sock \
  portainer/portainer-ce

# Access: http://server-ip:9000

# Option 2: Custom monitoring
# Gunakan scripts/health-check.sh dalam cron job
*/5 * * * * /path/to/scripts/health-check.sh >> /var/log/perjalanan-health.log
```

## 🔐 Security Best Practices

1. **Firewall**

```bash
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw enable
```

2. **Update regularly**

```bash
sudo apt update && sudo apt upgrade -y
```

3. **Backup database regularly**

```bash
# Automated daily backup
0 2 * * * docker exec perjalanan-db pg_dump -U postgres -d guidein | gzip > /backups/db-$(date +\%Y\%m\%d).sql.gz
```

4. **Monitor resource usage**

```bash
docker stats
df -h
```

## 📈 Performance Tuning

### Database

```sql
-- Increase connections (set di docker-compose)
POSTGRES_INITDB_ARGS="-c max_connections=200"

-- Add indexes untuk common queries
CREATE INDEX idx_bookings_user ON bookings(user_id);
```

### Nginx

```bash
# Tune worker processes di /etc/nginx/nginx.conf
worker_processes auto;
worker_connections 2048;
```

## ✅ Health Check Endpoints

```bash
# API health
curl http://yourdomain.com/health

# API direct
curl http://127.0.0.1:3000/health

# Database
docker exec perjalanan-db pg_isready -U postgres
```

---

**Document Version**: 1.0  
**Last Updated**: January 2026
