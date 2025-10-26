import { createPost, getPosts, getPostById, updatePost, deletePost } from './service.js';
import { Hono } from 'hono';
import { validator } from 'hono-openapi';
import { createPostOpenApi, findAllPostsOpenApi, findOnePostOpenApi, updatePostOpenApi, removePostOpenApi } from './middlewareOfDescribe.js';
import { createPostSchema, updatePostSchema, idParamSchema, paginationQuerySchema } from './validator.js';
import { middlewareOfAuthorization } from '../../middlewares/middlewareOfAuthorization.js';
import { jwtMiddleware } from '../../utils/jwt.js';

const postRoutes = new Hono();

postRoutes.use('/*', jwtMiddleware(), middlewareOfAuthorization);

postRoutes.post(
  '/',
  createPostOpenApi,
  validator('json', createPostSchema),
  async (c) => {
    const { title, content } = c.req.valid('json');
    const authorId = c.get('userId'); 
    if (!authorId) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    try {
      const post = await createPost(title, content, authorId);
      return c.json(post, 201);
    } catch (error) {
      return c.json({ message: 'Internal server error' }, 500);
    }
  }
);

postRoutes.get(
  '/',
  findAllPostsOpenApi,
  validator('query', paginationQuerySchema),
  async (c) => {
    const { page, size } = c.req.valid('query');
    try {
      const posts = await getPosts(page, size); 
      return c.json(posts);
    } catch (error) {
      return c.json({ message: 'Internal server error' }, 500);
    }
  }
);

postRoutes.get(
  '/:id',
  findOnePostOpenApi,
  validator('param', idParamSchema),
  async (c) => {
    const { id } = c.req.valid('param');
    try {
      const post = await getPostById(id);
      if (!post) {
        return c.json({ message: 'Post not found' }, 404);
      }
      return c.json(post);
    } catch (error) {
      return c.json({ message: 'Internal server error' }, 500);
    }
  }
);

postRoutes.put(
  '/:id',
  updatePostOpenApi,
  validator('param', idParamSchema),
  validator('json', updatePostSchema),
  async (c) => {
    const { id } = c.req.valid('param');
    const { title, content } = c.req.valid('json');
    const authorId = c.get('userId');
    if (!authorId) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    try {
      const existingPost = await getPostById(id);
      if (!existingPost) {
        return c.json({ message: 'Post not found' }, 404);
      }
      if (existingPost.authorId !== authorId) {
        return c.json({ message: 'Forbidden' }, 401);
      }
      const updatedPost = await updatePost(id, title, content);
      return c.json(updatedPost);
    } catch (error) {
      return c.json({ message: 'Internal server error' }, 500);
    }
  }
);

postRoutes.delete(
  '/:id',
  removePostOpenApi,
  validator('param', idParamSchema),
  async (c) => {
    const { id } = c.req.valid('param');
    const authorId = c.get('userId');
    if (!authorId) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    try {
      const existingPost = await getPostById(id);
      if (!existingPost) {
        return c.json({ message: 'Post not found' }, 404);
      }
      if (existingPost.authorId !== authorId) {
        return c.json({ message: 'Forbidden' }, 403);
      }
      await deletePost(id);
      return c.json({ message: 'Post deleted successfully' });
    } catch (error) {
      return c.json({ message: 'Internal server error' }, 500);
    }
  }
);

export default postRoutes; // Export postRoutes