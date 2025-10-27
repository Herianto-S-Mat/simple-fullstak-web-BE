import { z } from 'zod';
import { describeRoute } from 'hono-openapi';
import { postResponseSchema, postsArrayResponseSchema, idParamSchema, paginationQuerySchema } from './validator.js';
import openApiResponses, { jsonContent } from '../../utils/openapi-responses.js';

const postOpenApi = {
  create: describeRoute({
    responses: {
      201: {
        description: 'Post created successfully',
        content: jsonContent(postResponseSchema, { id: 'string' }),
      },
      401: openApiResponses.unauthorized,
      500: openApiResponses.internalServerError,
    },
    tags: ['Posts'],
    summary: 'Create a new post',
    description: 'Creates a new post with a title and content.',
    security: [{
      BearerAuth: []
    }]
  }),

  findAll: describeRoute({
    responses: {
      200: {
        description: 'Retrieve all posts',
        content: jsonContent(postsArrayResponseSchema, { id: 'string' }),
      },
      500: openApiResponses.internalServerError,
    },
    tags: ['Posts'],
    summary: 'Get all posts',
    description: 'Retrieves a list of all posts.',
  }),

  findMy: describeRoute({
    responses: {
      200: {
        description: 'Retrieve all posts by the authenticated user',
        content: jsonContent(postsArrayResponseSchema, { id: 'string' }),
      },
      401: openApiResponses.unauthorized,
      500: openApiResponses.internalServerError,
    },
    tags: ['Posts'],
    summary: 'Get my posts',
    description: 'Retrieves a list of all posts created by the currently authenticated user.',
    security: [{
      BearerAuth: []
    }]
  }),

  findOne: describeRoute({
    responses: {
      200: {
        description: 'Retrieve a single post',
        content: jsonContent(postResponseSchema, { id: 'string' }),
      },
      404: openApiResponses.notFound,
      500: openApiResponses.internalServerError,
    },
    tags: ['Posts'],
    summary: 'Get a single post by ID',
    description: 'Retrieves a single post using its ID.',
    security: [{
      BearerAuth: []
    }]
  }),

  update: describeRoute({
    responses: {
      200: {
        description: 'Post updated successfully',
        content: jsonContent(postResponseSchema, { id: 'string' }),
      },
      401: openApiResponses.unauthorized,
      403: openApiResponses.forbidden,
      404: openApiResponses.notFound,
      500: openApiResponses.internalServerError,
    },
    tags: ['Posts'],
    summary: 'Update an existing post',
    description: 'Updates an existing post by ID.',
    security: [{
      BearerAuth: []
    }]
  }),

  remove: describeRoute({
    responses: {
      200: openApiResponses.successMessage,
      401: openApiResponses.unauthorized,
      403: openApiResponses.forbidden,
      404: openApiResponses.notFound,
      500: openApiResponses.internalServerError,
    },
    tags: ['Posts'],
    summary: 'Delete a post by ID',
    description: 'Deletes a post using its ID.',
    security: [{
      BearerAuth: []
    }]
  })
};

export default postOpenApi;
