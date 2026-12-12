let { tasks } = require("../task.json");
const { validateBody } = require("../utility/validators");
const {isEmpty} = require("../utility/checks");

const getAllTasks = (req, res, next) => {
  try {
    if (tasks) {
      res.json(tasks);
    } else {
      const err = new Error("Something went wrong!");
      err.statusCode = 500;
      throw err;
    }
  } catch (err) {
    next(err);
  }
}

const getTaskById = (req, res, next) => {
  try {
    if (tasks) {
      const id = req.params.id;
      const matchingTask = tasks.find(task => task.id == id);
      if (!matchingTask) {
        console.log("matching task", matchingTask);
        const invalidIdError = new Error("Invalid Id!");
        invalidIdError.statusCode = 400;
        throw invalidIdError;
      } else {
        return res.json(matchingTask);
      }
    } else {
      const err = new Error("Something went wrong!");
      err.statusCode = 500;
      throw err;
    }
  } catch (err) {
    next(err);
  }
}

const createTask = (req, res, next) => {
  try {
    if (tasks) {
      const { title, description, completed } = req.body;
      if (isEmpty(title) || isEmpty(description) || isEmpty(completed)) {
        const missingFieldsError = new Error("Missing required fields!");
        missingFieldsError.statusCode = 400;
        throw missingFieldsError;
      }
      const nextId = tasks.reduce((acc, curr) => (acc > curr.id ? acc : curr.id), 0) + 1;
      tasks.push({ title, description, completed, id: nextId });
      res.json({success: true, message: "Task created successfull!"});
    } else {
      const err = new Error("Something went wrong!");
      err.statusCode = 500;
      throw err;
    }
  } catch (err) {
    next(err);
  }
}

const updateTask = (req, res, next) => {
  const validator = {
    title: (value) => value && typeof value === 'string',
    description: (value) => value && typeof value === 'string',
    completed: (value) => typeof value === 'boolean',
  }
  try {
    if (tasks) {
      const id = req.params.id;
      const { title, description, completed } = req.body;
      const matchingTask = tasks.find(task => task.id == id);
      if (!matchingTask) {
        const invalidIdError = new Error("Invalid Id!");
        invalidIdError.statusCode = 400;
        throw invalidIdError;
      } else {
        const validationResults = validateBody(req.body, validator);
        if (validationResults.valid) {
          tasks = tasks.map(task => task.id == id ? { id, title, description, completed } : task);
          res.json({success: true, message: "Updated data for id: " + id})
        } else {
          const bodyValidationError = new Error();
          bodyValidationError.message = validationResults.errors;
          throw bodyValidationError;
        }
      }
    } else {
      const err = new Error("Something went wrong!");
      err.statusCode = 500;
      throw err;
    }
  } catch (err) {
    next(err);
  }
}

const deleteTask = (req, res, next) => {
  try {
    if (tasks) {
      const id = req.params.id;
      const matchingTask = tasks.find(task => task.id == id);
      if (!matchingTask) {
        const invalidIdError = new Error("Invalid Id!");
        invalidIdError.statusCode = 400;
        throw invalidIdError;
      } else {
        tasks = tasks.filter(task => task.id != id);
        res.json({ success: true, message: "Data deleted for id: " + id });
      }
    } else {
      const err = new Error("Something went wrong!");
      err.statusCode = 500;
      throw err;
    }
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
}
