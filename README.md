# Task Manager API

A REST API for managing tasks, built with Node.js and Express. Tasks are kept in memory and loaded from `task.json` at startup, so changes are lost on restart.

## Getting started

Requires Node.js 18+.

```bash
npm install
npm start    # http://localhost:3000 (set PORT to change)
npm test
```

## Task

```json
{ "id": 1, "title": "Set up environment", "description": "Install Node.js, npm, and git", "completed": true }
```

`id` is assigned by the server. `title` and `description` must be non-empty strings, and `completed` must be a boolean. All three are required for POST and PUT.

## Endpoints

| Method | Path         | Description    | Success | Errors   |
| ------ | ------------ | -------------- | ------- | -------- |
| GET    | `/tasks`     | List all tasks | 200     |          |
| GET    | `/tasks/:id` | Get a task     | 200     | 400, 404 |
| POST   | `/tasks`     | Create a task  | 201     | 400      |
| PUT    | `/tasks/:id` | Update a task  | 200     | 400, 404 |
| DELETE | `/tasks/:id` | Delete a task  | 200     | 400, 404 |

- **400**: invalid body, malformed JSON, or an `id` that isn't a positive integer
- **404**: no task with that `id`

Errors are returned as JSON, for example:

```json
{ "error": "Validation failed", "details": ["completed is required and must be a boolean"] }
```

## Examples

```bash
# List tasks
curl http://localhost:3000/tasks

# Create a task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Write docs","description":"Add a README","completed":false}'

# Update a task
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Set up environment","description":"Install Node.js","completed":true}'

# Delete a task
curl -X DELETE http://localhost:3000/tasks/1
```

## Project structure

```
app.js                        App setup, 404 and error handling
src/routes/tasks.js           Route handlers
src/middleware/validation.js  Input validation
src/store/taskStore.js        In-memory storage
task.json                     Seed data
test/server.test.js           API tests
```
