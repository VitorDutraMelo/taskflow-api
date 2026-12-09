<p align="right">🇬🇧 <b>English</b> · 🇧🇷 <a href="README.pt-BR.md">Português (Brasil)</a></p>

# TaskFlow API

A REST API for managing daily tasks, built with **Node.js, TypeScript, Express, Prisma and SQLite**. Creating or updating a task sends an email notification through the **Mailgun** API.

![TaskFlow API overview](./assets/api-overview.svg)

## Scope

- Full task CRUD
- Title, description, status and due date fields
- Email notifications on create and update, through Mailgun (free sandbox mode)
- Interactive Swagger/OpenAPI documentation
- Local persistence with SQLite
- Input validation
- Consistent HTTP responses and error handling
- Automated tests for the CRUD flow

## Tech stack

- Node.js and TypeScript
- Express
- Prisma ORM with SQLite
- Zod
- Mailgun
- Swagger UI / OpenAPI 3
- Vitest and Supertest

## Architecture

```text
src/
├── config/       # Environment variables
├── controllers/  # HTTP input and output
├── docs/         # OpenAPI configuration
├── lib/          # Prisma client
├── middleware/   # Global error handling
├── routes/       # Routes and Swagger annotations
├── schemas/      # Zod validation
└── services/     # Business rules and Mailgun
```

## Running locally

### Prerequisites

- Node.js 20 or later
- npm 10 or later

### Install

```bash
git clone https://github.com/VitorDutraMelo/taskflow-api.git
cd taskflow-api
npm install
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env`.

Prepare the database and start the server:

```bash
npm run db:setup
npm run dev
```

The API runs at `http://localhost:3000`, and the documentation at `http://localhost:3000/docs`.

## Swagger documentation

Swagger lets you read the contracts and try every route from the browser.

![Swagger documentation preview](./assets/swagger-preview.svg)

## Routes

| Method | Endpoint | Description | Success response |
|---|---|---|---|
| `GET` | `/health` | Health check | `200` |
| `GET` | `/api/tasks` | List tasks | `200` |
| `GET` | `/api/tasks/:id` | Get a task | `200` |
| `POST` | `/api/tasks` | Create and notify | `201` |
| `PATCH` | `/api/tasks/:id` | Update and notify | `200` |
| `DELETE` | `/api/tasks/:id` | Delete a task | `204` |

### Create a task

```http
POST /api/tasks
Content-Type: application/json
```

```json
{
  "title": "Finish the API challenge",
  "description": "Review the README and run the tests",
  "status": "PENDING",
  "dueDate": "2026-08-20T18:00:00.000Z"
}
```

### Update a task

```http
PATCH /api/tasks/:id
Content-Type: application/json
```

```json
{
  "status": "COMPLETED"
}
```

Accepted statuses are `PENDING`, `IN_PROGRESS` and `COMPLETED`. Dates must be ISO 8601.

## Mailgun configuration

1. Create a Mailgun account and open the sandbox domain.
2. Authorise the address that will receive notifications.
3. Copy the API key and the sandbox domain.
4. Fill in `.env`:

```env
MAILGUN_API_KEY=your-api-key
MAILGUN_DOMAIN=sandboxxxxxxxxx.mailgun.org
MAILGUN_FROM="TaskFlow <postmaster@sandboxxxxxxxxx.mailgun.org>"
NOTIFICATION_EMAIL=authorised-address@example.com
```

> Never commit `.env`. It is already listed in `.gitignore`.

Without credentials, the API keeps working and logs that the email was skipped. A temporary email failure never rolls back a task that has already been saved.

## Tests

Prepare the database and run:

```bash
npm run db:setup
npm test
```

The tests cover creating, reading, updating and deleting tasks, the `404` response and the rejection of invalid data.

## Production build

```bash
npm run build
npm start
```

## Practices applied

- Layered separation of concerns
- Secrets kept out of the code
- Payload validation
- JSON body size limit
- Graceful shutdown of the database connection
- Notifications decoupled from the main response
- Appropriate HTTP status codes
- Executable documentation

## Author

**Vitor Dutra Melo** — Backend Developer, London · [LinkedIn](https://www.linkedin.com/in/vitordutramelo)

## Licence

MIT.
