# Task Manager API

A RESTful task management API built with Node.js and Express. Tasks are stored in memory and are initialized from `task.json`.

## Requirements

- Node.js 18 or later
- npm

## Setup

```bash
npm install
node app.js
```

The server runs at `http://localhost:3000`.

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/tasks` | Get all tasks |
| `GET` | `/tasks?completed=true` | Get completed tasks |
| `GET` | `/tasks?completed=false` | Get incomplete tasks |
| `GET` | `/tasks/:id` | Get a task by ID |
| `POST` | `/tasks` | Create a task |
| `PUT` | `/tasks/:id` | Update a task |
| `DELETE` | `/tasks/:id` | Delete a task |

## Task Format

```json
{
  "title": "Learn Express",
  "description": "Build and test REST endpoints",
  "completed": false
}
```

Task title and description must be non-empty strings. `completed` must be a boolean.

## Example: Create a Task

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express","description":"Build REST endpoints","completed":false}'
```

## Testing

```bash
npm run test
```

The test suite verifies task creation, retrieval, updates, deletion, validation, and 404 responses.
