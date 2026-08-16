import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { app } from '../src/app';
import { prisma } from '../src/lib/prisma';

describe('Tasks API', () => {
  beforeEach(async () => prisma.task.deleteMany());
  afterAll(async () => prisma.$disconnect());

  it('cria, consulta, atualiza e exclui uma tarefa', async () => {
    const created = await request(app).post('/api/tasks').send({
      title: 'Testar a API',
      description: 'Executar os testes automatizados',
      dueDate: '2026-08-20T18:00:00.000Z'
    });
    expect(created.status).toBe(201);
    expect(created.body.status).toBe('PENDING');

    const id = created.body.id;
    expect((await request(app).get(`/api/tasks/${id}`)).status).toBe(200);

    const updated = await request(app).patch(`/api/tasks/${id}`).send({ status: 'COMPLETED' });
    expect(updated.body.status).toBe('COMPLETED');

    expect((await request(app).delete(`/api/tasks/${id}`)).status).toBe(204);
    expect((await request(app).get(`/api/tasks/${id}`)).status).toBe(404);
  });

  it('rejeita uma tarefa inválida', async () => {
    const response = await request(app).post('/api/tasks').send({ title: 'A' });
    expect(response.status).toBe(400);
  });
});
