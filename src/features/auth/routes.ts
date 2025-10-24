import { registerUser, loginUser } from './service.js';
import { loginSchema, registerSchema } from './validator.js';
import { Hono } from 'hono';
import { validator } from 'hono-openapi';
import { registerOpenApi, loginOpenApi, logoutOpenApi } from './middlewareOfDescribe.js';

const authRoutes = new Hono();

authRoutes.post(
  '/register',
  registerOpenApi,
  validator('json', registerSchema),
  async (c) => {

    const { email, password } = await c.req.json();

    try {

      const user = await registerUser(email, password);
      const responseUser = { id: user.id, email: user.email };

      return c.json({ message: 'User registered successfully', user: responseUser }, 201);

    } catch (error: any) {

      if (error.code === 'P2002') {

        return c.json({ message: 'Email already exists' }, 409);

      }

      return c.json({ message: 'Internal server error' }, 500);

    }

  }
);

authRoutes.post(
  '/login',
  loginOpenApi,
  validator('json', loginSchema),
  async (c) => {

    const { email, password } = await c.req.valid('json');

    try {

      const user = await loginUser(email, password);

      if (!user) {

        return c.json({ message: 'Invalid credentials' }, 401);

      }

      const session = c.get('session');

      session.set('userId', user.id);
      const responseUser = { id: user.id, email: user.email };

      return c.json({ message: 'Login successful', user: responseUser } );

    } catch (error) {

      return c.json({ message: 'Internal server error' }, 500);

    }

  }
);

authRoutes.post(
  '/logout',
  logoutOpenApi,
  async (c) => {
    const session = c.get('session');
    session.set('userId', null);
    return c.json({ message: 'Logout successful' });
  }
);

export default authRoutes;