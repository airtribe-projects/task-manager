const express = require("express");
const router = express.Router();
const taskData = require("../task.json");
const { validateTask } = require("../middleware/validate-task");

const tasks = taskData.tasks;

router.post("/", validateTask, (req, res) => {
  const { title, description, completed } = req.body;

  const maxId = tasks.reduce((maxId, task) => Math.max(maxId, task.id), 0);
  const newTask = {
    id: maxId + 1,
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

const parseTaskId = (id) => {
  const taskId = Number(id);
  return Number.isInteger(taskId) && String(taskId) === id ? taskId : null;
};

const checkTaskExists = (req, res, next) => {
  const taskId = parseTaskId(req.params.id);

  const taskIndex =
    taskId === null ? -1 : tasks.findIndex((task) => task.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).send({ error: "Task not found" });
  }

  req.taskIndex = taskIndex;
  next();
};

router.get("/:id", checkTaskExists, (req, res) => {
  res.send(tasks[req.taskIndex]);
});

router.put("/:id", checkTaskExists, validateTask, (req, res) => {
  const task = tasks[req.taskIndex];
  const { title, description, completed } = req.body;

  task.title = title;
  task.description = description;
  task.completed = completed;
  res.send(task);
});

router.delete("/:id", checkTaskExists, (req, res) => {
  tasks.splice(req.taskIndex, 1);
  res.send({ message: "Task deleted successfully" });
});

module.exports = router;
