# Centralized Logging and Metrics Collection using the Sidecar Pattern (Docker)

## Overview

This project implements centralized logging and metrics collection using
the Sidecar Pattern in a Docker Compose environment.

Each application service is deployed alongside two sidecar containers: -
A Logging Sidecar for log enrichment and forwarding - A Metrics Sidecar
for metrics scraping and enrichment

The system demonstrates clean separation of concerns between application
logic and observability infrastructure.

------------------------------------------------------------------------

## Architecture

Application Services: - user-service - product-service - order-service

Each service: - Writes structured JSON logs to /var/log/app/app.log -
Exposes /health - Exposes /metrics in Prometheus format

Each service is paired with: - Logging Sidecar - Metrics Sidecar

Shared Infrastructure: - Mock Log Aggregator

------------------------------------------------------------------------

## Sidecar Pattern Design

Application Container ├── writes logs to shared volume ├── exposes
/metrics ├── Logging Sidecar (tails → enriches → forwards) └── Metrics
Sidecar (scrapes → enriches → re-exposes)

Key Principles: - Applications are observability-agnostic - No external
logging/monitoring SDKs used - Infrastructure fully decoupled -
Dedicated volumes per service - Sidecars depend on healthy application
containers

------------------------------------------------------------------------

## Setup Instructions

1.  Clone repository

git clone `<your-repo-url>`{=html} cd centralized-observability

2.  Configure environment

cp .env.example .env

3.  Start services

docker-compose up --build -d

All containers should become healthy within 3 minutes.

------------------------------------------------------------------------

## Verification Steps

Health Checks: curl http://localhost:3001/health curl
http://localhost:3002/health curl http://localhost:3003/health

Structured Logs: curl http://localhost:3001/ docker exec -it
user-service sh cat /var/log/app/app.log

Log Aggregator: curl http://localhost:8080/logs

Application Metrics: curl http://localhost:3001/metrics

Metrics Sidecar: curl http://localhost:9101/metrics

------------------------------------------------------------------------

## Environment Variables

USER_SERVICE_PORT PRODUCT_SERVICE_PORT ORDER_SERVICE_PORT
LOG_AGGREGATOR_URL ENVIRONMENT METRICS_SCRAPE_INTERVAL LOG_POLL_INTERVAL

------------------------------------------------------------------------

## Requirement Compliance

-   Docker Compose orchestration
-   Health checks on all services
-   Structured JSON logging
-   Shared volumes
-   Logging enrichment
-   Mock log aggregator
-   Prometheus metrics endpoint
-   Metrics enrichment labels
-   Infrastructure separation
-   .env.example documentation

------------------------------------------------------------------------

## Production Practices

-   Non-root containers
-   Health checks
-   Deterministic builds (npm ci)
-   Read-only sidecar volumes
-   Graceful shutdown handling
-   Modular architecture

------------------------------------------------------------------------

## Author

Backend / DevOps Sidecar Pattern Implementation Project
