const express = require("express");
const router = express.Router();
const taskData = require("../task.json");

const tasks = taskData.tasks;

router.post("/", (req, res) => {
  const { title, description, completed } = req.body;

  const errors = [];
  if (typeof title !== "string" || !title.trim()) {
    errors.push("title must be a non-empty string");
  }
  if (typeof description !== "string" || !description.trim()) {
    errors.push("description must be a non-empty string");
  }
  if (typeof completed !== "boolean") {
    errors.push("completed must be a boolean");
  }

  if (errors.length) {
    return res.status(400).send({ errors });
  }
  const newTask = {
    id: tasks.length + 1,
    title,
    description,
    completed,
  };
  tasks.push(newTask);
  res.status(201).send(newTask);
});

router.get("/", (req, res) => {
  res.send(tasks);
});

router.get("/:id", (req, res) => {
  const task = tasks.find((task) => task.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).send({ error: "Task not found" });
  }
  res.send(task);
});

router.put("/:id", (req, res) => {
  const task = tasks.find((task) => task.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).send({ error: "Task not found" });
  }
  const { title, description, completed } = req.body;
  const errors = [];
  if (typeof title !== "string" || !title.trim()) {
    errors.push("title must be a non-empty string");
  }
  if (typeof description !== "string" || !description.trim()) {
    errors.push("description must be a non-empty string");
  }
  if (typeof completed !== "boolean") {
    errors.push("completed must be a boolean");
  }
  if (errors.length) {
    return res.status(400).send({ errors });
  }
  task.title = title;
  task.description = description;
  task.completed = completed;
  res.send(task);
});

router.delete("/:id", (req, res) => {
  const taskIndex = tasks.findIndex(
    (task) => task.id === parseInt(req.params.id),
  );
  if (taskIndex < 0) {
    return res.status(404).send({ error: "Task not found" });
  }
  tasks.splice(taskIndex, 1);
  res.send({ message: "Task deleted successfully" });
});

module.exports = router;
