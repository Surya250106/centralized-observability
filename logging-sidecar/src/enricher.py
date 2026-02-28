def enrich_log(log, service_name, environment):
    """
    Adds service_name and environment fields to log entry.
    """
    enriched = log.copy()
    enriched["service_name"] = service_name
    enriched["environment"] = environment
    return enriched