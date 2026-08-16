import FormData from 'form-data';
import Mailgun from 'mailgun.js';
import { env } from '../config/env';

type NotificationTask = {
  id: string;
  title: string;
  description: string | null;
  status: string;
  dueDate: Date;
};

export async function sendTaskNotification(
  event: 'created' | 'updated',
  task: NotificationTask
): Promise<void> {
  if (!env.MAILGUN_API_KEY || !env.MAILGUN_DOMAIN || !env.NOTIFICATION_EMAIL) {
    console.info(`[email:skip] Tarefa ${event}: ${task.title}`);
    return;
  }

  const client = new Mailgun(FormData).client({
    username: 'api',
    key: env.MAILGUN_API_KEY
  });

  const action = event === 'created' ? 'criada' : 'atualizada';
  await client.messages.create(env.MAILGUN_DOMAIN, {
    from: env.MAILGUN_FROM ?? `TaskFlow <postmaster@${env.MAILGUN_DOMAIN}>`,
    to: [env.NOTIFICATION_EMAIL],
    subject: `Tarefa ${action}: ${task.title}`,
    text: [
      `A tarefa "${task.title}" foi ${action}.`,
      `Status: ${task.status}`,
      `Vencimento: ${task.dueDate.toLocaleString('pt-BR')}`,
      task.description ? `Descrição: ${task.description}` : ''
    ].filter(Boolean).join('\n')
  });
}
