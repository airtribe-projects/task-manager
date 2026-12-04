# Task Manager API

This project is a simple Task Manager API built using Node.js and Express.js. It helps manage tasks through different API endpoints.

## What can you do with it?

- Add a new task
- View all tasks
- View a particular task using its ID
- Update an existing task
- Delete a task
- Search tasks by title
- Filter tasks based on their completion status

## Technologies Used

- Node.js
- Express.js
- JavaScript

## Getting Started

Follow these steps to run the project on your local machine.

**1. Clone the repository**

```bash
git clone <repository-url>
```

**2. Open the project folder**

```bash
cd task-manager
```

**3. Install the required packages**

```bash
npm install
```

**4. Start the server**

```bash
npm start
```

Once the server starts, you can access it at `http://localhost:3000`.

## Available API Endpoints

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/tasks` | Returns all tasks |
| GET | `/tasks/:id` | Returns a task by ID |
| POST | `/tasks` | Adds a new task |
| PUT | `/tasks/:id` | Updates a task |
| DELETE | `/tasks/:id` | Deletes a task |

## Running Tests

To check whether the API is working correctly, run:

```bash
npm test
```

## Data Storage

The initial tasks are loaded from `task.json`. Any changes made while the server is running are stored in memory, so they reset when the server restarts.