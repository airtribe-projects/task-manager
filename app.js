require("dotenv").config();
const taskRoutes = require("./modules/tasks/task.routes");
const errorHandler = require("./common/error.middleware");

const express = require("express");
const app = express();
const port = process.env.PORT;

// Parses application/json payloads
app.use(express.json());
// Parses application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Welcome to Project 1: Task Manager API");
});

app.use("/tasks", taskRoutes);

app.use((req, res) => {
  throw new Error("BAD_REQUEST__This route is not allowed");
});

app.use(errorHandler);

app.listen(port, (err) => {
  if (err) {
    return console.log("Something bad happened", err);
  }
  console.log(`Server is listening on ${port}`);
});

module.exports = app;
