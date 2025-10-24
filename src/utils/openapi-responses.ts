
import z from 'zod';
import { jsonContent } from './openapi-content.js';

const messageSchema = z.object({ message: z.string() });


export const unauthorizedResponse = {
  description: 'Unauthorized',
  content: jsonContent(messageSchema, { message: 'Unauthorized' }),
};

export const badRequestResponse = {
  description: 'Bad Request',
  content: jsonContent(messageSchema, { message: 'Bad Request' }),
};

export const forbiddenResponse = {
  description: 'Forbidden',
  content: jsonContent(messageSchema, { message: 'Forbidden' }),
};

export const notFoundResponse = {
  description: 'Not Found',
  content: jsonContent(messageSchema, { message: 'Not Found' }),
};

export const conflictResponse = {
  description: 'Conflict',
  content: jsonContent(messageSchema, { message: 'Conflict' }),
};

export const internalServerErrorResponse = {
  description: 'Internal server error',
  content: jsonContent(messageSchema, { message: 'Internal server error' }),
};

export const successMessageResponse = {
  description: 'Success',
  content: jsonContent(messageSchema, { message: 'Success' }),
};
