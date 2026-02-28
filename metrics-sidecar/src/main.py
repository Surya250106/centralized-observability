import threading
import time
import signal
import sys

from config import (
    SERVICE_NAME,
    ENVIRONMENT,
    APP_METRICS_URL,
    SCRAPE_INTERVAL,
    EXPORT_PORT
)

from scraper import scrape_metrics
from transformer import transform_metrics
from server import app, update_metrics

running = True


def shutdown_handler(signum, frame):
    global running
    print("Shutting down metrics sidecar...")
    running = False
    sys.exit(0)


signal.signal(signal.SIGTERM, shutdown_handler)
signal.signal(signal.SIGINT, shutdown_handler)


def scrape_loop():
    global running
    print(f"Starting metrics scraper for {SERVICE_NAME}")
    print(f"Scraping from {APP_METRICS_URL}")

    while running:
        raw = scrape_metrics(APP_METRICS_URL)
        if raw:
            enriched = transform_metrics(raw, SERVICE_NAME, ENVIRONMENT)
            update_metrics(enriched)
        time.sleep(SCRAPE_INTERVAL)


if __name__ == "__main__":
    if not APP_METRICS_URL:
        print("APP_METRICS_URL not defined")
        sys.exit(1)

    # Start scraping thread
    scraper_thread = threading.Thread(target=scrape_loop)
    scraper_thread.daemon = True
    scraper_thread.start()

    # Start HTTP server
    app.run(host="0.0.0.0", port=EXPORT_PORT)