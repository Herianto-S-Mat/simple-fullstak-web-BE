import { Hono } from 'hono';
import { swaggerUI } from '@hono/swagger-ui';
import { openApiDocument } from './openapi-spec.js';
import { openAPIRouteHandler } from 'hono-openapi'; // Import getOpenApiDocs from hono-openapi
export function setupSwagger(app) {
    // Generate OpenAPI JSON document from the app's routes
    const docs = openAPIRouteHandler(app, openApiDocument);
    // Serve the OpenAPI JSON document
    app.get('/swagger/doc', (c) => {
        return c.json(docs);
    });
    // Serve the Swagger UI
    app.get('/swagger-ui', swaggerUI({
        url: '/swagger/doc',
    }));
}
