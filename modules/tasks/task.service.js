const { tasks } = require("../../data/tasks.json");

let tasksCounter = Math.max(...tasks.map((task) => task.id), 0);

const findTasks = ({ skip, limit }) => {
  return tasks.slice(skip, limit ? skip + limit : undefined);
};

const findTaskById = (taskId) => {
  const ix = tasks.findIndex((task) => task.id === taskId);

  if (ix === -1) {
    throw new Error("NOT_FOUND__Task not found");
  }

  return tasks[ix];
};

const createTask = ({ title, description, completed }) => {
  const id = tasksCounter + 1;
  const newTask = { id, title, description, completed };
  tasks.push(newTask);
  tasksCounter++;
  return newTask;
};

const updateTaskById = (taskId, { title, description, completed }) => {
  const ix = tasks.findIndex((task) => task.id === taskId);
  if (ix === -1) {
    throw new Error("NOT_FOUND__Task not found");
  }

  const taskToUpdate = {
    id: taskId,
    title,
    description,
    completed,
  };

  tasks[ix] = taskToUpdate;

  return taskToUpdate;
};

const deleteTaskById = (taskId) => {
  const ix = tasks.findIndex((task) => task.id === taskId);

  if (ix === -1) {
    throw new Error("NOT_FOUND__Task not found");
  }

  const taskToDelete = tasks[ix];

  tasks.splice(ix, 1);

  return taskToDelete;
};

module.exports = {
  findTasks,
  findTaskById,
  createTask,
  updateTaskById,
  deleteTaskById,
};
