import cors from 'cors';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './docs/swagger';
import { errorHandler } from './middleware/error.middleware';
import { taskRoutes } from './routes/task.routes';

export const app = express();

app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/tasks', taskRoutes);
app.use((_req, res) => res.status(404).json({ message: 'Rota não encontrada' }));
app.use(errorHandler);
