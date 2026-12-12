# Task Manager

A small REST API for managing tasks, built with Node.js and Express. Tasks are loaded from `task.json` and kept in memory for the life of the server process.

## Requirements

- Node.js 18 or later
- npm

## Installation

```bash
npm install
```

## Running the Server

```bash
node app.js
```

The API will be available at `http://localhost:3000`.

## API Endpoints

| Method   | Endpoint     | Description                  |
| -------- | ------------ | ---------------------------- |
| `GET`    | `/ping`      | Health check; returns `pong` |
| `GET`    | `/tasks`     | Get all tasks                |
| `GET`    | `/tasks/:id` | Get a task by ID             |
| `POST`   | `/tasks`     | Create a task                |
| `PATCH`  | `/tasks/:id` | Update a task                |
| `DELETE` | `/tasks/:id` | Delete a task                |

### Task Format

```json
{
    "title": "New task",
    "description": "Task details",
    "completed": false
}
```

`title`, `description`, and `completed` are required. `completed` must be a boolean, and `title` and `description` must be strings.

### Examples

```bash
# Get all tasks
curl http://localhost:3000/tasks

# Get one task
curl http://localhost:3000/tasks/1

# Create a task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express","description":"Build a REST API","completed":false}'

# Update a task
curl -X PATCH http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express","description":"Build a REST API","completed":true}'

# Delete a task
curl -X DELETE http://localhost:3000/tasks/1
```

## Testing

```bash
npm test
```

The test suite uses TAP and Supertest.

## Project Structure

```text
app.js                   Express application and server entry point
routes/task_routes.js    Task routes
controllers/             Task request handlers
middlewares/             Request logging and error handling
utility/                 Validation helpers
task.json                Initial task data
test/                    API tests
```

## Notes

- Changes are not persisted: restarting the server reloads the original data from `task.json`.
- Request and error details are logged to the server console.
