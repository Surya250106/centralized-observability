def transform_metrics(raw_metrics, service_name, environment):
    """
    Processes raw metrics text and enriches all metric lines.
    """
    lines = raw_metrics.split("\n")
    enriched_lines = []

    for line in lines:
        from enricher import enrich_metric_line
        enriched_lines.append(
            enrich_metric_line(line, service_name, environment)
        )

    return "\n".join(enriched_lines)