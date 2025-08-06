const swaggerDoc = {
  openapi: '3.0.0',
  info: {
    title: 'My TypeScript API',
    version: '1.0.0',
    description: 'A simple Express API with Swagger and TypeScript',
  },
  apis: ['./src/routes/*.ts'], // adjust path if neede
  servers: [
    {
      url: 'http://localhost:3000/api/v1',
    },
  ],
  paths: {
    '/': {
      get: {
        tags: ['Main Api'],
        summary: 'Returns a greeting message',
        responses: {
          200: {
            description: 'Successful response',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: {
                      type: 'string',
                      example: 'Hello from TypeScript Express Server!',
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
};

export default swaggerDoc;
