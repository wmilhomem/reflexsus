# --- Estágio 1: Build ---
FROM oven/bun:1-alpine AS builder

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run typecheck:server
RUN bun run build

# --- Estágio 2: Runtime ---
FROM oven/bun:1-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile --production

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/src/server ./src/server
COPY --from=builder /app/drizzle ./drizzle
COPY --from=builder /app/tsconfig.json ./tsconfig.json

# Executa como usuário não-root (uid 1000, usuário "bun" da imagem base).
RUN chown -R bun:bun /app
USER bun

EXPOSE 3000

CMD ["sh", "-c", "bun run src/server/db/migrate.ts && bun run src/server/index.ts"]
