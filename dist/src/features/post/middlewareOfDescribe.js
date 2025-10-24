import { z } from 'zod';
import { describeRoute } from 'hono-openapi';
import { postResponseSchema, postsArrayResponseSchema, idParamSchema, paginationQuerySchema } from './validator.js';
import { unauthorizedResponse, forbiddenResponse, notFoundResponse, internalServerErrorResponse, successMessageResponse } from '../../utils/openapi-responses.js';
import { jsonContent } from '../../utils/openapi-content.js';
export const createPostOpenApi = describeRoute({
    responses: {
        201: {
            description: 'Post created successfully',
            content: jsonContent(z.toJSONSchema(postResponseSchema)),
        },
        401: unauthorizedResponse,
        500: internalServerErrorResponse,
    },
    tags: ['Posts'],
    summary: 'Create a new post',
    description: 'Creates a new post with a title and content.',
    security: [{
            SessionAuth: []
        }]
});
export const findAllPostsOpenApi = describeRoute({
    responses: {
        200: {
            description: 'Retrieve all posts',
            content: jsonContent(z.toJSONSchema(postsArrayResponseSchema)),
        },
        500: internalServerErrorResponse,
    },
    tags: ['Posts'],
    summary: 'Get all posts',
    description: 'Retrieves a list of all posts.',
    security: [{
            SessionAuth: []
        }]
});
export const findOnePostOpenApi = describeRoute({
    responses: {
        200: {
            description: 'Retrieve a single post',
            content: jsonContent(z.toJSONSchema(postResponseSchema)),
        },
        404: notFoundResponse,
        500: internalServerErrorResponse,
    },
    tags: ['Posts'],
    summary: 'Get a single post by ID',
    description: 'Retrieves a single post using its ID.',
    security: [{
            SessionAuth: []
        }]
});
export const updatePostOpenApi = describeRoute({
    responses: {
        200: {
            description: 'Post updated successfully',
            content: jsonContent(z.toJSONSchema(postResponseSchema)),
        },
        401: unauthorizedResponse,
        403: forbiddenResponse,
        404: notFoundResponse,
        500: internalServerErrorResponse,
    },
    tags: ['Posts'],
    summary: 'Update an existing post',
    description: 'Updates an existing post by ID.',
    security: [{
            SessionAuth: []
        }]
});
export const removePostOpenApi = describeRoute({
    responses: {
        200: successMessageResponse,
        401: unauthorizedResponse,
        403: forbiddenResponse,
        404: notFoundResponse,
        500: internalServerErrorResponse,
    },
    tags: ['Posts'],
    summary: 'Delete a post by ID',
    description: 'Deletes a post using its ID.',
    security: [{
            SessionAuth: []
        }]
});
