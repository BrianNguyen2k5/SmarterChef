#!/bin/bash
# Usage: ./run-all.sh [--dev|--prod]
# Default: --prod

MODE=$1
if [ -z "$MODE" ]; then
    MODE="--prod"
fi

# tạo thư mục database nếu chưa tồn tại
sudo -rm -rf ../database/postgres-data
mkdir -p ../database/postgres-data

if [ "$MODE" == "--dev" ]; then
    echo "Running in DEV mode (rebuild all, reset DB)"
    docker compose -f .docker/docker-compose.yml down -v
    docker compose -f .docker/docker-compose.yml up --build
    echo "Running Prisma migrate dev..."
    docker compose -f .docker/docker-compose.yml exec backend npx prisma migrate dev --name init
elif [ "$MODE" == "--prod" ]; then
    echo "Running in PROD mode (rebuild all, migrate DB)"
    docker compose -f .docker/docker-compose.yml down
    docker compose -f .docker/docker-compose.yml up --build
    echo "Running Prisma migrate deploy..."
    docker compose -f .docker/docker-compose.yml exec backend npx prisma migrate deploy
else
    echo "Invalid argument: use --dev or --prod"
    exit 1
fi

echo "All services are up and running!"
