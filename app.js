const express = require('express');
const taskData = require('./task.json');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let tasks = taskData.tasks;
let nextId = 16;

if (require.main === module){
    app.listen(port, (err) => {
        if (err) {
            return console.log('Something bad happened', err);
        }
        console.log(`Server is listening on ${port}`);
    });
}

function validateTask(body) {
    if (typeof body.title !== 'string' || body.title.trim() === '') {
        return 'title is required and must be a non-empty string';
    }
    if (typeof body.description !== 'string' || body.description.trim() === '') {
        return 'description is required and must be a non-empty string';
    }
    if (body.completed !== undefined && typeof body.completed !== 'boolean') {
        return 'completed must be a boolean';
    }
    return null;
}


app.get('/tasks', (req, res) => {
    let result = tasks;

    if (req.query.completed !== undefined) {
        if (req.query.completed !== 'true' && req.query.completed !== 'false') {
            return res.status(400).json({ error: 'completed must be true or false' });
        }
        const wanted = req.query.completed === 'true';
        result = tasks.filter(t => t.completed === wanted);
    }

    res.status(200).json(result);
});

app.get('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }

    res.status(200).json(task);
});
app.post('/tasks', (req, res) => {
    const error = validateTask(req.body);
    if (error) {
        return res.status(400).json({ error });
    }

    const task = {
        id: nextId,
        title: req.body.title.trim(),
        description: req.body.description.trim(),
        completed: req.body.completed ?? false
    };
    nextId++;
    tasks.push(task);
    res.status(201).json(task);
});

app.put('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }

    const error = validateTask(req.body);
    if (error) {
        return res.status(400).json({ error });
    }

    task.title = req.body.title.trim();
    task.description = req.body.description.trim();
    task.completed = req.body.completed ?? task.completed;

    res.status(200).json(task);
});

app.delete('/tasks/:id', (req, res) =>{
    const id = Number(req.params.id);
    const index = tasks.findIndex( t=> t.id === id);

    if(index === -1){
        return res.status(404).json({error: 'Task not found'});
    }
    tasks.splice(index, 1);
    res.status(200).json({message: 'Task Deleted'})
})

app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Invalid JSON in request body' });
    }

    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;