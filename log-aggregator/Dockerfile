# ============================================================
# LOG AGGREGATOR DOCKERFILE
# ============================================================

FROM node:18-alpine

# Create app directory
WORKDIR /app

# Install curl for healthchecks
RUN apk add --no-cache curl

# Copy dependency files
COPY package*.json ./

# Install dependencies (production only)
RUN npm ci --only=production

# Copy source code
COPY src ./src

# Create non-root user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

USER appuser

EXPOSE 8080

CMD ["node", "src/server.js"]