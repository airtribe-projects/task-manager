const express = require('express');
const store = require('../store/taskStore');
const { validateTaskBody, validateIdParam } = require('../middleware/validation');

const router = express.Router();

// GET /tasks - list all tasks
router.get('/', (req, res) => {
    res.status(200).json(store.getAll());
});

// GET /tasks/:id - fetch a single task
router.get('/:id', validateIdParam, (req, res) => {
    const task = store.getById(req.taskId);
    if (!task) {
        return res.status(404).json({ error: `Task with id ${req.taskId} not found` });
    }
    res.status(200).json(task);
});

// POST /tasks - create a task
router.post('/', validateTaskBody, (req, res) => {
    const task = store.create(req.taskInput);
    res.status(201).json(task);
});

// PUT /tasks/:id - replace a task
router.put('/:id', validateIdParam, validateTaskBody, (req, res) => {
    const task = store.update(req.taskId, req.taskInput);
    if (!task) {
        return res.status(404).json({ error: `Task with id ${req.taskId} not found` });
    }
    res.status(200).json(task);
});

// DELETE /tasks/:id - delete a task
router.delete('/:id', validateIdParam, (req, res) => {
    const task = store.remove(req.taskId);
    if (!task) {
        return res.status(404).json({ error: `Task with id ${req.taskId} not found` });
    }
    res.status(200).json({ message: 'Task deleted', task });
});

module.exports = router;
