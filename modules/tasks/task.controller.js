const taskService = require("./task.service");

const findTasks = (req, res) => {
  const { skip, limit } = req.validatedQuery;
  const tasks = taskService.findTasks({ skip, limit });
  res.json(tasks);
};

const findTaskById = (req, res) => {
  const task = taskService.findTaskById(req.params.taskId);
  res.json(task);
};

const createTask = (req, res) => {
  const { title, description, completed } = req.body;
  const task = taskService.createTask({ title, description, completed });
  res.status(201).json(task);
};

const updateTaskById = (req, res) => {
  const { taskId } = req.params;
  const { title, description, completed } = req.body;
  const updatedTask = taskService.updateTaskById(taskId, {
    title,
    description,
    completed,
  });
  res.json(updatedTask);
};

const deleteTaskById = (req, res) => {
  const deletedTask = taskService.deleteTaskById(req.params.taskId);
  res.json(deletedTask);
};

module.exports = {
  findTasks,
  findTaskById,
  createTask,
  updateTaskById,
  deleteTaskById,
};
