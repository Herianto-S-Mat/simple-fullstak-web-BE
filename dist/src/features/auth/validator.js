import { z } from 'zod';
export const registerSchema = z.object({
    email: z.string(),
    password: z.string().min(6),
});
export const loginSchema = z.object({
    email: z.string(),
    password: z.string().min(6),
});
export const userAuthResponseSchema = z.object({
    message: z.string(),
    user: z.object({ id: z.string(), email: z.string() }),
});
