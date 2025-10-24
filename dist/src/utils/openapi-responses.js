import { messageSchema } from './response.js';
import { jsonContent } from './openapi-content.js';
export const unauthorizedResponse = {
    description: 'Unauthorized',
    content: jsonContent(messageSchema),
};
export const badRequestResponse = {
    description: 'Bad Request',
    content: jsonContent(messageSchema),
};
export const forbiddenResponse = {
    description: 'Forbidden',
    content: jsonContent(messageSchema),
};
export const notFoundResponse = {
    description: 'Not Found',
    content: jsonContent(messageSchema),
};
export const conflictResponse = {
    description: 'Conflict',
    content: jsonContent(messageSchema),
};
export const internalServerErrorResponse = {
    description: 'Internal server error',
    content: jsonContent(messageSchema),
};
export const successMessageResponse = {
    description: 'Success',
    content: jsonContent(messageSchema),
};
