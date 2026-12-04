const express = require('express');
const router = express.Router();

const { tasks } = require('../task.json');

// GET all tasks
router.get('/', (req, res) => {
    res.status(200).json(tasks);
});

// GET a specific task by ID
router.get('/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        res.status(200).json(task);
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
});

// POST a new task
router.post('/', (req, res) => {
    const newId = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
    const { title, description, completed } = req.body;
    if(!title || typeof title !== 'string' || !description || typeof description !== 'string'
        || typeof completed !== 'boolean') {
        return res.status(400).json('Invalid task data');
    }
    const newTask = { id: newId, title, description, completed };
    tasks.push(newTask);
    res.status(201).json({ message: 'Task created successfully', task: newTask });
});

// PUT to update a task by ID
router.put('/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
        const { title, description, completed } = req.body;
        if(!title || typeof title !== 'string' || !description || typeof description !== 'string'
            || typeof completed !== 'boolean') {
            return res.status(400).json('Invalid task data');
        }
        tasks[taskIndex] = { id: taskId, title, description, completed };
        res.status(200).json({ message: 'Task updated successfully', task: tasks[taskIndex] });
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
});

// DELETE a task by ID
router.delete('/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
        tasks.splice(taskIndex, 1);
        res.status(200).json({ message: 'Task deleted successfully' });
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
});

module.exports = router;
