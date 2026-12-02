let tasks = require('../task.json').tasks.map((task) => ({ ...task }));

function getAll() {
    return tasks.map((task) => ({ ...task }));
}

function getById(id) {
    const task = tasks.find((item) => item.id === id);
    return task ? { ...task } : null;
}

function create(taskData) {
    const nextId = tasks.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;
    const task = {
        id: nextId,
        title: taskData.title,
        description: taskData.description,
        completed: taskData.completed
    };
    tasks.push(task);
    return { ...task };
}

function update(id, taskData) {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) {
        return null;
    }

    tasks[index] = {
        id,
        title: taskData.title,
        description: taskData.description,
        completed: taskData.completed
    };
    return { ...tasks[index] };
}

function remove(id) {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) {
        return null;
    }

    const [task] = tasks.splice(index, 1);
    return { ...task };
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
