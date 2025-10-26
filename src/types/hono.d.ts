import type { JwtPayload } from 'hono/jwt';

declare module 'hono' {
  interface ContextVariableMap {
    userId: string;
    jwtPayload: JwtPayload;
  }
}
