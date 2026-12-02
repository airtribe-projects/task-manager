const express = require('express');
const app = express();
const port = 3000;
const taskRoutes = require('./routes/taskRoutes');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/tasks', taskRoutes);

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server is listening on http://localhost:${port}`);
    });
}

module.exports = app;