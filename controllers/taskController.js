const taskService = require('../services/taskService');

function isValidTask(task) {
    return task !== null &&
        typeof task === 'object' &&
        !Array.isArray(task) &&
        typeof task.title === 'string' &&
        task.title.trim().length > 0 &&
        typeof task.description === 'string' &&
        task.description.trim().length > 0 &&
        typeof task.completed === 'boolean';
}

function parseTaskId(value) {
    if (!/^[1-9]\d*$/.test(value)) {
        return null;
    }

    const id = Number(value);
    return Number.isSafeInteger(id) ? id : null;
}

function getTasks(req, res) {
    res.json(taskService.getAll());
}

function getTask(req, res) {
    const id = parseTaskId(req.params.id);
    const task = id === null ? null : taskService.getById(id);

    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
}

function createTask(req, res) {
    if (!isValidTask(req.body)) {
        return res.status(400).json({ error: 'Invalid task data' });
    }

    res.status(201).json(taskService.create(req.body));
}

function updateTask(req, res) {
    if (!isValidTask(req.body)) {
        return res.status(400).json({ error: 'Invalid task data' });
    }

    const id = parseTaskId(req.params.id);
    const task = id === null ? null : taskService.update(id, req.body);

    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
}

function deleteTask(req, res) {
    const id = parseTaskId(req.params.id);
    const task = id === null ? null : taskService.remove(id);

    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
}

module.exports = {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
};
