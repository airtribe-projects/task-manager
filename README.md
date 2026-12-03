# Task Manager API

This is a REST API for tasks. It uses Node.js and Express 5. The API keeps the data in memory.

## Requirements

- Node.js 22.
- npm.

**Note:** The tests do not work on Node.js 24 or higher. On these versions, `npm run test` stops with a timeout.

## Setup

1. Install the dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env`.
3. Start the server:
   ```bash
   npm run dev
   ```

The server uses the port in `.env`. If `PORT` is not set, the server uses port 3003.

## Tests

```bash
npm run test
```

## Endpoints

| Method | Path         | Result           | Status |
| ------ | ------------ | ---------------- | ------ |
| GET    | `/tasks`     | Gives all tasks. | 200    |
| GET    | `/tasks/:id` | Gives one task.  | 200    |
| POST   | `/tasks`     | Adds a task.     | 201    |
| PUT    | `/tasks/:id` | Replaces a task. | 200    |
| DELETE | `/tasks/:id` | Removes a task.  | 200    |

`GET /tasks` accepts two query parameters:

- `skip`: The number of tasks to skip. The default is 0.
- `limit`: The maximum number of tasks to give. If `limit` is 0 or not set, the API gives all tasks.

Example:

```bash
curl -X POST http://localhost:6262/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Write README", "description": "Document the API", "completed": false}'
```

## Validation

- Send the body as JSON.
- The body must have `title` (string), `description` (string), and `completed` (boolean).
- `title` and `description` must not be empty or contain only spaces.
- Do not send `id` in the body. The server sets the `id`. The server does not use an `id` again after you remove a task.
- The `:id`, `skip`, and `limit` values must be digits only.

## Errors

All errors have this format:

```json
{ "type": "NOT_FOUND", "message": "Task not found" }
```

| Status | Cause                                       |
| ------ | ------------------------------------------- |
| 400    | The id, query, or body is not valid.        |
| 404    | The task does not exist. The route is unknown. |
| 500    | An unexpected error occurred on the server. |
