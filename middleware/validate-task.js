const validateTask = (req, res, next) => {
  const { title, description, completed } = req.body ?? {};

  const errors = [];
  if (typeof title !== "string" || !title.trim()) {
    errors.push("title must be a non-empty string");
  }
  if (typeof description !== "string" || !description.trim()) {
    errors.push("description must be a non-empty string");
  }
  if (typeof completed !== "boolean") {
    errors.push("completed must be a boolean");
  }
  if (errors.length) {
    return res.status(400).send({ errors });
  }
  next();
};

module.exports = {
  validateTask,
};
