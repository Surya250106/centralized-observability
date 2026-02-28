import os

SERVICE_NAME = os.getenv("SERVICE_NAME", "unknown-service")
ENVIRONMENT = os.getenv("ENVIRONMENT", "development")
APP_METRICS_URL = os.getenv("APP_METRICS_URL")
SCRAPE_INTERVAL = int(os.getenv("METRICS_SCRAPE_INTERVAL", "15"))
EXPORT_PORT = 9100