import { sessionMiddleware, CookieStore } from 'hono-sessions';
export const middlewareOfSession = sessionMiddleware({
    store: new CookieStore(),
    encryptionKey: 'this-is-a-very-long-secret-key-at-least-32-chars', // TODO: Move to environment variables
    // You can configure other options here, like expiration, cookie name, etc.
});
