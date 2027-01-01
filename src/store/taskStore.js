const seed = require('../../task.json');

// In-memory storage, seeded from task.json. A deep copy keeps the
// required JSON module untouched so the seed data is never mutated.
let tasks = structuredClone(seed.tasks);
let nextId = tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;

function getAll() {
    return tasks;
}

function getById(id) {
    return tasks.find((task) => task.id === id);
}

function create({ title, description, completed }) {
    const task = { id: nextId++, title, description, completed };
    tasks.push(task);
    return task;
}

function update(id, { title, description, completed }) {
    const task = getById(id);
    if (!task) return undefined;
    Object.assign(task, { title, description, completed });
    return task;
}

function remove(id) {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) return undefined;
    return tasks.splice(index, 1)[0];
}

module.exports = { getAll, getById, create, update, remove };
