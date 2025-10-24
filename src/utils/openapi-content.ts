import { resolver } from "hono-openapi";

export const jsonContent = (schema: any, example: any) => ({
  'application/json': {
    schema: {
      ...resolver(schema, example),
    }
  },
});
