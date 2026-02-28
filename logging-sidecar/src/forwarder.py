import requests

def forward_log(log, aggregator_url):
    """
    Sends enriched log to log aggregator.
    Returns True if successful.
    """
    try:
        response = requests.post(aggregator_url, json=log, timeout=5)
        return response.status_code == 202
    except requests.RequestException as e:
        print(f"Forwarding failed: {e}")
        return False