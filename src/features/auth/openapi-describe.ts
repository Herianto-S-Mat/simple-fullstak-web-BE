
import { describeRoute } from 'hono-openapi';
import { userAuthResponseSchema, loginResponseSchema } from './validator.js';
import openApiResponses, { jsonContent } from '../../utils/openapi-responses.js';

const authOpenApi = {
  register: describeRoute({
    responses: {
      201: {
        description: 'User registered successfully',
        content: jsonContent(userAuthResponseSchema, { 
          message: 'User registered successfully',
          user: { email: 'user@example.com', username: 'string' }
        }),
      },
      409: openApiResponses.conflict,
      500: openApiResponses.internalServerError,
    },
    tags: ['Auth'],
    summary: 'Register a new user',
    description: 'Registers a new user with email, password, and username.',
  }),

  login: describeRoute({
    responses: {
      200: {
        description: 'User logged in successfully',
        content: jsonContent(loginResponseSchema, { 
          message: 'Login successful',
          e: { email: 'user@example.com', username: 'string' },
          token: 'string'
        }),
      },
      401: openApiResponses.unauthorized,
      500: openApiResponses.internalServerError,
    },
    tags: ['Auth'],
    summary: 'Login a user',
    description: 'Logs in a user with email and password.',
  }),
};

export default authOpenApi;
