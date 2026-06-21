-- PostgreSQL local (port 5432) — exécuter une fois en tant que superuser :
--   sudo -u postgres psql -f scripts/init-local-postgres.sql
-- Puis dans backend/.env :
--   DATABASE_URL=postgresql://novashop:novashop@localhost:5432/novashop?schema=public

CREATE USER novashop WITH PASSWORD 'novashop';
CREATE DATABASE novashop OWNER novashop;
GRANT ALL PRIVILEGES ON DATABASE novashop TO novashop;
