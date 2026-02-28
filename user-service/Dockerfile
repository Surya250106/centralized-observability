# ============================================================
# USER SERVICE DOCKERFILE
# ============================================================

FROM node:18-alpine

WORKDIR /app

# Install curl for healthcheck
RUN apk add --no-cache curl

# Copy dependency files
COPY package*.json ./

RUN npm ci --only=production

# Copy application source
COPY src ./src

# Create log directory with correct permissions
RUN mkdir -p /var/log/app && \
    addgroup -S appgroup && \
    adduser -S appuser -G appgroup && \
    chown -R appuser:appgroup /var/log/app

USER appuser

EXPOSE 3001

CMD ["node", "src/server.js"]