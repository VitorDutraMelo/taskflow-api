import { NextFunction, Request, Response } from 'express';
import { createTaskSchema, updateTaskSchema } from '../schemas/task.schema';
import { taskService } from '../services/task.service';

export const taskController = {
  async list(_req: Request, res: Response, next: NextFunction) {
    try { res.json(await taskService.list()); } catch (error) { next(error); }
  },
  async find(req: Request, res: Response, next: NextFunction) {
    try {
      const task = await taskService.find(req.params.id);
      if (!task) return res.status(404).json({ message: 'Tarefa não encontrada' });
      res.json(task);
    } catch (error) { next(error); }
  },
  async create(req: Request, res: Response, next: NextFunction) {
    try { res.status(201).json(await taskService.create(createTaskSchema.parse(req.body))); }
    catch (error) { next(error); }
  },
  async update(req: Request, res: Response, next: NextFunction) {
    try { res.json(await taskService.update(req.params.id, updateTaskSchema.parse(req.body))); }
    catch (error) { next(error); }
  },
  async remove(req: Request, res: Response, next: NextFunction) {
    try { await taskService.remove(req.params.id); res.status(204).send(); }
    catch (error) { next(error); }
  }
};
