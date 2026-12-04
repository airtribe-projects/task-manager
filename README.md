# Task Manager API

A RESTful Task Manager API built with **Node.js** and **Express.js**. It provides endpoints to create, retrieve, update, and delete tasks.

Task data is initially loaded from `task.json` and kept in memory while the application is running.

## Features

- Retrieve all tasks
- Retrieve a task by ID
- Create a task
- Update a task
- Delete a task
- Validate task request data
- Return appropriate HTTP status codes for successful and unsuccessful requests

## Technology Stack

- **Node.js** – JavaScript runtime
- **Express.js 4** – Web framework
- **TAP 18.6.1** – Test framework
- **Supertest 6.3.4** – HTTP endpoint testing

The project declares Node.js `>= 18.0.0` in `package.json`.

## Project Structure

```text
task-manager/
├── app.js
├── server.js
├── task.json
├── package.json
├── package-lock.json
├── routes/
│   └── taskRoutes.js
└── test/
    └── server.test.js
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

Check your installed versions:

```bash
node -v
npm -v
```

### Install Dependencies

Clone the repository and navigate to the project directory:

```bash
git clone <your-repository-url>
cd task-manager
npm install
```

### Run the Application

Start the development server:

```bash
npm run dev
```

The server listens on port `3000` by default.

To use a different port, set the `PORT` environment variable before starting the application. For example, in Git Bash:

```bash
PORT=4000 npm run dev
```

Base URL:

```text
http://localhost:3000
```

## API Endpoints

All endpoints use the `/tasks` resource.

| HTTP Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | `/tasks` | Retrieve all tasks | `200 OK` |
| GET | `/tasks/:id` | Retrieve a task by ID | `200 OK` |
| POST | `/tasks` | Create a new task | `201 Created` |
| PUT | `/tasks/:id` | Update an existing task | `200 OK` |
| DELETE | `/tasks/:id` | Delete a task | `200 OK` |

### Task Object

A task has the following structure:

```json
{
  "id": 1,
  "title": "Set up environment",
  "description": "Install Node.js, npm, and git",
  "completed": true
}
```

For POST and PUT requests, send `title`, `description`, and `completed` in the JSON request body. The API generates the `id` when a task is created.

### 1. Retrieve All Tasks

```bash
curl -i http://localhost:3000/tasks
```

Returns the task collection as a JSON array.

### 2. Retrieve a Task by ID

```bash
curl -i http://localhost:3000/tasks/1
```

Returns the matching task. If the ID does not exist, the API returns `404 Not Found`.

### 3. Create a Task

```bash
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Express",
    "description": "Build a REST API using Express",
    "completed": false
  }'
```

A successful request returns `201 Created`, a confirmation message, and the created task.

### 4. Update a Task

```bash
curl -i -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Express",
    "description": "Practice Express routes and middleware",
    "completed": true
  }'
```

The request must include all three fields: `title`, `description`, and `completed`.

### 5. Delete a Task

```bash
curl -i -X DELETE http://localhost:3000/tasks/1
```

A successful request returns `200 OK` and a confirmation message.

## Validation and Error Handling

For create and update requests:

- `title` must be provided as a string.
- `description` must be provided as a string.
- `completed` must be a boolean.

Invalid request data returns `400 Bad Request`.

If a task ID cannot be found, the API returns `404 Not Found`, for example:

```json
{
  "message": "Task not found"
}
```

## Running Tests

Run the test suite with:

```bash
npm test
```

The tests use TAP and Supertest to exercise the API endpoints, including valid and invalid POST, GET, PUT, and DELETE requests.

### Local Test-Runner Issue Encountered

During local testing, the development machine had **Node.js v26.13.1** installed, while the project uses **TAP v18.6.1**.

When the tests were launched through the TAP CLI (`tap test/*.js --disable-coverage`), the test file was skipped and the TAP process was terminated with `SIGKILL` after approximately 31 seconds. Running the same test file directly with:

```bash
node test/server.test.js
```

completed successfully, with **19 assertions passing across 10 test cases**.

To make the project's `npm test` command run reliably in this local environment, the test script was changed to execute the test file directly:

```json
"test": "node test/server.test.js"
```

This documents the behaviour observed in the local setup; it does not establish that Node.js 26 is inherently incompatible with TAP. The project itself declares Node.js 18 or later as its engine requirement. Using a supported Node.js LTS release and checking the TAP CLI behaviour in the target environment are recommended when reproducing the setup.

## Data Storage

This project uses an in-memory array populated from `task.json`; it does not currently connect to a database or persist changes to the JSON file.

Tasks created, updated, or deleted through the API remain changed only for the lifetime of the running Node.js process. Restarting the server reloads the original data from `task.json`.
