const express = require('express');
const app = express();
const port = 3000;
const taskRouter = require("./routes/task_routes");
const { logger } = require("./middlewares/audit");
const { baseErrorHandling } = require('./middlewares/error_handling');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(logger);
app.use('/tasks', taskRouter);
app.use(baseErrorHandling)

app.listen(port, (err) => {
    if (err) {
        return console.log('Something bad happened', err);
    }
    console.log(`Server is listening on ${port}`);
});

app.get('/ping', (req, res) => {
  res.send('pong!');
})



module.exports = app;
