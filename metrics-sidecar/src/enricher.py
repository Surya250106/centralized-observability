def enrich_metric_line(line, service_name, environment):
    """
    Enriches a single Prometheus metric line with labels.
    """
    if line.startswith("#") or line.strip() == "":
        return line

    if "{" in line:
        metric_part, rest = line.split("}", 1)
        metric_part += f',service_name="{service_name}",environment="{environment}"'
        return metric_part + "}" + rest

    else:
        metric_name, value = line.split(" ", 1)
        return (
            f'{metric_name}{{service_name="{service_name}",'
            f'environment="{environment}"}} {value}'
        )