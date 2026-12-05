# Task Manager API

A simple REST API to manage tasks. It is built with Node.js and Express.js.

You can create, read, update and delete tasks. The API also checks the data you send and gives clear error messages.

Note: Tasks are stored in memory (in a JavaScript array). There is no database. When you stop the server, all changes are lost and the original tasks from task.json come back on the next start.

## What You Need

- Node.js version 18 or 20
- npm (it comes with Node.js)

Note: Node.js 24 can make the test command hang with the tap version used in this project. If that happens, switch to Node 20 (for example: nvm use 20).

## How to Set Up

1. Clone this repository.
2. Open the project folder in your terminal.
3. Install the packages:

```bash
npm install
```

## How to Run the Server

```bash
node app.js
```

The server starts at http://localhost:3000

## How to Run the Tests

```bash
npm run test
```

All tests should pass.

## What a Task Looks Like

```json
{
  "id": 1,
  "title": "Set up environment",
  "description": "Install Node.js, npm, and git",
  "completed": true
}
```

- id: a number, created by the server. You cannot choose it.
- title: text. Required. Cannot be empty.
- description: text. Required. Cannot be empty.
- completed: true or false. Optional. Default is false.

## API Endpoints

| Method | Path | What it does | Success code |
|--------|------|--------------|--------------|
| GET | /tasks | Get all tasks. You can filter with ?completed=true or ?completed=false | 200 |
| GET | /tasks/:id | Get one task by its id | 200 |
| POST | /tasks | Create a new task | 201 |
| PUT | /tasks/:id | Update an existing task | 200 |
| DELETE | /tasks/:id | Delete a task | 200 |

## Validation Rules

When you create (POST) or update (PUT) a task, the API checks your data:

- title must be text and cannot be empty or only spaces.
- description must be text and cannot be empty or only spaces.
- completed is optional. If you send it, it must be the real value true or false. The text "true" is not accepted.

## Error Responses

Errors are always sent as JSON, like this:

```json
{ "error": "Task not found" }
```

- 400: the data is invalid (missing or wrong title, description or completed)
- 400: the ?completed= filter is not true or false
- 400: the request body is not valid JSON
- 404: no task exists with the id you asked for (GET, PUT or DELETE)
- 500: something unexpected went wrong on the server

## Examples

Get all tasks:

```bash
curl http://localhost:3000/tasks
```

Get only completed tasks:

```bash
curl "http://localhost:3000/tasks?completed=true"
```

Get one task:

```bash
curl http://localhost:3000/tasks/1
```

Create a task:

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn REST","description":"Build the API","completed":false}'
```

Response (status 201):

```json
{
  "id": 16,
  "title": "Learn REST",
  "description": "Build the API",
  "completed": false
}
```

Update a task:

```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated","description":"Changed","completed":true}'
```

Delete