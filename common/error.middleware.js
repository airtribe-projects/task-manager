// Express calls a four-argument middleware only when an
// error has been passed along, either thrown or sent with
// next(err)
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  const [type, message] = err.message.split("__");

  if (type && message) {
    if (type === "BAD_REQUEST") {
      return res.status(400).json({ type, message });
    }

    if (type === "NOT_FOUND") {
      return res.status(404).json({ type, message });
    }
  }

  res.status(err.status ?? 500).json({
    type: "INTERNAL_SERVER_ERROR",
    message: "An unexpected error occurred.",
  });
};

module.exports = errorHandler;
