import { z } from 'zod';

export const createPostSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
});

export const updatePostSchema = z.object({
  title: z.string().min(1).optional(),
  content: z.string().min(1).optional(),
});

export const idParamSchema = z.object({
  id: z.string().cuid(),
});

export const paginationQuerySchema = z.object({
  page: z.string().optional().default('1').transform(Number),
  size: z.string().optional().default('10').transform(Number),
});

export const postResponseSchema = z.object({
  id: z.string(),
  title: z.string(),
  content: z.string(),
  authorId: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const postsArrayResponseSchema = z.object({ 
  posts: z.array(postResponseSchema),
  page: z.number(),
  size: z.number(),
  totalPages: z.number(),
  nextPage: z.string().nullable(),
  previousPage: z.string().nullable(),
});