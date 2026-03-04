import sys
import os

# Allow imports from src directory
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

import json
import pytest
from unittest.mock import patch, MagicMock

from src.log_parser import parse_log_line
from src.enricher import enrich_log
from src.forwarder import forward_log


# ============================================================
# TEST DATA
# ============================================================

VALID_LOG_LINE = json.dumps({
    "level": "info",
    "message": "Test message",
    "timestamp": "2026-02-28T12:00:00Z"
})

INVALID_LOG_LINE = "INVALID_JSON"


# ============================================================
# PARSER TESTS
# ============================================================

def test_parse_valid_log_line():
    parsed = parse_log_line(VALID_LOG_LINE)
    assert parsed is not None
    assert parsed["level"] == "info"
    assert parsed["message"] == "Test message"


def test_parse_invalid_log_line():
    parsed = parse_log_line(INVALID_LOG_LINE)
    assert parsed is None


# ============================================================
# ENRICHER TESTS
# ============================================================

def test_enrich_log_adds_fields():
    base_log = json.loads(VALID_LOG_LINE)

    enriched = enrich_log(base_log, "user-service", "development")

    assert enriched["service_name"] == "user-service"
    assert enriched["environment"] == "development"
    assert enriched["message"] == "Test message"


# ============================================================
# FORWARDER TESTS
# ============================================================

@patch("src.forwarder.requests.post")
def test_forward_log_success(mock_post):
    mock_response = MagicMock()
    mock_response.status_code = 202
    mock_post.return_value = mock_response

    result = forward_log({"test": "data"}, "http://fake-url")

    assert result is True
    mock_post.assert_called_once()


@patch("src.forwarder.requests.post")
def test_forward_log_failure_status(mock_post):
    mock_response = MagicMock()
    mock_response.status_code = 500
    mock_post.return_value = mock_response

    result = forward_log({"test": "data"}, "http://fake-url")

    assert result is False


@patch("src.forwarder.requests.post")
def test_forward_log_exception(mock_post):
    mock_post.side_effect = Exception("Connection error")

    result = forward_log({"test": "data"}, "http://fake-url")

    assert result is False