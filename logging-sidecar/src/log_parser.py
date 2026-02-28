import json

def parse_log_line(line):
    """
    Parses a single JSON log line.
    Returns dict if valid, otherwise None.
    """
    try:
        return json.loads(line)
    except json.JSONDecodeError:
        return None