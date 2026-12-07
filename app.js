const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PRIORITIES = ['low', 'medium', 'high'];
const DEFAULT_PRIORITY = 'medium';

// In-memory store, seeded from task.json (a copy, so the file itself is never modified).
// Seed tasks have no priority or creation date, so they get the default priority and
// the server start time; ties on createdAt are broken by id when sorting.
const startedAt = new Date().toISOString();
let tasks = require('./task.json').tasks.map((task) => ({
    priority: DEFAULT_PRIORITY,
    createdAt: startedAt,
    ...task,
}));
let nextId = tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;

// Returns an error message if the body is not a valid task, otherwise null.
// priority is optional; when present it must be one of PRIORITIES.
function validateTask(body) {
    if (!body || typeof body !== 'object') {
        return 'Request body must be a JSON object';
    }
    const { title, description, completed } = body;
    if (typeof title !== 'string' || title.trim() === '') {
        return 'title is required and must be a non-empty string';
    }
    if (typeof description !== 'string' || description.trim() === '') {
        return 'description is required and must be a non-empty string';
    }
    if (typeof completed !== 'boolean') {
        return 'completed is required and must be a boolean';
    }
    if (body.priority !== undefined && !PRIORITIES.includes(body.priority)) {
        return `priority must be one of: ${PRIORITIES.join(', ')}`;
    }
    return null;
}

// Applies ?completed=true|false and ?sortBy=createdAt&order=asc|desc to a list of tasks.
// Returns { result } or { error }.
function applyQuery(list, query) {
    let result = list;

    if (query.completed !== undefined) {
        if (query.completed !== 'true' && query.completed !== 'false') {
            return { error: 'completed must be "true" or "false"' };
        }
        const completed = query.completed === 'true';
        result = result.filter((task) => task.completed === completed);
    }

    if (query.sortBy !== undefined) {
        if (query.sortBy !== 'createdAt') {
            return { error: 'sortBy must be "createdAt"' };
        }
        const order = query.order === undefined ? 'asc' : query.order;
        if (order !== 'asc' && order !== 'desc') {
            return { error: 'order must be "asc" or "desc"' };
        }
        const direction = order === 'asc' ? 1 : -1;
        result = [...result].sort((a, b) =>
            direction * (Date.parse(a.createdAt) - Date.parse(b.createdAt) || a.id - b.id));
    } else if (query.order !== undefined) {
        return { error: 'order requires sortBy' };
    }

    return { result };
}

// Parses :id; returns a positive integer or null
function parseId(param) {
    const id = Number(param);
    return Number.isInteger(id) && id > 0 ? id : null;
}

function findIndex(id) {
    return tasks.findIndex((task) => task.id === id);
}

// GET /tasks - retrieve all tasks
// Optional query: ?completed=true|false, ?sortBy=createdAt&order=asc|desc
app.get('/tasks', (req, res) => {
    const { result, error } = applyQuery(tasks, req.query);
    if (error) {
        return res.status(400).json({ error });
    }
    res.status(200).json(result);
});

// GET /tasks/priority/:level - retrieve tasks with the given priority
// Supports the same query options as GET /tasks.
app.get('/tasks/priority/:level', (req, res) => {
    const level = req.params.level.toLowerCase();
    if (!PRIORITIES.includes(level)) {
        return res.status(400).json({ error: `priority must be one of: ${PRIORITIES.join(', ')}` });
    }
    const { result, error } = applyQuery(tasks.filter((task) => task.priority === level), req.query);
    if (error) {
        return res.status(400).json({ error });
    }
    res.status(200).json(result);
});

// GET /tasks/:id - retrieve a task by id
app.get('/tasks/:id', (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) {
        return res.status(400).json({ error: 'id must be a positive integer' });
    }
    const task = tasks.find((t) => t.id === id);
    if (!task) {
        return res.status(404).json({ error: `Task ${id} not found` });
    }
    res.status(200).json(task);
});

// POST /tasks - create a task
app.post('/tasks', (req, res) => {
    const error = validateTask(req.body);
    if (error) {
        return res.status(400).json({ error });
    }
    const { title, description, completed, priority = DEFAULT_PRIORITY } = req.body;
    const task = {
        id: nextId++,
        title: title.trim(),
        description: description.trim(),
        completed,
        priority,
        createdAt: new Date().toISOString(),
    };
    tasks.push(task);
    res.status(201).json(task);
});

// PUT /tasks/:id - replace an existing task
app.put('/tasks/:id', (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) {
        return res.status(400).json({ error: 'id must be a positive integer' });
    }
    const index = findIndex(id);
    if (index === -1) {
        return res.status(404).json({ error: `Task ${id} not found` });
    }
    const error = validateTask(req.body);
    if (error) {
        return res.status(400).json({ error });
    }
    // priority is optional on update: omitted means keep the current value.
    // id and createdAt are never changed by an update.
    const { title, description, completed, priority = tasks[index].priority } = req.body;
    tasks[index] = {
        id,
        title: title.trim(),
        description: description.trim(),
        completed,
        priority,
        createdAt: tasks[index].createdAt,
    };
    res.status(200).json(tasks[index]);
});

// DELETE /tasks/:id - delete a task
app.delete('/tasks/:id', (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) {
        return res.status(400).json({ error: 'id must be a positive integer' });
    }
    const index = findIndex(id);
    if (index === -1) {
        return res.status(404).json({ error: `Task ${id} not found` });
    }
    const [deleted] = tasks.splice(index, 1);
    res.status(200).json(deleted);
});

// Unknown routes -> JSON 404 instead of Express's default HTML page
app.use((req, res) => {
    res.status(404).json({ error: `Cannot ${req.method} ${req.path}` });
});

// Malformed JSON bodies -> 400 instead of Express's default HTML error page
app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Malformed JSON in request body' });
    }
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
});

// Only bind the port when run directly (`node app.js`); tests import the app
// and supertest binds its own ephemeral port.
if (require.main === module) {
    app.listen(port, (err) => {
        if (err) {
            return console.log('Something bad happened', err);
        }
        console.log(`Server is listening on ${port}`);
    });
}

module.exports = app;
