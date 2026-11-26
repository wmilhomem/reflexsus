-- Provisiona o banco dedicado da aplicação SaaS de forma idempotente.
-- Este script roda apenas na inicialização de um cluster PostgreSQL VAZIO
-- (docker-entrypoint-initdb.d). Em clusters já existentes, crie manualmente:
--   psql -U reflexsus -d evolution -c 'CREATE DATABASE reflexsus OWNER reflexsus;'
-- A extensão btree_gist é habilitada por banco e é garantida por
-- src/server/db/migrate.ts (CREATE EXTENSION IF NOT EXISTS btree_gist).

SELECT 'CREATE DATABASE reflexsus OWNER reflexsus'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'reflexsus')\gexec
