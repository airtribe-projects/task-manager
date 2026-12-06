const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let tasks = require('./task.json').tasks.map((task) => ({ ...task }));

function validTask(task) {
  return task &&
    typeof task.title === 'string' && task.title.trim().length > 0 &&
    typeof task.description === 'string' && task.description.trim().length > 0 &&
    typeof task.completed === 'boolean';
}

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

app.get('/tasks', (req, res) => {
  if (req.query.completed !== undefined) {
    if (req.query.completed !== 'true' && req.query.completed !== 'false') {
      return res.status(400).json({ error: 'completed must be true or false' });
    }
    const completed = req.query.completed === 'true';
    return res.status(200).json(tasks.filter((task) => task.completed === completed));
  }

  res.status(200).json(tasks);
});

app.get('/tasks/:id', (req, res) => {
  const id = parseId(req.params.id);
  const task = id === null ? undefined : tasks.find((item) => item.id === id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.status(200).json(task);
});

app.post('/tasks', (req, res) => {
  if (!validTask(req.body)) {
    return res.status(400).json({ error: 'Invalid task data' });
  }

  const nextId = tasks.reduce((highest, task) => Math.max(highest, task.id), 0) + 1;
  const task = {
    id: nextId,
    title: req.body.title.trim(),
    description: req.body.description.trim(),
    completed: req.body.completed,
  };

  tasks.push(task);
  res.status(201).json(task);
});

app.put('/tasks/:id', (req, res) => {
  const id = parseId(req.params.id);
  const index = id === null ? -1 : tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }
  if (!validTask(req.body)) {
    return res.status(400).json({ error: 'Invalid task data' });
  }

  tasks[index] = {
    id,
    title: req.body.title.trim(),
    description: req.body.description.trim(),
    completed: req.body.completed,
  };

  res.status(200).json(tasks[index]);
});

app.delete('/tasks/:id', (req, res) => {
  const id = parseId(req.params.id);
  const index = id === null ? -1 : tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const deletedTask = tasks.splice(index, 1)[0];
  res.status(200).json(deletedTask);
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  next(err);
});

if (require.main === module) {
  app.listen(port, (err) => {
    if (err) {
      return console.log('Something bad happened', err);
    }
    console.log(`Server is listening on ${port}`);
  });
}

module.exports = app;