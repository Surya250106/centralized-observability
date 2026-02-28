# ============================================================
# LOGGING SIDECAR DOCKERFILE
# ============================================================

FROM python:3.11-alpine

WORKDIR /app

# Install curl for healthcheck + build deps
RUN apk add --no-cache curl

# Copy requirements
COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

# Copy source
COPY src ./src

# Create non-root user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

USER appuser

CMD ["python", "src/main.py"]