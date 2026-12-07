# Task Manager API

A RESTful API for managing tasks, built with Node.js and Express.

Tasks are stored **in memory**. When the server starts, it loads the starter tasks from [task.json](task.json). Any changes made through the API are lost when the server restarts, and `task.json` itself is never modified.

Features:

- Create, read, update and delete tasks
- Input validation with clear JSON error messages
- Filter tasks by completion status
- Sort tasks by creation date
- Task priority (`low`, `medium`, `high`) and lookup by priority

## Task schema

```json
{
  "id": 16,
  "title": "Create a new project",
  "description": "Create a new project using Magic",
  "completed": false,
  "priority": "medium",
  "createdAt": "2026-12-07T12:50:33.728Z"
}
```

| Field | Type | Notes |
|---|---|---|
| `id` | number | Set by the server. It is one higher than the highest existing ID. |
| `title` | string | Required. Can't be empty or only spaces. Leading and trailing spaces are removed. |
| `description` | string | Required. Can't be empty or only spaces. Leading and trailing spaces are removed. |
| `completed` | boolean | Required. Must be `true` or `false`. Strings such as `"true"` are rejected. |
| `priority` | string | Optional. Must be `low`, `medium` or `high`, in lowercase. Defaults to `medium` when a task is created. |
| `createdAt` | string | ISO 8601 timestamp. Set by the server when the task is created and never changed. |

The starter tasks in `task.json` have no priority or creation date. When the server loads them, each one gets `medium` priority and the server's start time as `createdAt`.

## Setup

**Requirements:** Node.js 18 or later, and npm.

```bash
git clone <repository-url>
cd task-manager
npm install
node app.js
```

The server listens on **http://localhost:3000**. If something else is already using port 3000, stop that program first; the server exits with `EADDRINUSE` if the port is taken.

## API endpoints

All request and response bodies are JSON. Requests with a body must send the header `Content-Type: application/json`.

| Method | Path | Description | Success |
|---|---|---|---|
| GET | `/tasks` | List all tasks. Supports filtering and sorting. | 200 |
| GET | `/tasks/:id` | Get one task by ID | 200 |
| GET | `/tasks/priority/:level` | List the tasks with a given priority | 200 |
| POST | `/tasks` | Create a task | 201 |
| PUT | `/tasks/:id` | Update a task | 200 |
| DELETE | `/tasks/:id` | Delete a task | 200 |

### GET /tasks

Returns an array of tasks.

Optional query parameters:

| Parameter | Values | Effect |
|---|---|---|
| `completed` | `true`, `false` | Return only completed or only incomplete tasks |
| `sortBy` | `createdAt` | Sort by creation date. Without `sortBy`, tasks are returned in the order they are stored. |
| `order` | `asc` (default), `desc` | Sort direction. Only allowed together with `sortBy`. |

Tasks with the same `createdAt`, such as the starter tasks, are sorted by `id`.

```bash
curl http://localhost:3000/tasks
curl "http://localhost:3000/tasks?completed=true"
curl "http://localhost:3000/tasks?sortBy=createdAt&order=desc"
curl "http://localhost:3000/tasks?completed=false&sortBy=createdAt"
```

### GET /tasks/:id

Returns a single task.

```bash
curl http://localhost:3000/tasks/1
```

```json
{
  "id": 1,
  "title": "Set up environment",
  "description": "Install Node.js, npm, and git",
  "completed": true,
  "priority": "medium",
  "createdAt": "2026-12-07T12:50:31.902Z"
}
```

### GET /tasks/priority/:level

Returns the tasks whose priority is `level`. `level` can be `low`, `medium` or `high`, and capital letters in the URL are accepted. This endpoint also accepts the `completed`, `sortBy` and `order` query parameters described above.

```bash
curl http://localhost:3000/tasks/priority/high
curl "http://localhost:3000/tasks/priority/low?completed=false"
```

### POST /tasks

Creates a task. `title`, `description` and `completed` are required. `priority` is optional and defaults to `medium`. Returns the new task with status 201.

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Create a new project","description":"Create a new project using Magic","completed":false,"priority":"high"}'
```

### PUT /tasks/:id

Updates a task. The body must include `title`, `description` and `completed`. If `priority` is left out, the task keeps its current priority. `id` and `createdAt` can't be changed. Returns the updated task.

```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Set up environment","description":"Install Node.js, npm, and git","completed":true,"priority":"low"}'
```

### DELETE /tasks/:id

Deletes a task and returns the deleted task.

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

## Errors

Every error response is a JSON object with an `error` message:

```json
{ "error": "completed is required and must be a boolean" }
```

| Status | When |
|---|---|
| 400 Bad Request | A field is missing or invalid; `priority` isn't `low`, `medium` or `high`; the body isn't valid JSON; the ID isn't a positive whole number (for example `abc`, `0` or `1.5`); or a query parameter or priority level in the URL is invalid |
| 404 Not Found | No task has that ID, or the route or method doesn't exist |
| 500 Internal Server Error | An unexpected server error |

For `PUT /tasks/:id`, the ID is checked before the body. Updating a task that doesn't exist returns 404, even if the body is also invalid.

## Testing

### Automated tests

The tests in [test/server.test.js](test/server.test.js) use [tap](https://node-tap.org/) and [supertest](https://github.com/ladjs/supertest). They don't need the server to be running, and they don't use port 3000.

```bash
npm test
```

### Manual testing with curl

Start the server with `node app.js`, then run the curl commands in [API endpoints](#api-endpoints). Some requests that should fail:

```bash
# 400: completed must be a boolean
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" \
  -d '{"title":"A","description":"B","completed":"true"}'

# 400: title can't be empty
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" \
  -d '{"title":"","description":"B","completed":false}'

# 400: invalid priority
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" \
  -d '{"title":"A","description":"B","completed":false,"priority":"urgent"}'

# 404: no such task
curl http://localhost:3000/tasks/999
```

**On Windows PowerShell:** type `curl.exe` instead of `curl`, because in Windows PowerShell 5.1 `curl` runs `Invoke-WebRequest`. Also, PowerShell can break up a JSON body written inline with `-d`. Put the body in a file and send it with `--data-binary`:

```powershell
curl.exe -X POST http://localhost:3000/tasks -H "Content-Type: application/json" --data-binary "@body.json"
```

### Postman

1. Start the server with `node app.js`.
2. Create a request, choose the method, and enter a URL such as `http://localhost:3000/tasks`.
3. For POST and PUT, open **Body**, choose **raw**, set the type to **JSON**, and paste the task JSON.
4. Send the request and check the status code and response body against the tables above.

## Project structure

```
task-manager/
├── app.js               # Express app: routes, validation, error handling
├── task.json            # Starter tasks loaded into memory at startup
├── test/
│   └── server.test.js   # API tests (tap + supertest)
├── package.json
└── README.md
```
