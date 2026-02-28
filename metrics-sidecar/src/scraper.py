import requests


def scrape_metrics(app_metrics_url):
    """
    Scrapes metrics from application service.
    Returns raw text or None if failed.
    """
    try:
        response = requests.get(app_metrics_url, timeout=5)
        if response.status_code == 200:
            return response.text
        return None
    except requests.RequestException as e:
        print(f"Scrape failed: {e}")
        return None