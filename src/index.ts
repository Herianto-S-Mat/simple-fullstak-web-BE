import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import authRoutes from './features/auth/routes.js'
import postRoutes from './features/post/routes.js'
import openAPIRouteHandler from './features/swagger/handler.js'
import { swaggerUI } from '@hono/swagger-ui'
import { cors } from 'hono/cors'

const app = new Hono()

app.use('/api/*', cors())

app.route('/api/v1/auth', authRoutes)
app.route('/api/v1/posts', postRoutes)

app.get(
  '/doc',
  openAPIRouteHandler(app, {
    documentation: {
      info: {
        title: 'Hono API',
        version: '1.0.0',
        description: 'Greeting API',
      },
      servers: [
        { url: 'http://localhost:3200', description: 'Local Server' },
      ],
      components: {
        securitySchemes: {
          BearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT'
          }
        }
      }
    },
  })
)

app.get('/swagger-ui', swaggerUI({
    url: '/doc',
  }));

serve({
  fetch: app.fetch,
  port: 3200
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})