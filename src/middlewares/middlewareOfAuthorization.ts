import type { Context, Next } from 'hono';

export const middlewareOfAuthorization = async (c: Context, next: Next) => {
  const payload = c.get('jwtPayload');
  if (!payload.sub) {
    return c.json({ message: 'Unauthorized' }, 401);
  }
  c.set('userId', payload.sub);
  await next();
};
