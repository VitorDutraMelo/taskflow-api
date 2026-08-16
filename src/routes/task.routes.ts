import { Router } from 'express';
import { taskController } from '../controllers/task.controller';

export const taskRoutes = Router();

/**
 * @openapi
 * /api/tasks:
 *   get:
 *     summary: Lista todas as tarefas
 *     tags: [Tasks]
 *     responses:
 *       200:
 *         description: Lista de tarefas
 *         content:
 *           application/json:
 *             schema: { type: array, items: { $ref: '#/components/schemas/Task' } }
 *   post:
 *     summary: Cria uma tarefa e dispara uma notificação
 *     tags: [Tasks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/TaskInput' }
 *     responses:
 *       201: { description: Tarefa criada }
 *       400: { description: Dados inválidos }
 */
taskRoutes.route('/').get(taskController.list).post(taskController.create);

/**
 * @openapi
 * /api/tasks/{id}:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       schema: { type: string }
 *   get:
 *     summary: Busca uma tarefa pelo ID
 *     tags: [Tasks]
 *     responses:
 *       200: { description: Tarefa encontrada }
 *       404: { description: Tarefa não encontrada }
 *   patch:
 *     summary: Atualiza uma tarefa e dispara uma notificação
 *     tags: [Tasks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/TaskInput' }
 *     responses:
 *       200: { description: Tarefa atualizada }
 *       404: { description: Tarefa não encontrada }
 *   delete:
 *     summary: Exclui uma tarefa
 *     tags: [Tasks]
 *     responses:
 *       204: { description: Tarefa excluída }
 *       404: { description: Tarefa não encontrada }
 */
taskRoutes.route('/:id')
  .get(taskController.find)
  .patch(taskController.update)
  .delete(taskController.remove);
