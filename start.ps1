# NestJS Kafka 101 Startup Script
Write-Host "🚀 Starting NestJS Kafka 101..." -ForegroundColor Green

# Check if Docker is running
Write-Host "📋 Checking Docker status..." -ForegroundColor Yellow
try {
    docker version | Out-Null
    Write-Host "✅ Docker is running" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker is not running. Please start Docker Desktop first." -ForegroundColor Red
    exit 1
}

# Start Kafka infrastructure
Write-Host "🐳 Starting Kafka infrastructure..." -ForegroundColor Yellow
docker-compose up -d

# Wait for Kafka to be ready
Write-Host "⏳ Waiting for Kafka to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Check if Kafka is running
Write-Host "🔍 Checking Kafka status..." -ForegroundColor Yellow
$kafkaStatus = docker-compose ps kafka
if ($kafkaStatus -like "*Up*") {
    Write-Host "✅ Kafka is running" -ForegroundColor Green
} else {
    Write-Host "❌ Kafka failed to start. Check logs with: docker-compose logs kafka" -ForegroundColor Red
    exit 1
}

# Install dependencies if needed
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
    npm install
}

# Start the application
Write-Host "🚀 Starting NestJS application..." -ForegroundColor Yellow
Write-Host "📊 Kafka UI will be available at: http://localhost:8080" -ForegroundColor Cyan
Write-Host "🌐 Application will be available at: http://localhost:3000" -ForegroundColor Cyan
Write-Host "🧪 Run 'node test-kafka.js' to test the setup" -ForegroundColor Cyan
Write-Host ""

npm run start:dev
