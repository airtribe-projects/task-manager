const express = require('express');
const tasksRouter = require('./src/routes/tasks');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/tasks', tasksRouter);

// Unknown routes
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

// Central error handler (e.g. malformed JSON bodies)
app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Malformed JSON in request body' });
    }
    console.error(err);
    res.status(err.status || 500).json({ error: 'Internal server error' });
});

// Only bind a port when run directly (`node app.js`), not when imported by tests.
if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server is listening on ${port}`);
    });
}

module.exports = app;
