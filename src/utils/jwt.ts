import { sign, jwt } from 'hono/jwt'

// TODO: Move to environment variables
const JWT_SECRET = 'this-is-a-very-long-secret-key-at-least-32-chars';

export const generateToken = async (userId: string) => {
  const payload = {
    sub: userId,
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7, // 7 days
  };
  const token = await sign(payload, JWT_SECRET);
  return token;
};

export const jwtMiddleware = () => jwt({ secret: JWT_SECRET });
