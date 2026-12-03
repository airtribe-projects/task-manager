const validateQueryParams = (req, res, next) => {
  const { skip, limit } = req.query;

  if (typeof skip !== "undefined" && !/^\d+$/.test(skip)) {
    throw new Error("BAD_REQUEST__Invalid skip format or value");
  }

  if (typeof limit !== "undefined" && !/^\d+$/.test(limit)) {
    throw new Error("BAD_REQUEST__Invalid limit format or value");
  }

  req.validatedQuery = {
    skip: skip ? Number(skip) : 0,
    limit: limit ? Number(limit) : undefined,
  };

  next();
};

const validateReqParams = (req, res, next) => {
  const taskId = req.params.taskId;

  if (!/^\d+$/.test(taskId)) {
    throw new Error("BAD_REQUEST__Invalid TaskId format or value");
  }

  req.params.taskId = Number(taskId);
  next();
};

const validateReqBody = (req, res, next) => {
  const { id, title, description, completed } = req.body ?? {};

  if (
    typeof title === "string" &&
    title.trim().length > 0 &&
    typeof description === "string" &&
    description.trim().length > 0 &&
    typeof completed === "boolean" &&
    typeof id === "undefined"
  ) {
    return next();
  }

  throw new Error("BAD_REQUEST__Invalid Task Schema");
};

module.exports = {
  validateQueryParams,
  validateReqParams,
  validateReqBody,
};
