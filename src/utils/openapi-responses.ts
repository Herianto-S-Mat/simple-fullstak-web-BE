import z from 'zod';
import { resolver } from "hono-openapi";

const messageSchema = z.object({ message: z.string() });

export const jsonContent = (schema: any, example: any) => ({
  'application/json': {
    schema: resolver(schema),
    example,
  },
});

const openApiResponses = {
  unauthorized: {
    description: 'Unauthorized',
    content: jsonContent(messageSchema, { message: 'Unauthorized' }),
  },
  badRequest: {
    description: 'Bad Request',
    content: jsonContent(messageSchema, { message: 'Bad Request' }),
  },
  forbidden: {
    description: 'Forbidden',
    content: jsonContent(messageSchema, { message: 'Forbidden' }),
  },
  notFound: {
    description: 'Not Found',
    content: jsonContent(messageSchema, { message: 'Not Found' }),
  },
  conflict: {
    description: 'Conflict',
    content: jsonContent(messageSchema, { message: 'Conflict' }),
  },
  internalServerError: {
    description: 'Internal server error',
    content: jsonContent(messageSchema, { message: 'Internal server error' }),
  },
  successMessage: {
    description: 'Success',
    content: jsonContent(messageSchema, { message: 'Success' }),
  },
};

export default openApiResponses;
