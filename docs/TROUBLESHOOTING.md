# 🔧 Troubleshooting Guide

## Common Errors & Solutions

### 1. Build Error: `ERR_PNPM_RECURSIVE_EXEC_FIRST_FAIL`

**Error Message:**

```
🔨 Building backend...
 ERR_PNPM_RECURSIVE_EXEC_FIRST_FAIL  Command "build" not found
```

**Cause:** Script trying to run `pnpm build --filter=backend` dari root directory yang tidak memiliki build script.

**Solution:**

```bash
# ✅ Correct way - navigate to backend folder
cd apps/backend && npm run build && cd ../..

# ❌ Wrong way - don't use pnpm build --filter from root
pnpm build --filter=backend  # This will fail
```

**Jika sudah upgrade script:**

```bash
bash scripts/setup.sh
```

---

### 2. Docker Compose Error

**Error:** `Error response from daemon`

**Solution:**

```bash
# Check if Docker is running
sudo systemctl start docker

# Or if using Docker Desktop
docker ps  # Should return list of containers or empty

# If still fails, restart Docker
sudo systemctl restart docker
```

---

### 3. Port Already in Use

**Error:** `Error response from daemon: Ports are not available`

**Solution:**

```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or find and stop the container
docker ps | grep perjalanan
docker stop perjalanan-api

# Or use Docker to kill all containers
docker stop $(docker ps -q)
```

---

### 4. Database Connection Failed

**Error:** `connect ECONNREFUSED 127.0.0.1:5432`

**Solution:**

```bash
# Check if database container is running
docker ps | grep perjalanan-db

# If not running, restart it
docker restart perjalanan-db

# Wait a bit for database to be ready
sleep 5

# Test connection
docker exec perjalanan-db pg_isready -U postgres

# Check database logs
docker logs perjalanan-db
```

---

### 5. Nginx Configuration Error

**Error:** `invalid number of arguments in "proxy_pass" directive`

**Solution:**

```bash
# Check Nginx config syntax
docker exec perjalanan-nginx nginx -t

# If error, review nginx.conf
cat nginx.conf | grep -A 5 "proxy_pass"

# Reload config
docker exec perjalanan-nginx nginx -s reload
```

---

### 6. Health Check Endpoint Not Found

**Error:** `curl: (7) Failed to connect to localhost port 3000`

**Solution:**

```bash
# Check if API is running
docker ps | grep perjalanan-api

# Check API logs
docker logs perjalanan-api

# If error about health endpoint, ensure app.controller.ts has:
# @Get('health')
# healthCheck(): ...

# Restart API
docker restart perjalanan-api

# Test endpoint directly
curl http://localhost:3000/health
```

---

### 7. Prisma Migration Error

**Error:** `Error: P4001: Introspection failed`

**Solution:**

```bash
# Check database is accessible
docker exec perjalanan-db psql -U postgres -d guidein -c "SELECT 1"

# Run migrations manually
docker exec perjalanan-api sh -c "cd apps/backend && npx prisma migrate deploy"

# Or reset (WARNING: deletes data!)
docker exec perjalanan-api sh -c "cd apps/backend && npx prisma migrate reset --force"
```

---

### 8. Out of Memory / Disk Space

**Error:** `no space left on device` or containers keep crashing

**Solution:**

```bash
# Check disk usage
df -h

# Check Docker disk usage
docker system df

# Clean up Docker
docker system prune -a

# Remove specific volume (WARNING: deletes data!)
docker volume rm perjalanan-adventure_postgres_data

# Or clean up old containers/images
docker container prune
docker image prune
```

---

### 9. Permission Denied Errors

**Error:** `Permission denied` when running scripts

**Solution:**

```bash
# Make scripts executable
chmod +x scripts/*.sh

# Or do it for all:
find scripts -name "*.sh" -exec chmod +x {} \;

# Then run
bash scripts/setup.sh
```

---

### 10. Environment Variable Issues

**Error:** Variables not being read

**Solution:**

```bash
# Ensure .env file exists
ls -la .env

# Check file has correct values
cat .env | head

# If missing, copy from template
cp .env.example .env

# Edit with your values
nano .env

# Verify Docker picks up new values
docker-compose down
docker-compose up -d
```

---

## 🆘 Emergency Procedures

### Full Reset

```bash
# Stop everything
docker-compose down -v

# Remove all containers/images/volumes related to project
docker system prune -a

# Start fresh
docker-compose up -d
```

### Database is Corrupted

```bash
# Backup (if possible)
docker exec perjalanan-db pg_dump -U postgres -d guidein > backup-corrupted.sql

# Reset database (WARNING: deletes all data)
docker-compose down -v
docker-compose up -d

# Or use Prisma reset
docker exec perjalanan-api sh -c "cd apps/backend && npx prisma migrate reset --force"
```

### Nginx Won't Start

```bash
# Check config
docker exec perjalanan-nginx nginx -t

# Check detailed error
docker logs perjalanan-nginx

# Fix nginx.conf if needed
nano nginx.conf

# Rebuild Nginx container
docker-compose down
docker-compose up -d --build nginx
```

---

## 🔍 Debugging Commands

```bash
# View all logs with timestamps
docker-compose logs --timestamps

# Follow logs from specific service
docker-compose logs -f api

# Get last 100 lines
docker-compose logs --tail=100

# Exec command in container
docker exec perjalanan-api bash -c "your-command"

# Inspect container
docker inspect perjalanan-api

# Get container IP
docker inspect -f '{{.NetworkSettings.IPAddress}}' perjalanan-api

# Check resource usage
docker stats

# View all networks
docker network ls

# Inspect network
docker network inspect perjalanan-adventure_app-network
```

---

## 📞 Still Need Help?

1. Check logs:

   ```bash
   docker-compose logs
   ```

2. Verify health:

   ```bash
   bash scripts/health-check.sh
   ```

3. Read documentation:
   - Development: [DEPLOYMENT.md](./DEPLOYMENT.md)
   - Production: [VPS_DEPLOYMENT.md](./VPS_DEPLOYMENT.md)
   - Quick commands: [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)

4. Check GitHub issues:
   - https://github.com/khoirxz/guidein/issues

---

**Last Updated:** January 18, 2026
