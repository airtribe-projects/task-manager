# Task Manager API

A RESTful Task Manager API built using Node.js and Express.js. This application supports CRUD operations, input validation, error handling, and task filtering using in-memory data storage.

## Tech Stack

- Node.js
- Express.js
- JavaScript
- Tap (Automated Testing)
- Supertest (API Testing)

## Features

- Create a new task
- Retrieve all tasks
- Retrieve a task by ID
- Update an existing task
- Delete a task
- Filter tasks by completion status
- Validate task input
- Handle invalid IDs and missing tasks
- Appropriate HTTP status codes

## Running the Application

```bash
node app.js
```

The server starts at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tasks` | Create a task |
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/:id` | Retrieve a task by ID |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

### Task Filtering

Filter tasks by completion status:

- `GET /tasks?completed=true`
- `GET /tasks?completed=false`

## Task Request Body

```json
{
  "title": "Learn Node.js",
  "description": "Understand Express APIs",
  "completed": false
}
```

## HTTP Status Codes

| Status | Description |
|---|---|
| 200 | Request successful |
| 201 | Task created successfully |
| 400 | Invalid request data |
| 404 | Task not found |

## Running Tests

Execute the automated test suite:

```bash
npm run test
```

The project uses Tap and Supertest for automated API testing.

## Data Storage

Tasks are initially loaded from `task.json` into an in-memory JavaScript array.

Changes are temporary and reset when the application restarts. No external database is used.

## Author

Shaikh Abdul Kader