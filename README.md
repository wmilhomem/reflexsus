## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
`npm install`
2. Set the `GEMINI\_API\_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
`npm run dev`

## Backend / Banco de Dados (SaaS)

Stack de produção roda em **Bun** + **PostgreSQL** (ver `Dockerfile` e `docker-compose.yml`).

### Variáveis de ambiente
Copie `.env.example` para `.env` e preencha. Destaques: `DATABASE_URL`, `SESSION_SECRET` (mín. 32 chars), `POSTGRES_PASSWORD`, `SEED_OWNER_PASSWORD` (obrigatória em produção).

### Migrações (Drizzle)
- Gerar migração após alterar `src/server/db/schema/**`:
  `bun run db:generate`
- Aplicar migrações + garantir `btree_gist` e a constraint `appointments_no_overlap`:
  `bun run db:migrate`
- **Nunca use `drizzle-kit push` em produção.** Ele sincroniza o schema direto no banco e **sobrescreve** extensões/constraints manuais (`btree_gist`, `EXCLUDE ... no_overlap`). Sempre use arquivos SQL versionados em `drizzle/` via `db:migrate`.
- O container `saas-app` executa `db:migrate` automaticamente na subida.

### Seed
`bun run db:seed` — idempotente; cria planos (preços alinhados ao site), tenant e usuário owner. Em produção exige `SEED_OWNER_PASSWORD`.

### Testes
- Unitários (sem banco): `bun run test` (ou `npm test`).
- Integração (sessão/`no_overlap`): requer `TEST_DATABASE_URL` apontando para um banco **migrado**; sem ele, esses testes são ignorados.

### Qualidade
- Typecheck frontend: `tsc --noEmit`
- Typecheck servidor: `bun run typecheck:server`
- Ambos: `bun run lint`