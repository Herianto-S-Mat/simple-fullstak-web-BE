
import { describeRoute } from 'hono-openapi';
import { userAuthResponseSchema } from './validator.js';
import { unauthorizedResponse, conflictResponse, internalServerErrorResponse } from '../../utils/openapi-responses.js';
import { jsonContent } from '../../utils/openapi-content.js';
import z from 'zod';

export const registerOpenApi = describeRoute({
  responses: {
    201: {
      description: 'User registered successfully',
      content: jsonContent(userAuthResponseSchema, { id: 'string' }),
    },
    409: conflictResponse,
    500: internalServerErrorResponse,
  },
  tags: ['Auth'],
  summary: 'Register a new user',
  description: 'Registers a new user with email and password.',
});

export const loginOpenApi = describeRoute({
  responses: {
    200: {
      description: 'User logged in successfully',
      content: jsonContent(userAuthResponseSchema, { id: 'string' }),
    },
    401: unauthorizedResponse,
    500: internalServerErrorResponse,
  },
  tags: ['Auth'],
  summary: 'Login a user',
  description: 'Logs in a user with email and password.',
});
