# ============================================================
# PRODUCT SERVICE DOCKERFILE
# ============================================================

FROM node:18-alpine

WORKDIR /app

RUN apk add --no-cache curl

COPY package*.json ./
RUN npm ci --only=production

COPY src ./src

RUN mkdir -p /var/log/app && \
    addgroup -S appgroup && \
    adduser -S appuser -G appgroup && \
    chown -R appuser:appgroup /var/log/app

USER appuser

EXPOSE 3002

CMD ["node", "src/server.js"]