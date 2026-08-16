import swaggerJsdoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'TaskFlow API',
      version: '1.0.0',
      description: 'API REST para tarefas diárias com notificações pelo Mailgun.'
    },
    servers: [{ url: 'http://localhost:3000', description: 'Ambiente local' }],
    components: {
      schemas: {
        Task: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'cm123abc' },
            title: { type: 'string', example: 'Finalizar desafio da API' },
            description: { type: 'string', nullable: true, example: 'Criar documentação Swagger' },
            status: { type: 'string', enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED'] },
            dueDate: { type: 'string', format: 'date-time', example: '2026-08-20T18:00:00.000Z' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        TaskInput: {
          type: 'object',
          required: ['title', 'dueDate'],
          properties: {
            title: { type: 'string', minLength: 3, maxLength: 120 },
            description: { type: 'string', maxLength: 1000 },
            status: { type: 'string', enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED'], default: 'PENDING' },
            dueDate: { type: 'string', format: 'date-time' }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.ts']
});
