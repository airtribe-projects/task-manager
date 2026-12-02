
require("dotenv").config();

const express = require("express");
const { tasks } = require("./task.json");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// GET: Home route
app.get("/", (req, res) => {
  res.status(200).send("Hello from server!");
});

// POST: Create a new task
app.post("/tasks", (req, res) => {
  const { title, description, completed } = req.body;

  // Validate request body
  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim() ||
    typeof completed !== "boolean"
  ) {
    return res.status(400).json({
      error: "Title, description and completed are required",
    });
  }

  // Generate numeric ID
  const newId =
    tasks.length > 0
      ? Math.max(...tasks.map((task) => task.id)) + 1
      : 1;

  const newTask = {
    id: newId,
    title: title.trim(),
    description: description.trim(),
    completed,
  };

  tasks.push(newTask);

  return res.status(201).json(newTask);
});

// GET: Fetch all tasks
app.get("/tasks", (req, res) => {
  return res.status(200).json(tasks);
});

// GET: Fetch task by ID
app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  return res.status(200).json(task);
});

// PUT: Update task
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const taskIndex = tasks.findIndex(
    (task) => task.id === id
  );

  if (taskIndex === -1) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  const { title, description, completed } = req.body;

  // Validate update data
  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim() ||
    typeof completed !== "boolean"
  ) {
    return res.status(400).json({
      error: "Invalid task data",
    });
  }

  // Update existing task
  tasks[taskIndex] = {
    id: tasks[taskIndex].id,
    title: title.trim(),
    description: description.trim(),
    completed,
  };

  return res.status(200).json(tasks[taskIndex]);
});

// DELETE: Delete task
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const taskIndex = tasks.findIndex(
    (task) => task.id === id
  );

  if (taskIndex === -1) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  const deletedTask = tasks.splice(taskIndex, 1);

  return res.status(200).json({
    message: "Task deleted successfully",
    task: deletedTask[0],
  });
});

// Export application for Supertest
module.exports = app;
