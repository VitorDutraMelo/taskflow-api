import { prisma } from '../lib/prisma';
import { CreateTaskInput, UpdateTaskInput } from '../schemas/task.schema';
import { sendTaskNotification } from './email.service';

export const taskService = {
  list: () => prisma.task.findMany({ orderBy: { createdAt: 'desc' } }),
  find: (id: string) => prisma.task.findUnique({ where: { id } }),

  async create(data: CreateTaskInput) {
    const task = await prisma.task.create({
      data: { ...data, dueDate: new Date(data.dueDate) }
    });
    void sendTaskNotification('created', task).catch((error) =>
      console.error('[email:error]', error instanceof Error ? error.message : error)
    );
    return task;
  },

  async update(id: string, data: UpdateTaskInput) {
    const task = await prisma.task.update({
      where: { id },
      data: { ...data, dueDate: data.dueDate ? new Date(data.dueDate) : undefined }
    });
    void sendTaskNotification('updated', task).catch((error) =>
      console.error('[email:error]', error instanceof Error ? error.message : error)
    );
    return task;
  },

  remove: (id: string) => prisma.task.delete({ where: { id } })
};
