import { getCookie } from 'hono/cookie';
export const middlewareOfAuthorization = async (c, next) => {
    const session = c.get('session');
    const userId = session.get('userId');
    if (!userId) {
        return c.json({ message: 'Unauthorized' }, 401);
    }
    c.set('userId', userId);
    await next();
};
