<p align="right">🇧🇷 <b>Português (Brasil)</b> · 🇬🇧 <a href="README.md">English</a></p>

# ✅ TaskFlow API

API REST para gerenciamento de tarefas diárias, desenvolvida com **Node.js, TypeScript, Express, Prisma e SQLite**. Ao criar ou atualizar uma tarefa, a aplicação envia uma notificação por e-mail usando a API do **Mailgun**.

![Visão geral da TaskFlow API](./assets/api-overview.svg)

## Sobre o desafio

Este projeto atende aos seguintes requisitos:

- CRUD completo de tarefas;
- campos de título, descrição, status e data de vencimento;
- notificações por e-mail na criação e atualização;
- integração com o Mailgun em modo de teste gratuito;
- documentação interativa com Swagger/OpenAPI;
- persistência local com SQLite;
- validação dos dados de entrada;
- respostas HTTP e tratamento de erros padronizados;
- testes automatizados do fluxo CRUD.

## Tecnologias

- Node.js + TypeScript
- Express
- Prisma ORM + SQLite
- Zod
- Mailgun
- Swagger UI / OpenAPI 3
- Vitest + Supertest

## Arquitetura

```text
src/
├── config/       # Variáveis de ambiente
├── controllers/  # Entrada e resposta HTTP
├── docs/         # Configuração OpenAPI
├── lib/          # Cliente Prisma
├── middleware/   # Tratamento global de erros
├── routes/       # Rotas e anotações Swagger
├── schemas/      # Validação com Zod
└── services/     # Regras de negócio e Mailgun
```

## Como executar

### Pré-requisitos

- Node.js 20 ou superior
- npm 10 ou superior

### Instalação

```bash
git clone https://github.com/VitorDutraMelo/taskflow-api.git
cd taskflow-api
npm install
```

Copie o arquivo de ambiente:

```bash
cp .env.example .env
```

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Prepare o banco de dados e inicie o servidor:

```bash
npm run db:setup
npm run dev
```

A API estará em `http://localhost:3000` e a documentação em `http://localhost:3000/docs`.

## Documentação Swagger

O Swagger permite consultar os contratos e testar todas as rotas diretamente pelo navegador.

![Preview da documentação Swagger](./assets/swagger-preview.svg)

## Rotas

| Método | Endpoint | Descrição | Resposta de sucesso |
|---|---|---|---|
| `GET` | `/health` | Verifica a saúde da API | `200` |
| `GET` | `/api/tasks` | Lista as tarefas | `200` |
| `GET` | `/api/tasks/:id` | Busca uma tarefa | `200` |
| `POST` | `/api/tasks` | Cria e notifica | `201` |
| `PATCH` | `/api/tasks/:id` | Atualiza e notifica | `200` |
| `DELETE` | `/api/tasks/:id` | Exclui uma tarefa | `204` |

### Criar uma tarefa

```http
POST /api/tasks
Content-Type: application/json
```

```json
{
  "title": "Finalizar desafio da API",
  "description": "Revisar o README e executar os testes",
  "status": "PENDING",
  "dueDate": "2026-08-20T18:00:00.000Z"
}
```

### Atualizar uma tarefa

```http
PATCH /api/tasks/:id
Content-Type: application/json
```

```json
{
  "status": "COMPLETED"
}
```

Os status aceitos são `PENDING`, `IN_PROGRESS` e `COMPLETED`. A data deve estar no formato ISO 8601.

## Configuração do Mailgun

1. Crie uma conta no Mailgun e acesse o domínio de teste (*sandbox*).
2. Autorize o e-mail que receberá as notificações.
3. Copie a API Key e o domínio do sandbox.
4. Preencha o arquivo `.env`:

```env
MAILGUN_API_KEY=sua-api-key
MAILGUN_DOMAIN=sandboxxxxxxxxx.mailgun.org
MAILGUN_FROM="TaskFlow <postmaster@sandboxxxxxxxxx.mailgun.org>"
NOTIFICATION_EMAIL=email-autorizado@example.com
```

> Nunca envie o arquivo `.env` ao GitHub. Ele já está protegido pelo `.gitignore`.

Sem as credenciais, a API continua funcionando e registra no terminal que o envio foi ignorado. Uma falha temporária no e-mail também não desfaz uma tarefa já salva.

## Testes

Prepare o banco e execute:

```bash
npm run db:setup
npm test
```

Os testes cobrem criação, consulta, atualização, exclusão, retorno `404` e rejeição de dados inválidos.

## Build de produção

```bash
npm run build
npm start
```

## Boas práticas aplicadas

- separação em camadas;
- variáveis sensíveis fora do código;
- validação de payloads;
- limite de tamanho do JSON;
- encerramento seguro da conexão com o banco;
- notificação desacoplada da resposta principal;
- códigos HTTP adequados;
- documentação executável.

## Autor

Desenvolvido por **Vitor Dutra** como desafio de API REST.

## Licença

Distribuído sob a licença MIT.
