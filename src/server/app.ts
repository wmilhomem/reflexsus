import {randomUUID} from 'node:crypto';
import express, {type NextFunction, type Request, type Response} from 'express';
import path from 'path';
import {HttpError} from './lib/http';
import {securityHeaders} from './lib/security';
import {authRouter} from './modules/auth/auth.routes';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(securityHeaders);

  app.use((req, res, next) => {
    const reqId = (req.headers['x-request-id'] as string) || randomUUID();
    req.requestId = reqId;
    res.setHeader('X-Request-Id', reqId);
    next();
  });

  app.use(express.json({limit: '1mb'}));

  app.get('/api/health', (_req, res) => {
    res.json({status: 'ok', service: 'reflexsus-api', timestamp: new Date().toISOString()});
  });

  app.use('/api/auth', authRouter);

  // Qualquer rota /api/* não mapeada retorna JSON 404 (nunca cai no index.html)
  app.use('/api', (_req, _res, next) => {
    next(new HttpError(404, 'NOT_FOUND', 'Endpoint não encontrado.'));
  });

  // Assets e fallback SPA
  const distPath = path.resolve(process.cwd(), 'dist');
  app.use(express.static(distPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });

  // Error handler centralizado
  app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof HttpError) {
      res.status(err.statusCode).json({
        error: {
          code: err.code,
          message: err.message,
          details: err.details,
          requestId: req.requestId,
        },
      });
      return;
    }

    console.error(`[${req.requestId}] Erro não tratado:`, err);
    res.status(500).json({
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Erro interno no servidor.',
        requestId: req.requestId,
      },
    });
  });

  return app;
}
