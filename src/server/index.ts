import {createApp} from './app';
import {env} from './env';

const app = createApp();

app.listen(env.PORT, '0.0.0.0', () => {
  console.log(`Reflexsus SaaS + API rodando em http://0.0.0.0:${env.PORT} (${env.NODE_ENV})`);
});
