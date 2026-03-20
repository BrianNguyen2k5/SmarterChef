#!/bin/bash
# Usage: ./run-app.sh [--dev|--prod]
# Default: --prod

MODE=$1
if [ -z "$MODE" ]; then
    MODE="--prod"
fi

if [ "$MODE" == "--dev" ]; then
    echo "🔄 Restarting frontend & backend in DEV mode (DB giữ nguyên)"
    docker compose -f .docker/docker-compose.yml down frontend backend
    docker compose -f .docker/docker-compose.yml up --build frontend backend
elif [ "$MODE" == "--prod" ]; then
    echo "🔄 Restarting frontend & backend in PROD mode (DB giữ nguyên)"
    docker compose -f .docker/docker-compose.yml down frontend backend
    docker compose -f .docker/docker-compose.yml up --build frontend backend
else
    echo "Invalid argument: use --dev or --prod"
    exit 1
fi
