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

tap.test("Unknown route", async (t) => {
  const response = await server.get("/nope");
  t.equal(response.status, 404);
});
