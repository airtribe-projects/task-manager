# Task Manager REST API

A RESTful Task Manager API built using Node.js and Express.js. This project provides CRUD (Create, Read, Update, Delete) operations for managing tasks, with input validation and appropriate HTTP status codes.

## Features

- Create a new task.
- Retrieve all tasks.
- Retrieve a task by its ID.
- Update an existing task.
- Delete a task.
- Validate incoming request data.
- Handle invalid task IDs and missing tasks.
- Return appropriate HTTP status codes.
- Store task data in memory using a JSON data source.

## Tech Stack

- Node.js – JavaScript runtime.
- Express.js – Backend web framework.
- JavaScript – Application logic.
- Tap – Testing framework.
- Supertest – HTTP endpoint testing.
- Nodemon – Automatic server restart during development.

## Project Structure

task-manager/
│
├── app.js
├── server.js
├── task.json
├── package.json
├── package-lock.json
├── .gitignore
│
└── test/
└── server.test.js

## Getting Started

### 1. Clone the repository

bash
git clone - https://github.com/airtribe-projects/task-manager

### 2. Navigate to the project directory

bash
cd task-manager

### 3. Install dependencies

bash
npm install

### 4. Start the development server

bash
npm run dev

The server will start at:

http://localhost:3000

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint     | Description           | Success Status |
| ------ | ------------ | --------------------- | -------------- |
| POST   | `/tasks`     | Create a new task     | 201 Created    |
| GET    | `/tasks`     | Retrieve all tasks    | 200 OK         |
| GET    | `/tasks/:id` | Retrieve a task by ID | 200 OK         |
| PUT    | `/tasks/:id` | Update a task         | 200 OK         |
| DELETE | `/tasks/:id` | Delete a task         | 200 OK         |

## API Usage

### 1. Create a Task

**POST** `/tasks`

Request body:

json
{
"title": "Learn Node.js",
"description": "Understand Express and REST APIs",
"completed": false
}

A successful request returns `201 Created`.

### 2. Get All Tasks

**GET** `/tasks`

Returns the list of all available tasks.

### 3. Get a Task by ID

**GET** `/tasks/1`

Returns the task matching the provided ID.

If the task does not exist, the API returns `404 Not Found`.

### 4. Update a Task

**PUT** `/tasks/1`

Request body:

json
{
"title": "Learn Express.js",
"description": "Build RESTful APIs using Express",
"completed": true
}

Updates the task with the specified ID.

### 5. Delete a Task

**DELETE** `/tasks/1`

Deletes the task matching the provided ID.

If the task does not exist, the API returns `404 Not Found`.

## Data Validation

The API validates incoming task data before processing requests.

Each task must contain:

- `title`: A non-empty string.
- `description`: A non-empty string.
- `completed`: A boolean value (`true` or `false`).

Invalid or incomplete data returns `400 Bad Request`.

## Error Handling

The API uses standard HTTP status codes:

| Status Code | Meaning                       |
| ----------- | ----------------------------- |
| 200         | Request successful            |
| 201         | Resource created successfully |
| 400         | Invalid request data          |
| 404         | Requested task not found      |

## Running Tests

Run the automated test suite using:

bash
npm run test

The project uses Tap and Supertest to test API endpoints, including:

- Creating tasks with valid data.
- Rejecting invalid task data.
- Retrieving all tasks.
- Retrieving tasks by ID.
- Updating existing tasks.
- Handling invalid IDs.
- Deleting tasks.

### Test Results

The current test suite passes successfully:

Asserts: 19 pass, 0 fail
Suites: 1 pass, 0 fail

## Data Storage

This project currently uses in-memory task data loaded from `task.json`.

**Note:** Changes made while the server is running are not permanently persisted. Restarting the server reloads the original JSON data.

## Future Improvements

- Integrate MongoDB or PostgreSQL for persistent storage.
- Add pagination and advanced filtering.
- Implement user authentication and authorization.
- Add centralized error-handling middleware.
- Add API documentation using Swagger.

## Author

**Ritik Jain**

- GitHub: https://github.com/mrritikjain
- Portfolio: https://portfolioritikjain.netlify.app

Built as part of the Airtribe Backend Engineering Launchpad project.
