import path from 'path';
import {pathToFileURL} from 'url';
import {migrate} from 'drizzle-orm/postgres-js/migrator';
import {db, sql} from './client';

export async function runMigrations() {
  console.log('⏳ Executando migrações do banco reflexsus...');
  await sql`CREATE EXTENSION IF NOT EXISTS btree_gist;`;

  const migrationsFolder = path.resolve(process.cwd(), 'drizzle');
  await migrate(db, {migrationsFolder});

  // Garante constraint EXCLUDE USING gist contra sobreposição de horários ativos
  await sql`
    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'appointments_no_overlap'
      ) THEN
        ALTER TABLE appointments
        ADD CONSTRAINT appointments_no_overlap
        EXCLUDE USING gist (
          calendar_id WITH =,
          tstzrange(starts_at, ends_at, '[)') WITH &&
        )
        WHERE (status <> 'cancelled');
      END IF;
    END
    $$;
  `;

  console.log('✅ Migrações concluídas com sucesso.');
}

function isDirectExecution(): boolean {
  // `import.meta.main` é específico do Bun; o check por argv cobre Node/tsx.
  const bunMain = (import.meta as ImportMeta & {main?: boolean}).main === true;
  const entry = process.argv[1];
  const nodeMain = Boolean(entry) && import.meta.url === pathToFileURL(entry).href;
  return bunMain || nodeMain;
}

if (isDirectExecution()) {
  runMigrations()
    .catch((err) => {
      console.error('❌ Falha nas migrações:', err);
      process.exitCode = 1;
    })
    .finally(() => sql.end());
}
