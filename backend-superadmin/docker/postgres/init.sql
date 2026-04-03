-- Runs once when the postgres container starts for the first time
-- TypeORM migrations handle all table creation — this just enables extensions

CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

\echo 'BeSecure: PostgreSQL extensions enabled'
