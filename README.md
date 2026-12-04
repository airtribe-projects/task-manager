# Task Manager API

A RESTful API for managing tasks, built with Node.js and Express. Tasks are kept in memory, seeded from `task.json` at startup, so any changes are lost when the server restarts.

## Setup

Requires Node.js 18 or later.

```bash
npm install
npm start        # http://localhost:3000
npm test         # runs the tap test suites in test/
```

## Task

| Field         | Type    | Notes                                                  |
| ------------- | ------- | ------------------------------------------------------ |
| `id`          | number  | Assigned by the server                                 |
| `title`       | string  | Required, cannot be blank                              |
| `description` | string  | Required, cannot be blank                              |
| `completed`   | boolean | Required, must be `true` or `false` (not `"true"`)     |
| `priority`    | string  | Optional: `low`, `medium` or `high`. Default `medium`  |
| `createdAt`   | string  | ISO 8601 timestamp, set by the server                  |

## Endpoints

| Method | Path                      | Description                     | Success |
| ------ | ------------------------- | ------------------------------- | ------- |
| GET    | `/tasks`                  | List tasks (see query options)  | 200     |
| GET    | `/tasks/:id`              | Get one task                    | 200     |
| GET    | `/tasks/priority/:level`  | List tasks with that priority   | 200     |
| POST   | `/tasks`                  | Create a task                   | 201     |
| PUT    | `/tasks/:id`              | Update a task                   | 200     |
| DELETE | `/tasks/:id`              | Delete a task, returns it       | 200     |

`PUT` takes the same body as `POST`. If `priority` is left out, the task keeps its current priority.

### Query options for `GET /tasks`

| Parameter   | Values            | Effect                          |
| ----------- | ----------------- | ------------------------------- |
| `completed` | `true`, `false`   | Only tasks with that status     |
| `sort`      | `asc`, `desc`     | Order by `createdAt`            |

They can be combined: `/tasks?completed=false&sort=desc`.

## Errors

Every error response is JSON.

| Status | When                                                         | Body                         |
| ------ | ------------------------------------------------------------ | ---------------------------- |
| 400    | Body fails validation (every problem is listed)              | `{ "errors": ["..."] }`      |
| 400    | Malformed JSON, bad query value, or unknown priority level   | `{ "error": "..." }`         |
| 404    | No task with that id, or unknown route                       | `{ "error": "..." }`         |
| 500    | Unexpected server error (details are logged, not returned)   | `{ "error": "..." }`         |

## Examples

```bash
# List incomplete tasks, newest first
curl "http://localhost:3000/tasks?completed=false&sort=desc"

# Get one task
curl http://localhost:3000/tasks/1

# Create a task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Write docs","description":"Document the API","completed":false,"priority":"high"}'

# Update a task
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Set up environment","description":"Install Node.js, npm, and git","completed":true}'

# Delete a task
curl -X DELETE http://localhost:3000/tasks/1

# List high-priority tasks
curl http://localhost:3000/tasks/priority/high
```

A failed create, for example a body with only a title:

```json
{
  "errors": [
    "description is required and must be a non-empty string",
    "completed is required and must be a boolean"
  ]
}
```

## Tests

- `test/server.test.js` is the provided suite: CRUD status codes and validation.
- `test/extensions.test.js` covers malformed JSON, id assignment, filtering, sorting, priority and unknown routes, and checks response values, not only status codes.
