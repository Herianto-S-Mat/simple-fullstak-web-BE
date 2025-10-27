import postService from './service.js';
import { Hono } from 'hono';
import { validator } from 'hono-openapi';
import postOpenApi from './openapi-describe.js';
import { createPostSchema, updatePostSchema, idParamSchema, paginationQuerySchema } from './validator.js';
import { middlewareOfAuthorization } from '../../middlewares/authorization.js';
import { jwtMiddleware } from '../../utils/jwt.js';

const postRoutes = new Hono();

// Public route: Get all posts
postRoutes.get(
  '/',
  postOpenApi.findAll,
  validator('query', paginationQuerySchema),
  async (c) => {
    const { page, size } = c.req.valid('query');
    try {
      const posts = await postService.getPosts(page, size); 
      return c.json(posts);
    } catch (error) {
      return c.json({ message: 'Internal server error' }, 500);
    }
  }
);

// Authorized route: Get current user's posts (specific before general)
postRoutes.get(
  '/my',
  postOpenApi.findMy, 
  validator('query', paginationQuerySchema),
  jwtMiddleware(),
  middlewareOfAuthorization,
  async (c) => {
    const { page, size } = c.req.valid('query');
    const authorId = c.get('userId');
    if (!authorId) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    try {
      const posts = await postService.getPostsOfAuthorId(authorId, page, size);
      return c.json(posts);
    } catch (error) {
      return c.json({ message: 'Internal server error' }, 500);
    }
  }
);

// Public route: Get a single post by ID (general after specific)
postRoutes.get(
  '/:id',
  postOpenApi.findOne,
  validator('param', idParamSchema),
  async (c) => {
    const { id } = c.req.valid('param');
    try {
      const post = await postService.getPostById(id);
      if (!post) {
        return c.json({ message: 'Post not found' }, 404);
      }
      return c.json(post);
    } catch (error) {
      return c.json({ message: 'Internal server error' }, 500);
    }
  }
);

// Authorized route: Create a new post
postRoutes.post(
  '/',
  postOpenApi.create,
  validator('json', createPostSchema),
  jwtMiddleware(),
  middlewareOfAuthorization,
  async (c) => {
    const { title, content } = c.req.valid('json');
    const authorId = c.get('userId'); 
    if (!authorId) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    try {
      const post = await postService.createPost(title, content, authorId);
      return c.json(post, 201);
    } catch (error) {
      return c.json({ message: 'Internal server error' }, 500);
    }
  }
);

// Authorized route: Update a post
postRoutes.put(
  '/:id',
  postOpenApi.update,
  validator('param', idParamSchema),
  validator('json', updatePostSchema),
  jwtMiddleware(),
  middlewareOfAuthorization,
  async (c) => {
    const { id } = c.req.valid('param');
    const { title, content } = c.req.valid('json');
    const authorId = c.get('userId');
    if (!authorId) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    try {
      const existingPost = await postService.getPostById(id);
      if (!existingPost) {
        return c.json({ message: 'Post not found' }, 404);
      }
      if (existingPost.authorId !== authorId) {
        return c.json({ message: 'Forbidden' }, 401);
      }
      const updatedPost = await postService.updatePost(id, title, content);
      return c.json(updatedPost);
    } catch (error) {
      return c.json({ message: 'Internal server error' }, 500);
    }
  }
);

// Authorized route: Delete a post
postRoutes.delete(
  '/:id',
  postOpenApi.remove,
  validator('param', idParamSchema),
  jwtMiddleware(),
  middlewareOfAuthorization,
  async (c) => {
    const { id } = c.req.valid('param');
    const authorId = c.get('userId');
    if (!authorId) {
      return c.json({ message: 'Unauthorized' }, 401);
    }
    try {
      const existingPost = await postService.getPostById(id);
      if (!existingPost) {
        return c.json({ message: 'Post not found' }, 404);
      }
      if (existingPost.authorId !== authorId) {
        return c.json({ message: 'Forbidden' }, 403);
      }
      await postService.deletePost(id);
      return c.json({ message: 'Post deleted successfully' });
    } catch (error) {
      return c.json({ message: 'Internal server error' }, 500);
    }
  }
);

export default postRoutes;