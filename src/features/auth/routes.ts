import authService from './service.js';
import { loginSchema, registerSchema } from './validator.js';
import { Hono } from 'hono';
import { validator } from 'hono-openapi';
import authOpenApi from './openapi-describe.js';
import { generateToken } from '../../utils/jwt.js';

const authRoutes = new Hono();

authRoutes.post(
  '/register',
  validator('json', registerSchema),
  authOpenApi.register,
  async (c) => {

    const { email, password, username } = await c.req.valid('json');

    try {

      const user = await authService.registerUser(email, password, username);
      const responseUser = { email: user.email, username: user.username };

      return c.json({ message: 'User registered successfully', user: responseUser }, 201);

    } catch (error: any) {

      if (error.code === 'P2002') {

        return c.json({ message: 'Email or username already exists' }, 409);

      }

      return c.json({ message: 'Internal server error' }, 500);

    }

  }
);

authRoutes.post(
  '/login',
  authOpenApi.login,
  validator('json', loginSchema),
  async (c) => {

    const { email, password } = await c.req.valid('json');

    try {

      const user = await authService.loginUser(email, password);

      if (!user) {

        return c.json({ message: 'Invalid credentials' }, 401);

      }

      const token = await generateToken(user.id);
      const responseUser = { email: user.email, username: user.username };

      return c.json({ message: 'Login successful', user: responseUser, token });

    } catch (error) {

      return c.json({ message: 'Internal server error' }, 500);

    }

  }
);

export default authRoutes;