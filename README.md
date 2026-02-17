# 🏔️ Perjalanan Adventure

Aplikasi booking petualangan gunung dan aktivitas outdoor dengan NestJS backend, React Native mobile, dan Nginx reverse proxy.

## ✨ Features

- 🏢 **Multi-app Monorepo**: Backend API, Mobile App, Landing Page
- 🔐 **Secure Authentication**: JWT-based auth dengan Prisma ORM
- 📱 **Native Mobile**: React Native dengan Expo
- 🔄 **Auto Healing**: Automatic service recovery untuk development
- ⚡ **Reverse Proxy**: Nginx dengan health checks dan auto-retry
- 🗄️ **Auto Backup**: PostgreSQL dengan automated daily backups
- 📊 **Real-time Monitoring**: Built-in health check dan monitoring scripts

## 🚀 Quick Start

### Development Setup (5 menit)

```bash
# Clone dan setup
git clone https://github.com/khoirxz/guidein.git
cd guidein

# Automatic setup
bash scripts/setup.sh

# Atau manual:
cp .env.example .env
pnpm install
pnpm build --filter=backend
docker-compose up -d
```

### Verifikasi

```bash
# Check health
bash scripts/health-check.sh

# Monitor realtime
bash scripts/monitor.sh
```

### Access Services

- **API**: http://localhost:3000
- **Health Check**: http://localhost/health
- **API via Nginx**: http://localhost/api/\*

## 📁 Project Structure

```
├── apps/
│   ├── backend/          # NestJS API Server
│   ├── mobile/           # React Native App
│   └── web/              # Landing Page + Admin Panel
├── packages/
│   └── shared/           # Shared utilities
├── docker-compose.yml    # Development setup (with Nginx)
├── docker-compose.prod.yml # Production setup (without Nginx)
├── nginx.conf            # Development Nginx config
├── nginx.prod.conf       # Production Nginx config
└── scripts/
    ├── setup.sh          # Automatic setup
    ├── health-check.sh   # Manual health check
    ├── monitor.sh        # Real-time dashboard
    ├── auto-heal.sh      # Auto recovery script
    └── cron-heal.sh      # Cron job wrapper
```

## 🏗️ Architecture

### Development (dalam Docker)

```
User Request → Nginx (Port 80) → API (Port 3000) → PostgreSQL
```

### Production (Server VPS)

```
User Request → Nginx (OS) → API (Docker, Port 3000) → PostgreSQL (Docker)
```

## 🔧 Configuration

### Environment Variables

Update `.env` dengan nilai Anda:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_DB=guidein

# Application
PORT=3000
NODE_ENV=development
```

## 📋 Available Scripts

### Development

```bash
# Setup baru
bash scripts/setup.sh

# Check health status
bash scripts/health-check.sh

# Real-time monitoring
bash scripts/monitor.sh

# Build only
pnpm build --filter=backend

# Run tests
pnpm test --filter=backend
```

### Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Restart specific service
docker restart perjalanan-api

# Manual health check
docker exec perjalanan-api curl http://localhost:3000/health
```

### Database

```bash
# Backup database
docker exec perjalanan-db pg_dump -U postgres -d guidein > backup.sql

# Restore from backup
docker exec -i perjalanan-db psql -U postgres -d guidein < backup.sql

# Access database
docker exec -it perjalanan-db psql -U postgres -d guidein
```

## 🔍 Monitoring & Troubleshooting

### Health Endpoints

```bash
# API Health Check
curl http://localhost:3000/health

# Nginx Health Check
curl http://localhost/health
```

### Common Issues

Untuk troubleshooting lengkap, baca [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)

**API Service Mati**

```bash
docker restart perjalanan-api
# atau
bash scripts/auto-heal.sh perjalanan-api
```

**Database Hilang**

```bash
docker logs perjalanan-db
docker restart perjalanan-db
```

**Nginx Error**

```bash
docker exec perjalanan-nginx nginx -t
docker exec perjalanan-nginx nginx -s reload
```

## 🏢 Production Deployment

Untuk deployment ke VPS:

1. Baca [VPS_DEPLOYMENT.md](docs/VPS_DEPLOYMENT.md) untuk detail
2. Gunakan `docker-compose.prod.yml` tanpa Nginx di Docker
3. Install Nginx di server OS
4. Setup SSL dengan Let's Encrypt
5. Configure auto-healing dengan systemd atau cron

Contoh commands:

```bash
# Production deployment
docker-compose -f docker-compose.prod.yml up -d

# Setup Nginx
sudo cp nginx.prod.conf /etc/nginx/sites-available/perjalanan
sudo systemctl restart nginx
```

## 📚 Documentation

- [DEPLOYMENT.md](docs/DEPLOYMENT.md) - Development & Staging guide
- [VPS_DEPLOYMENT.md](docs/VPS_DEPLOYMENT.md) - Production VPS guide
- [apps/backend/README.md](docs/apps/backend/README.md) - Backend docs
- [apps/mobile/README.md](docs/apps/mobile/README.md) - Mobile docs

## 🔐 Auto Healing Features

### Automatic Restart

Semua services di-configure dengan `restart: unless-stopped`:

- Jika crash → Auto restart
- Jika hang → Detect via health check → Auto restart

### Health Checks

```yaml
healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost/health"]
  interval: 10s
  timeout: 5s
  retries: 3
```

### Cron Job (Optional)

```bash
# Every 5 minutes check dan restart jika down
*/5 * * * * /path/to/scripts/cron-heal.sh
```

## 📊 Monitoring

### Real-time Dashboard

```bash
bash scripts/monitor.sh
```

Menampilkan:

- Service status (Nginx, API, Database)
- Container status & resource usage
- Recent logs
- Network info

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f api
docker-compose logs -f db
docker-compose logs -f nginx
```

## 🛠️ Tech Stack

### Backend

- **Runtime**: Node.js 18+
- **Framework**: NestJS
- **Database**: PostgreSQL 15
- **ORM**: Prisma
- **Language**: TypeScript

### Mobile

- **Framework**: React Native / Expo
- **Language**: TypeScript

### Infrastructure

- **Container**: Docker & Docker Compose
- **Proxy**: Nginx
- **Monitoring**: Built-in health checks

## 📄 License

MIT License

## 👥 Authors

- [@khoirxz](https://github.com/khoirxz)

## 🤝 Contributing

Contributions welcome! Please read [CONTRIBUTING.md](docs/CONTRIBUTING.md)

## 📞 Support

- 📧 Email: support@perjalanan-adventure.com
- 🐛 Issues: [GitHub Issues](https://github.com/khoirxz/guidein/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/khoirxz/guidein/discussions)

---

**Last Updated**: January 2026  
**Version**: 1.0.0
