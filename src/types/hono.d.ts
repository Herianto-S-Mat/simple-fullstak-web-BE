import { Context } from 'hono';
import { Session } from 'hono-sessions';

declare module 'hono' {
  interface ContextVariableMap {
    session: Session;
    userId: string|undefined; // Assuming userId is set by auth middleware
  }
}

// You can also define a custom Env type for OpenAPIHono if needed
// export type AppEnv = {
//   Variables: {
//     session: Session;
//     userId: string;
//   };
// };
