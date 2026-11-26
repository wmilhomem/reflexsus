import {parseCookie} from './cookie';
import type {NextFunction, Request, Response} from 'express';
import type {PlanFeatures} from '../db/schema';
import {HttpError, asyncHandler} from '../lib/http';
import {SESSION_COOKIE_NAME, validateSession} from './session';

export interface AuthContext {
  sessionId: string;
  userId: string;
  tenantId: string;
  role: 'owner' | 'admin' | 'manager' | 'agent' | 'professional' | 'receptionist';
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  tenant: {
    id: string;
    name: string;
    slug: string;
    timezone: string;
    status: string;
  };
  plan: {
    code: string;
    name: string;
    features: PlanFeatures;
  } | null;
}

declare global {
  namespace Express {
    interface Request {
      auth?: AuthContext;
      requestId?: string;
    }
  }
}

export const requireAuth = asyncHandler(async (req: Request, _res: Response, next: NextFunction) => {
  const cookies = parseCookie(req.headers.cookie ?? '');
  const rawToken = cookies[SESSION_COOKIE_NAME];

  if (!rawToken) {
    throw new HttpError(401, 'UNAUTHENTICATED', 'Sessão não encontrada.');
  }

  const found = await validateSession(rawToken);
  if (!found) {
    throw new HttpError(401, 'INVALID_SESSION', 'Sessão inválida ou expirada.');
  }

  req.auth = {
    sessionId: found.session.id,
    userId: found.user.id,
    tenantId: found.tenant.id,
    role: found.user.role,
    user: {
      id: found.user.id,
      name: found.user.name,
      email: found.user.email,
      role: found.user.role,
    },
    tenant: {
      id: found.tenant.id,
      name: found.tenant.name,
      slug: found.tenant.slug,
      timezone: found.tenant.timezone,
      status: found.tenant.status,
    },
    plan: found.plan
      ? {
          code: found.plan.code,
          name: found.plan.name,
          features: found.plan.features,
        }
      : null,
  };

  next();
});

export function requireRole(...allowedRoles: AuthContext['role'][]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.auth) {
      return next(new HttpError(401, 'UNAUTHENTICATED', 'Não autenticado.'));
    }
    if (!allowedRoles.includes(req.auth.role)) {
      return next(new HttpError(403, 'FORBIDDEN', 'Permissão insuficiente.'));
    }
    next();
  };
}

export function requireModule(moduleName: string) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.auth) {
      return next(new HttpError(401, 'UNAUTHENTICATED', 'Não autenticado.'));
    }
    if (!['trialing', 'active'].includes(req.auth.tenant.status)) {
      return next(new HttpError(402, 'SUBSCRIPTION_INACTIVE', 'Assinatura inativa ou pendente.'));
    }
    const allowedModules = req.auth.plan?.features?.modules;
    if (!Array.isArray(allowedModules) || !allowedModules.includes(moduleName)) {
      return next(
        new HttpError(403, 'PLAN_UPGRADE_REQUIRED', `Módulo "${moduleName}" não incluído no plano atual.`),
      );
    }
    next();
  };
}
