// Validates the request body for creating or replacing a task.
// All three fields are required and must have the correct type.
function validateTaskBody(req, res, next) {
    const body = req.body;
    const errors = [];

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return res.status(400).json({ error: 'Request body must be a JSON object' });
    }

    const { title, description, completed } = body;

    if (typeof title !== 'string' || title.trim() === '') {
        errors.push('title is required and must be a non-empty string');
    }
    if (typeof description !== 'string' || description.trim() === '') {
        errors.push('description is required and must be a non-empty string');
    }
    if (typeof completed !== 'boolean') {
        errors.push('completed is required and must be a boolean');
    }

    if (errors.length > 0) {
        return res.status(400).json({ error: 'Validation failed', details: errors });
    }

    req.taskInput = { title: title.trim(), description: description.trim(), completed };
    next();
}

// Ensures :id is a positive integer and exposes it as a number.
function validateIdParam(req, res, next) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ error: 'Task id must be a positive integer' });
    }
    req.taskId = id;
    next();
}

module.exports = { validateTaskBody, validateIdParam };
