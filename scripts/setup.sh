#!/bin/bash

# Setup script untuk development environment
# Run: bash scripts/setup.sh

set -e

echo "🚀 Setting up Perjalanan Adventure Development Environment..."
echo ""

# Check dependencies
echo "📋 Checking dependencies..."
command -v docker > /dev/null || { echo "❌ Docker not found"; exit 1; }
command -v docker-compose > /dev/null || { echo "❌ Docker Compose not found"; exit 1; }
command -v pnpm > /dev/null || { echo "❌ pnpm not found"; exit 1; }
echo "✓ All dependencies installed"
echo ""

# Setup environment
echo "⚙️  Setting up environment..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✓ Created .env file (update with your values)"
else
    echo "✓ .env already exists"
fi
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install
echo "✓ Dependencies installed"
echo ""

# Build backend
echo "🔨 Building backend..."
cd apps/backend && npm run build && cd ../..
echo "✓ Backend built"
echo ""

# Start Docker services
echo "🐳 Starting Docker services..."
docker-compose up -d
echo "✓ Docker services started"
echo ""

# Wait for services
echo "⏳ Waiting for services to be ready..."
sleep 10
echo ""

# Verify setup
echo "✅ Verifying setup..."
bash scripts/health-check.sh
echo ""

echo "🎉 Setup complete!"
echo ""
echo "📚 Available commands:"
echo "  bash scripts/health-check.sh    - Check service health"
echo "  bash scripts/monitor.sh          - Real-time monitoring"
echo "  docker-compose logs -f           - View logs"
echo "  docker-compose down              - Stop services"
echo ""
echo "🌐 Access:"
echo "  API:     http://localhost/api"
echo "  Health:  http://localhost/health"
echo ""
