#!/bin/sh
# ═══════════════════════════════════════════════════════════════════
# BeSecure Admin API — Docker Entrypoint
#
# Responsibilities:
#   1. Wait until PostgreSQL is accepting connections
#   2. Run TypeORM migrations  (safe — skips already-applied ones)
#   3. Start the NestJS application
#
# This means: docker compose up  is ALL you need.
# No manual migration steps, no seed scripts, no separate commands.
# ═══════════════════════════════════════════════════════════════════

set -e

echo ""
echo "╔══════════════════════════════════════════════════════╗"
echo "║        BeSecure Admin API — Starting Up              ║"
echo "╚══════════════════════════════════════════════════════╝"
echo ""

# ── 1. Wait for PostgreSQL ────────────────────────────────────────────
echo "⏳ Waiting for PostgreSQL at ${DB_HOST}:${DB_PORT:-5432} ..."

MAX_RETRIES=30
RETRY_COUNT=0

until nc -z "${DB_HOST}" "${DB_PORT:-5432}"; do
  RETRY_COUNT=$((RETRY_COUNT + 1))
  if [ "$RETRY_COUNT" -ge "$MAX_RETRIES" ]; then
    echo "❌ PostgreSQL did not become available after ${MAX_RETRIES} attempts. Exiting."
    exit 1
  fi
  echo "   Attempt ${RETRY_COUNT}/${MAX_RETRIES} — retrying in 2 seconds..."
  sleep 2
done

echo "✅ PostgreSQL is up!"

# ── 2. Wait for Redis ─────────────────────────────────────────────────
echo "⏳ Waiting for Redis at ${REDIS_HOST}:${REDIS_PORT:-6379} ..."

RETRY_COUNT=0
until nc -z "${REDIS_HOST}" "${REDIS_PORT:-6379}"; do
  RETRY_COUNT=$((RETRY_COUNT + 1))
  if [ "$RETRY_COUNT" -ge "$MAX_RETRIES" ]; then
    echo "❌ Redis did not become available after ${MAX_RETRIES} attempts. Exiting."
    exit 1
  fi
  echo "   Attempt ${RETRY_COUNT}/${MAX_RETRIES} — retrying in 2 seconds..."
  sleep 2
done

echo "✅ Redis is up!"

# ── 3. Run database migrations ────────────────────────────────────────
echo ""
echo "🗄️  Running database migrations..."

# Use ts-node for development, compiled JS for production
if [ "$NODE_ENV" = "production" ]; then
  npx typeorm-ts-node-commonjs migration:run \
    -d data-source.ts \
    && echo "✅ Migrations complete!" \
    || { echo "❌ Migration failed — exiting."; exit 1; }
else
  # Development: use ts-node directly
  npx typeorm-ts-node-commonjs migration:run \
    -d data-source.ts \
    && echo "✅ Migrations complete!" \
    || { echo "❌ Migration failed — exiting."; exit 1; }
fi

# ── 4. Start the application ──────────────────────────────────────────
echo ""
echo "🚀 Starting BeSecure Admin API [${NODE_ENV}]..."
echo ""

# Execute whatever CMD was passed (e.g. "node dist/main" or "npm run start:dev")
exec "$@"
