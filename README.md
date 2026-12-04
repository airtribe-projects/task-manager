# Task Manager API

A simple RESTful API for managing tasks, built with Node.js and Express. Tasks are loaded from `task.json` and kept in memory, so changes reset when the server restarts.

## Requirements

- Node.js 18+ (20.19+ recommended for running tests with `tap`)
- npm

## Getting Started

```bash
npm install
npm start
```

The server runs at `http://localhost:3000`.

## Running Tests

```bash
npm test
```

Stop the dev server first, since the tests start the app on the same port (3000).

## Task Model

| Field         | Type    | Notes                     |
| ------------- | ------- | ------------------------- |
| `id`          | number  | Auto-assigned             |
| `title`       | string  | Required, non-empty       |
| `description` | string  | Required, non-empty       |
| `completed`   | boolean | Required, must be boolean |

## Endpoints

| Method | Endpoint     | Description       | Success | Errors   |
| ------ | ------------ | ----------------- | ------- | -------- |
| GET    | `/tasks`     | List all tasks    | 200     | -        |
| GET    | `/tasks/:id` | Get a task by ID  | 200     | 404      |
| POST   | `/tasks`     | Create a task     | 201     | 400      |
| PUT    | `/tasks/:id` | Update a task     | 200     | 400, 404 |
| DELETE | `/tasks/:id` | Delete a task     | 200     | 404      |

### Examples

Create a task:

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Write README", "description": "Document the API", "completed": false}'
```

Update a task:

```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Set up environment", "description": "Install Node.js and npm", "completed": true}'
```

Delete a task:

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

### Error Responses

Validation error (`400`):

```json
{ "errors": ["description must be a non-empty string", "completed must be a boolean"] }
```

Not found (`404`):

```json
{ "error": "Task not found" }
```

## Project Structure

```
├── app.js                     # Express app setup and server start
├── routes/task-routes.js      # Task CRUD routes
├── middleware/validate-task.js # Request body validation
├── task.json                  # Seed task data
└── test/server.test.js        # API tests (tap + supertest)
```
