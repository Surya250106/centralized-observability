import sys
import os

# Allow imports from src directory
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

import pytest
from unittest.mock import patch, MagicMock

from src.scraper import scrape_metrics
from src.enricher import enrich_metric_line
from src.transformer import transform_metrics


# ============================================================
# SCRAPER TESTS
# ============================================================

@patch("src.scraper.requests.get")
def test_scrape_metrics_success(mock_get):
    mock_response = MagicMock()
    mock_response.status_code = 200
    mock_response.text = "metric_name 5"
    mock_get.return_value = mock_response

    result = scrape_metrics("http://fake-url")
    assert result == "metric_name 5"


@patch("src.scraper.requests.get")
def test_scrape_metrics_failure_status(mock_get):
    mock_response = MagicMock()
    mock_response.status_code = 500
    mock_get.return_value = mock_response

    result = scrape_metrics("http://fake-url")
    assert result is None


@patch("src.scraper.requests.get")
def test_scrape_metrics_exception(mock_get):
    mock_get.side_effect = Exception("Connection error")

    result = scrape_metrics("http://fake-url")
    assert result is None


# ============================================================
# ENRICHER TESTS
# ============================================================

def test_enrich_metric_line_with_existing_labels():
    line = 'http_requests_total{method="GET"} 10'
    enriched = enrich_metric_line(line, "user-service", "development")

    assert 'service_name="user-service"' in enriched
    assert 'environment="development"' in enriched
    assert 'method="GET"' in enriched


def test_enrich_metric_line_without_labels():
    line = "http_requests_total 15"
    enriched = enrich_metric_line(line, "product-service", "production")

    assert enriched.startswith("http_requests_total{")
    assert 'service_name="product-service"' in enriched
    assert 'environment="production"' in enriched


def test_enrich_metric_line_comment_preserved():
    line = "# HELP http_requests_total Total requests"
    enriched = enrich_metric_line(line, "order-service", "staging")

    assert enriched == line


def test_enrich_metric_line_blank_preserved():
    line = ""
    enriched = enrich_metric_line(line, "user-service", "dev")

    assert enriched == ""


# ============================================================
# TRANSFORMER TESTS
# ============================================================

def test_transform_metrics_full_payload():

    raw_metrics = """# HELP http_requests_total Total requests
# TYPE http_requests_total counter
http_requests_total 20
"""

    transformed = transform_metrics(
        raw_metrics,
        "user-service",
        "development"
    )

    assert "# HELP http_requests_total" in transformed
    assert "# TYPE http_requests_total" in transformed
    assert 'service_name="user-service"' in transformed
    assert 'environment="development"' in transformed
    assert "http_requests_total{" in transformed