# Task Manager API

A RESTful API for managing tasks, built with Node.js and Express. Data is stored in memory and seeded from `task.json` on startup, so changes are lost when the server restarts.

## Setup

Requires Node.js 18 or later.

```bash
npm install
npm start        # runs on http://localhost:3000 (override with PORT)
npm test
```

## Project structure

```
app.js                        Express app setup, 404 and error handlers
src/routes/tasks.js           /tasks route handlers
src/middleware/validation.js  Request body and id validation
src/store/taskStore.js        In-memory task storage
task.json                     Seed data
```

## Task shape

| Field         | Type    | Notes                          |
| ------------- | ------- | ------------------------------ |
| `id`          | number  | Assigned by the server         |
| `title`       | string  | Required, non-empty            |
| `description` | string  | Required, non-empty            |
| `completed`   | boolean | Required, must be `true`/`false` |

## Endpoints

| Method | Path         | Description         | Success | Errors   |
| ------ | ------------ | ------------------- | ------- | -------- |
| GET    | `/tasks`     | List all tasks      | 200     |          |
| GET    | `/tasks/:id` | Get one task        | 200     | 400, 404 |
| POST   | `/tasks`     | Create a task       | 201     | 400      |
| PUT    | `/tasks/:id` | Replace a task      | 200     | 400, 404 |
| DELETE | `/tasks/:id` | Delete a task       | 200     | 400, 404 |

Errors return JSON such as `{ "error": "Validation failed", "details": [...] }`. A 400 means the body failed validation, the JSON was malformed, or `:id` was not a positive integer. A 404 means no task has that id.

## Examples

```bash
curl http://localhost:3000/tasks

curl http://localhost:3000/tasks/1

curl -X POST http://localhost:3000/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Write docs","description":"Add a README","completed":false}'

curl -X PUT http://localhost:3000/tasks/1 \
  -H 'Content-Type: application/json' \
  -d '{"title":"Set up environment","description":"Install Node.js","completed":true}'

curl -X DELETE http://localhost:3000/tasks/1
```
