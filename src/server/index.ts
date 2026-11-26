import {createApp} from './app';
import {deleteExpiredSessions} from './auth/session';
import {env} from './env';

const app = createApp();

async function cleanupSessions(): Promise<void> {
  try {
    const removed = await deleteExpiredSessions();
    if (removed > 0) {
      console.log(`🧹 ${removed} sessão(ões) expirada(s) removida(s).`);
    }
  } catch (err) {
    console.error('Falha ao limpar sessões expiradas:', err);
  }
}

app.listen(env.PORT, '0.0.0.0', () => {
  console.log(`Reflexsus SaaS + API rodando em http://0.0.0.0:${env.PORT} (${env.NODE_ENV})`);
});

void cleanupSessions();
const cleanupTimer = setInterval(cleanupSessions, 60 * 60 * 1000);
cleanupTimer.unref?.();