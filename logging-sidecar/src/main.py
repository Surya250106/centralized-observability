import os
import signal
import sys
import time

from config import (
    SERVICE_NAME,
    ENVIRONMENT,
    LOG_FILE_PATH,
    LOG_AGGREGATOR_URL,
    POLL_INTERVAL
)

from file_follower import follow
from log_parser import parse_log_line
from enricher import enrich_log
from forwarder import forward_log

running = True


def shutdown_handler(signum, frame):
    global running
    print("Shutting down logging sidecar...")
    running = False
    sys.exit(0)


signal.signal(signal.SIGTERM, shutdown_handler)
signal.signal(signal.SIGINT, shutdown_handler)


def wait_for_log_file():
    """
    Waits until the application creates the log file.
    Prevents container from crashing if file is not yet available.
    """
    while not os.path.exists(LOG_FILE_PATH):
        print("Waiting for log file to be created...")
        time.sleep(2)


def main():
    print(f"Starting logging sidecar for {SERVICE_NAME}")
    print(f"Forwarding logs to {LOG_AGGREGATOR_URL}")

    # Wait until log file exists
    wait_for_log_file()

    with open(LOG_FILE_PATH, "r") as file:
        for line in follow(LOG_FILE_PATH, POLL_INTERVAL):
            if not running:
                break

            log = parse_log_line(line)

            # Skip invalid JSON lines
            if not log:
                continue

            enriched_log = enrich_log(log, SERVICE_NAME, ENVIRONMENT)

            success = forward_log(enriched_log, LOG_AGGREGATOR_URL)

            if not success:
                print("Failed to forward log entry")


if __name__ == "__main__":
    main()