require("dotenv").config();
const taskRoutes = require("./modules/tasks/task.routes");
const errorHandler = require("./common/error.middleware");

const express = require("express");
const app = express();
const port = process.env.PORT || 3003;

// Parses application/json payloads
app.use(express.json());
// Parses application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Welcome to Project 1: Task Manager API");
});

app.use("/tasks", taskRoutes);

// If a route hasn't matched yet, we throw a 404 error
// to be handled by the error handler middleware
app.use((req, res) => {
  throw new Error("NOT_FOUND__This route is not found");
});

// If a route throws an error, this middleware will catch it
// and send a response to the client
app.use(errorHandler);

app.listen(port, (err) => {
  if (err) {
    return console.log("Something bad happened", err);
  }
  console.log(`Server is listening on ${port}`);
});

module.exports = app;
