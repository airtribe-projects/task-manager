const tap = require("tap");
const supertest = require("supertest");
const app = require("../app");
const server = supertest(app);

tap.test("POST /tasks with malformed JSON", async (t) => {
  const response = await server
    .post("/tasks")
    .set("Content-Type", "application/json")
    .send('{"title": "Broken"');
  t.equal(response.status, 400);
  t.type(response.body.error, "string");
});

tap.test("POST /tasks reports every invalid field", async (t) => {
  const response = await server.post("/tasks").send({ title: "  ", completed: "no" });
  t.equal(response.status, 400);
  t.equal(response.body.errors.length, 3);
});

tap.test("POST /tasks assigns the next id", async (t) => {
  const response = await server
    .post("/tasks")
    .send({ title: "Write README", description: "Document the API", completed: false });
  t.equal(response.status, 201);
  t.equal(response.body.id, 16);
  const fetched = await server.get("/tasks/16");
  t.equal(fetched.body.title, "Write README");
});

tap.test("DELETE /tasks/:id removes the task", async (t) => {
  const response = await server.delete("/tasks/2");
  t.equal(response.status, 200);
  t.equal(response.body.id, 2);
  const fetched = await server.get("/tasks/2");
  t.equal(fetched.status, 404);
});

tap.test("GET /tasks?completed filters by status", async (t) => {
  const done = await server.get("/tasks?completed=true");
  t.equal(done.status, 200);
  t.ok(done.body.length > 0);
  t.ok(done.body.every((task) => task.completed === true));

  const open = await server.get("/tasks?completed=false");
  t.ok(open.body.every((task) => task.completed === false));

  const bad = await server.get("/tasks?completed=yes");
  t.equal(bad.status, 400);
});

tap.test("GET /tasks?sort orders by creation date", async (t) => {
  const asc = await server.get("/tasks?sort=asc");
  const desc = await server.get("/tasks?sort=desc");
  const ids = (res) => res.body.map((task) => task.id);
  t.same(ids(desc), ids(asc).reverse());
  t.equal(ids(desc)[0], 16, "newest task first");

  const bad = await server.get("/tasks?sort=sideways");
  t.equal(bad.status, 400);
});

tap.test("Tasks have a priority", async (t) => {
  const created = await server
    .post("/tasks")
    .send({ title: "Fix bug", description: "Urgent", completed: false, priority: "high" });
  t.equal(created.status, 201);
  t.equal(created.body.priority, "high");

  const defaulted = await server.get("/tasks/3");
  t.equal(defaulted.body.priority, "medium");

  const bad = await server
    .post("/tasks")
    .send({ title: "X", description: "Y", completed: false, priority: "urgent" });
  t.equal(bad.status, 400);
});

tap.test("PUT /tasks/:id keeps priority unless given", async (t) => {
  const kept = await server
    .put("/tasks/17")
    .send({ title: "Fix bug", description: "Done", completed: true });
  t.equal(kept.body.priority, "high");

  const changed = await server
    .put("/tasks/17")
    .send({ title: "Fix bug", description: "Done", completed: true, priority: "low" });
  t.equal(changed.body.priority, "low");
});

tap.test("GET /tasks/priority/:level", async (t) => {
  const low = await server.get("/tasks/priority/low");
  t.equal(low.status, 200);
  t.same(low.body.map((task) => task.id), [17]);

  const bad = await server.get("/tasks/priority/urgent");
  t.equal(bad.status, 400);
});

tap.test("Unknown route", async (t) => {
  const response = await server.get("/nope");
  t.equal(response.status, 404);
});
