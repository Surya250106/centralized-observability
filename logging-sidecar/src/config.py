import os

SERVICE_NAME = os.getenv("SERVICE_NAME", "unknown-service")
ENVIRONMENT = os.getenv("ENVIRONMENT", "development")
LOG_FILE_PATH = "/var/log/app/app.log"
LOG_AGGREGATOR_URL = os.getenv("LOG_AGGREGATOR_URL", "http://log-aggregator:8080/logs")
POLL_INTERVAL = int(os.getenv("LOG_POLL_INTERVAL", "1"))