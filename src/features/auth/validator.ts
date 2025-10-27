import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  username: z.string().min(3).regex(/^[a-z0-9_]+$/, 'Username can only contain lowercase letters, numbers, and underscores.')
})


export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});


export const userAuthResponseSchema = z.object({
  message: z.string(),
  user: z.object({ email: z.string(), username: z.string() }),
});

export const loginResponseSchema = userAuthResponseSchema.extend({
  token: z.string(),
});