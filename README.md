# Centralized Logging and Metrics Collection using the Sidecar Pattern (Docker)

## Objective

This project implements centralized logging and metrics collection using
the Sidecar Pattern with Docker Compose.

Each application service runs alongside: - A Logging Sidecar (log
enrichment and forwarding) - A Metrics Sidecar (metrics scraping and
enrichment)

The architecture ensures full separation between business logic and
observability infrastructure.

------------------------------------------------------------------------

# Architecture Overview

## Application Services

-   user-service
-   product-service
-   order-service

Each service: - Writes structured JSON logs to /var/log/app/app.log -
Exposes a /health endpoint - Exposes a /metrics endpoint in Prometheus
format - Remains completely unaware of logging and monitoring
infrastructure

------------------------------------------------------------------------

## Sidecars (Per Service)

Each service has: - Logging Sidecar - Metrics Sidecar

### Logging Sidecar

-   Tails /var/log/app/app.log
-   Parses structured JSON logs
-   Enriches logs with service_name and environment
-   Forwards enriched logs to the central log aggregator

### Metrics Sidecar

-   Scrapes the application /metrics endpoint
-   Adds labels: service_name and environment
-   Re-exposes enriched metrics on port 910x

------------------------------------------------------------------------

## Central Component

### Mock Log Aggregator

-   POST /logs → Accepts enriched logs (returns 202 Accepted)
-   GET /logs → Returns the last 10 logs received
-   Used to validate the logging pipeline

------------------------------------------------------------------------

# Project Structure

centralized-observability/ │ ├── docker-compose.yml ├── .env ├──
.env.example ├── README.md │ ├── user-service/ ├── product-service/ ├──
order-service/ │ ├── logging-sidecar/ ├── metrics-sidecar/ └──
log-aggregator/

------------------------------------------------------------------------

# Setup Instructions

1.  Clone Repository

git clone `<your-repo-url>`{=html} cd centralized-observability

2.  Configure Environment

cp .env.example .env

3.  Build and Start System

docker-compose up --build -d

All containers should become healthy within 3 minutes.

Verify:

docker ps

------------------------------------------------------------------------

# End-to-End Testing Guide

1.  Health Endpoints

curl http://localhost:3001/health curl http://localhost:3002/health curl
http://localhost:3003/health

Expected: OK

------------------------------------------------------------------------

2.  Structured Logging Validation

curl http://localhost:3001/

docker exec -it user-service sh cat /var/log/app/app.log

Expected format:

{"level":"info","message":"User service root endpoint
hit","timestamp":"2026-02-28T12:00:00Z"}

------------------------------------------------------------------------

3.  Log Aggregator Verification

curl http://localhost:8080/logs

Expected enriched output includes service_name and environment fields.

------------------------------------------------------------------------

4.  Application Metrics Endpoint

curl http://localhost:3001/metrics

Expected:

# HELP http_requests_total Total number of HTTP requests.

# TYPE http_requests_total counter

http_requests_total 1

------------------------------------------------------------------------

5.  Metrics Sidecar Enrichment

curl http://localhost:9101/metrics

Expected:

http_requests_total{service_name="user-service",environment="development"}
1

------------------------------------------------------------------------

# Running Tests

Node Services: npm test

Python Sidecars: pytest

------------------------------------------------------------------------

# Environment Variables

USER_SERVICE_PORT PRODUCT_SERVICE_PORT ORDER_SERVICE_PORT
LOG_AGGREGATOR_URL ENVIRONMENT METRICS_SCRAPE_INTERVAL LOG_POLL_INTERVAL

------------------------------------------------------------------------

# Requirement Compliance

-   Docker Compose orchestration
-   Health checks for all services
-   Structured JSON logging
-   Shared volumes per service
-   Logging sidecar enrichment
-   Mock log aggregator implementation
-   Prometheus metrics endpoint
-   Metrics scraping sidecar
-   Metrics enrichment labels
-   Infrastructure separation (no external SDKs used)
-   .env.example included

------------------------------------------------------------------------

# Production Practices Implemented

-   Non-root container users
-   Health checks on all services
-   Read-only volume mounts for logging sidecars
-   Deterministic builds using npm ci
-   Graceful shutdown handling
-   Modular architecture
-   No secrets committed
-   Observability fully decoupled from application logic

------------------------------------------------------------------------

# Author

Backend / DevOps Sidecar Pattern Implementation Project
