
const express = require('express');
const app = express();
const port = 3000;

// Load initial tasks
const taskData = require('./task.json');

// In-memory storage
let tasks = taskData.tasks;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Helper function: Validate task data
const validateTask = (task) => {
    return (
        task &&
        typeof task.title === 'string' &&
        task.title.trim() !== '' &&
        typeof task.description === 'string' &&
        task.description.trim() !== '' &&
        typeof task.completed === 'boolean'
    );
};

// GET /tasks - Retrieve all tasks (with optional filtering)
app.get('/tasks', (req, res) => {
    const { completed } = req.query;

    if (completed !== undefined && completed !== 'true' && completed !== 'false') {
        return res.status(400).json({
            message: 'completed must be true or false'
        });
    }

    let filteredTasks = tasks;

    if (completed !== undefined) {
        filteredTasks = tasks.filter(
            task => task.completed === (completed === 'true')
        );
    }

    res.status(200).json(filteredTasks);
});

// GET /tasks/:id - Retrieve a task by ID
app.get('/tasks/:id', (req, res) => {
    const idParam = req.params.id;

if (!/^\d+$/.test(idParam)) {
    return res.status(400).json({
        message: 'Invalid task ID'
    });
}

const id = Number(idParam);

if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
        message: 'Invalid task ID'
    });
}

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    res.status(200).json(task);
});

// POST /tasks - Create a new task
app.post('/tasks', (req, res) => {
    const { title, description, completed } = req.body;

    if (!validateTask({ title, description, completed })) {
        return res.status(400).json({
            message: 'Invalid task data. Title, description and completed are required.'
        });
    }

    const newTask = {
        id: tasks.length > 0
            ? Math.max(...tasks.map(task => task.id)) + 1
            : 1,
        title: title.trim(),
        description: description.trim(),
        completed
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

// PUT /tasks/:id - Update an existing task
app.put('/tasks/:id', (req, res) => {
    const idParam = req.params.id;

if (!/^\d+$/.test(idParam)) {
    return res.status(400).json({
        message: 'Invalid task ID'
    });
}

const id = Number(idParam);

if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
        message: 'Invalid task ID'
    });
}

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    const { title, description, completed } = req.body;

    if (!validateTask({ title, description, completed })) {
        return res.status(400).json({
            message: 'Invalid task data. Title, description and completed are required.'
        });
    }

    tasks[taskIndex] = {
        id,
        title: title.trim(),
        description: description.trim(),
        completed
    };

    res.status(200).json(tasks[taskIndex]);
});

// DELETE /tasks/:id - Delete an existing task
app.delete('/tasks/:id', (req, res) => {
    const idParam = req.params.id;

if (!/^\d+$/.test(idParam)) {
    return res.status(400).json({
        message: 'Invalid task ID'
    });
}

const id = Number(idParam);

if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
        message: 'Invalid task ID'
    });
}

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    tasks.splice(taskIndex, 1);

    res.status(200).json({
        message: 'Task deleted successfully'
    });
});

// Start server only when executed directly
if (require.main === module) {
    app.listen(port, (err) => {
        if (err) {
            return console.log('Something bad happened', err);
        }

        console.log(`Server is listening on ${port}`);
    });
}

module.exports = app;
