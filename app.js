const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PRIORITIES = ['low', 'medium', 'high'];

// In-memory store seeded from task.json. Changes are lost when the server restarts.
const startedAt = new Date().toISOString();
const tasks = require('./task.json').tasks.map((task) => ({
    ...task,
    priority: task.priority ?? 'medium',
    createdAt: task.createdAt ?? startedAt,
}));
let nextId = Math.max(0, ...tasks.map((t) => t.id)) + 1;

// Returns a list of problems with a task body; empty list means valid.
function validateTask(body) {
    const errors = [];
    if (typeof body.title !== 'string' || !body.title.trim()) {
        errors.push('title is required and must be a non-empty string');
    }
    if (typeof body.description !== 'string' || !body.description.trim()) {
        errors.push('description is required and must be a non-empty string');
    }
    if (typeof body.completed !== 'boolean') {
        errors.push('completed is required and must be a boolean');
    }
    if (body.priority !== undefined && !PRIORITIES.includes(body.priority)) {
        errors.push(`priority must be one of: ${PRIORITIES.join(', ')}`);
    }
    return errors;
}

// Loads :id into req.task, or answers 404. Shared by every /tasks/:id route.
function findTask(req, res, next) {
    const task = tasks.find((t) => t.id === Number(req.params.id));
    if (!task) {
        return res.status(404).json({ error: `Task ${req.params.id} not found` });
    }
    req.task = task;
    next();
}

// Optional query: ?completed=true|false filters, ?sort=asc|desc orders by creation date.
app.get('/tasks', (req, res) => {
    const { completed, sort } = req.query;
    let result = tasks;

    if (completed !== undefined) {
        if (completed !== 'true' && completed !== 'false') {
            return res.status(400).json({ error: 'completed must be true or false' });
        }
        result = result.filter((t) => t.completed === (completed === 'true'));
    }

    if (sort !== undefined) {
        if (sort !== 'asc' && sort !== 'desc') {
            return res.status(400).json({ error: 'sort must be asc or desc' });
        }
        const direction = sort === 'asc' ? 1 : -1;
        // Same-millisecond timestamps (e.g. the seed data) fall back to id order.
        result = [...result].sort(
            (a, b) => direction * (a.createdAt.localeCompare(b.createdAt) || a.id - b.id)
        );
    }

    res.json(result);
});

app.get('/tasks/priority/:level', (req, res) => {
    const { level } = req.params;
    if (!PRIORITIES.includes(level)) {
        return res.status(400).json({ error: `level must be one of: ${PRIORITIES.join(', ')}` });
    }
    res.json(tasks.filter((t) => t.priority === level));
});

app.get('/tasks/:id', findTask, (req, res) => {
    res.json(req.task);
});

app.post('/tasks', (req, res) => {
    const errors = validateTask(req.body);
    if (errors.length) {
        return res.status(400).json({ errors });
    }
    const { title, description, completed, priority = 'medium' } = req.body;
    const task = {
        id: nextId++,
        title,
        description,
        completed,
        priority,
        createdAt: new Date().toISOString(),
    };
    tasks.push(task);
    res.status(201).json(task);
});

app.put('/tasks/:id', findTask, (req, res) => {
    const errors = validateTask(req.body);
    if (errors.length) {
        return res.status(400).json({ errors });
    }
    // priority is optional on update; leaving it out keeps the current value.
    const { title, description, completed, priority = req.task.priority } = req.body;
    Object.assign(req.task, { title, description, completed, priority });
    res.json(req.task);
});

app.delete('/tasks/:id', findTask, (req, res) => {
    tasks.splice(tasks.indexOf(req.task), 1);
    res.json(req.task);
});

app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
});

// Malformed JSON arrives here with status 400 from express.json(); anything else is a 500.
app.use((err, req, res, next) => {
    const status = err.status || 500;
    if (status >= 500) {
        console.error(err);
    }
    res.status(status).json({ error: status < 500 ? err.message : 'Internal server error' });
});

// Listen only when run directly, so tests can import the app without holding port 3000.
if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server is listening on ${port}`);
    });
}

module.exports = app;
