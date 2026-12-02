# Task Manager API

A small Express API for creating and managing tasks. It includes a starter task list and supports the usual create, read, update, and delete operations.

## Requirements

- Node.js 18 or newer
- npm

## Getting started

Install the dependencies and start the development server:

```bash
npm install
npm run dev
```

The server listens at [http://localhost:3000](http://localhost:3000). Nodemon restarts it when you change a file.

If PowerShell blocks the `npm` command because of its execution policy, use the Windows command shim instead:

```powershell
npm.cmd run dev
```

## Endpoints

All endpoints use the base URL `http://localhost:3000`.

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/tasks` | Return all tasks |
| `GET` | `/tasks/:id` | Return one task |
| `POST` | `/tasks` | Create a task |
| `PUT` | `/tasks/:id` | Replace a task's fields |
| `DELETE` | `/tasks/:id` | Delete a task |

For `POST` and `PUT`, send a JSON body with all three fields:

```json
{
  "title": "Plan the week",
  "description": "Write down the main priorities",
  "completed": false
}
```

Task IDs must be positive integers. Successful requests return `200`, except task creation, which returns `201`. Invalid task data returns `400`; a task that doesn't exist returns `404`.

## Data

The initial task list is loaded from `task.json` when the server starts. Changes made through the API are kept in memory, so they reset to the starter list after a restart.

## Tests

Run the API tests with:

```bash
npm run test
```

On PowerShell, if the `npm` command is blocked by the execution policy, use:

```powershell
npm.cmd run test
```

## Project layout

```text
app.js
routes/
  taskRoutes.js
controllers/
  taskController.js
services/
  taskService.js
task.json
test/
  server.test.js
```

Routes map URLs to controller functions, controllers validate requests and form responses, and the service handles task data.
