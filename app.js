
const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let tasks = require('./task.json').tasks.map(task => ({ ...task }));


app.get('/', (req, res) => {
    res.status(200).send('Welcome to Task Manager API');
});

app.get('/tasks', (req, res) => {
    let filteredTasks = [...tasks];

    if (req.query.completed !== undefined) {
        if (
            req.query.completed !== 'true' &&
            req.query.completed !== 'false'
        ) {
            return res.status(400).json({
                error: 'Completed must be true or false'
            });
        }

        const completed = req.query.completed === 'true';

        filteredTasks = filteredTasks.filter(
            task => task.completed === completed
        );
    }

    if (req.query.title !== undefined) {
        if (typeof req.query.title !== 'string') {
            return res.status(400).json({
                error: 'Invalid title'
            });
        }

        filteredTasks = filteredTasks.filter(task =>
            task.title.toLowerCase().includes(
                req.query.title.toLowerCase()
            )
        );
    }

    res.status(200).json(filteredTasks);
});

app.get('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Invalid task ID'
        });
    }

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            error: 'Task not found'
        });
    }

    res.status(200).json(task);
});

app.post('/tasks', (req, res) => {
    const { title, description, completed } = req.body || {};

    // Validate input
    if (
        typeof title !== 'string' ||
        title.trim() === '' ||
        typeof description !== 'string' ||
        typeof completed !== 'boolean'
    ) {
        return res.status(400).json({
            error: 'Please provide valid title, description and completed fields'
        });
    }

    // Generate unique ID
    const newId = tasks.length > 0
        ? Math.max(...tasks.map(task => task.id)) + 1
        : 1;

    const newTask = {
        id: newId,
        title: title.trim(),
        description: description,
        completed: completed
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

app.put('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Invalid task ID'
        });
    }

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            error: 'Task not found'
        });
    }

    const { title, description, completed } = req.body || {};

    // Validate input
    if (
        typeof title !== 'string' ||
        title.trim() === '' ||
        typeof description !== 'string' ||
        typeof completed !== 'boolean'
    ) {
        return res.status(400).json({
            error: 'Please provide valid title, description and completed fields'
        });
    }

    task.title = title.trim();
    task.description = description;
    task.completed = completed;

    res.status(200).json(task);
});

app.delete('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'Invalid task ID'
        });
    }

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            error: 'Task not found'
        });
    }

    tasks.splice(taskIndex, 1);

    res.status(200).json({
        message: 'Task deleted successfully'
    });
});

app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

app.use((err, req, res, next) => {
    console.error(err);

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            error: 'Invalid JSON data'
        });
    }

    res.status(500).json({
        error: 'Internal server error'
    });
});

// Export app for testing
module.exports = app;

if (require.main === module) {
    const port = 3000;

    app.listen(port, () => {
        console.log(`Server is listening on ${port}`);
    });
}
