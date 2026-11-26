// Roda antes de cada arquivo de teste. Garante que o env mínimo exigido por
// src/server/env.ts exista e direciona testes de integração para um banco de
// teste dedicado (TEST_DATABASE_URL), nunca para o DATABASE_URL de produção.
process.env.NODE_ENV ??= 'test';
process.env.SESSION_SECRET ??= 'test-session-secret-with-at-least-32-chars';

if (process.env.TEST_DATABASE_URL) {
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
}

process.env.DATABASE_URL ??= 'postgres://test:test@127.0.0.1:5432/reflexsus_test';
