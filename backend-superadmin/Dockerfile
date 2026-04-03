# ═══════════════════════════════════════════════════════════════════
# BeSecure Admin API — Dockerfile
# Zero external dependencies — only Docker Desktop needed
# ═══════════════════════════════════════════════════════════════════

# ── Stage 1: Build (TypeScript → JavaScript) ─────────────────────────
FROM node:20-alpine AS builder

# netcat-openbsd provides nc (used to wait for postgres/redis)
RUN apk add --no-cache netcat-openbsd

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --frozen-lockfile

COPY . .

# Compile everything to dist/
RUN npm run build

# ── Stage 2: Development (hot-reload, attaches volume from docker-compose)
FROM node:20-alpine AS development

RUN apk add --no-cache netcat-openbsd

WORKDIR /app

# Install all deps (dev + prod)
COPY package.json package-lock.json* ./
RUN npm ci --frozen-lockfile

# Source is mounted via volume in docker-compose — COPY here is fallback
COPY . .

EXPOSE 3000 9229

# Wait for dependencies, build, run migrations, then start dev server
CMD sh -c ' \
  echo "" && \
  echo "================================================" && \
  echo " BeSecure Admin API - Starting Up" && \
  echo "================================================" && \
  echo "" && \
  echo "[1/4] Waiting for PostgreSQL (${DB_HOST}:${DB_PORT:-5432})..." && \
  i=0; while ! nc -z ${DB_HOST} ${DB_PORT:-5432}; do \
    i=$((i+1)); \
    if [ $i -ge 30 ]; then echo "ERROR: PostgreSQL not available"; exit 1; fi; \
    echo "  Attempt $i/30 - retrying in 2s..."; sleep 2; \
  done && \
  echo "  PostgreSQL ready!" && \
  echo "" && \
  echo "[2/4] Waiting for Redis (${REDIS_HOST}:${REDIS_PORT:-6379})..." && \
  i=0; while ! nc -z ${REDIS_HOST} ${REDIS_PORT:-6379}; do \
    i=$((i+1)); \
    if [ $i -ge 30 ]; then echo "ERROR: Redis not available"; exit 1; fi; \
    echo "  Attempt $i/30 - retrying in 2s..."; sleep 2; \
  done && \
  echo "  Redis ready!" && \
  echo "" && \
  echo "[3/4] Building TypeScript..." && \
  npm run build && \
  echo "  Build complete!" && \
  echo "" && \
  echo "[4/4] Running database migrations..." && \
  npx typeorm migration:run -d dist/data-source.js && \
  echo "  Migrations complete!" && \
  echo "" && \
  echo "Starting NestJS hot-reload server..." && \
  echo "" && \
  npm run start:dev'

# ── Stage 3: Production ───────────────────────────────────────────────
FROM node:20-alpine AS production

RUN apk add --no-cache netcat-openbsd

ENV NODE_ENV=production

WORKDIR /app

# Production-only dependencies
COPY package.json package-lock.json* ./
RUN npm ci --frozen-lockfile --only=production && npm cache clean --force

# Compiled output from builder
COPY --from=builder /app/dist ./dist

# Non-root user for security
RUN addgroup -g 1001 -S nodejs && adduser -S nestjs -u 1001
RUN chown -R nestjs:nodejs /app
USER nestjs

EXPOSE 3000

HEALTHCHECK --interval=20s --timeout=10s --start-period=90s --retries=5 \
  CMD wget -qO- http://localhost:3000/health || exit 1

CMD sh -c ' \
  echo "" && \
  echo "================================================" && \
  echo " BeSecure Admin API - Starting Up (Production)" && \
  echo "================================================" && \
  echo "" && \
  echo "[1/3] Waiting for PostgreSQL (${DB_HOST}:${DB_PORT:-5432})..." && \
  i=0; while ! nc -z ${DB_HOST} ${DB_PORT:-5432}; do \
    i=$((i+1)); \
    if [ $i -ge 30 ]; then echo "ERROR: PostgreSQL not available"; exit 1; fi; \
    echo "  Attempt $i/30 - retrying in 2s..."; sleep 2; \
  done && \
  echo "  PostgreSQL ready!" && \
  echo "" && \
  echo "[2/3] Waiting for Redis (${REDIS_HOST}:${REDIS_PORT:-6379})..." && \
  i=0; while ! nc -z ${REDIS_HOST} ${REDIS_PORT:-6379}; do \
    i=$((i+1)); \
    if [ $i -ge 30 ]; then echo "ERROR: Redis not available"; exit 1; fi; \
    echo "  Attempt $i/30 - retrying in 2s..."; sleep 2; \
  done && \
  echo "  Redis ready!" && \
  echo "" && \
  echo "[3/3] Running database migrations..." && \
  npx typeorm migration:run -d dist/data-source.js && \
  echo "  Migrations complete!" && \
  echo "" && \
  echo "Starting NestJS production server..." && \
  node dist/main'
