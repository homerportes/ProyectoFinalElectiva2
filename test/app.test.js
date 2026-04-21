const assert = require("node:assert/strict");
const test = require("node:test");
const { createServer } = require("../src/app");

function request(server, path) {
  return new Promise((resolve, reject) => {
    const address = server.address();
    const req = httpGet(`http://127.0.0.1:${address.port}${path}`, resolve);
    req.on("error", reject);
  });
}

function httpGet(url, resolve) {
  return require("node:http").get(url, (res) => {
    let body = "";
    res.setEncoding("utf8");
    res.on("data", (chunk) => {
      body += chunk;
    });
    res.on("end", () => {
      resolve({ statusCode: res.statusCode, body });
    });
  });
}

test("GET / responde con la landing page", async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));

  try {
    const response = await request(server, "/");

    assert.equal(response.statusCode, 200);
    assert.match(response.body, /ProyectoFinalElectiva2/);
    assert.match(response.body, /Hola Mundo desplegado con pipeline real/);
    assert.match(response.body, /GitHub Actions/);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("GET /health responde ok", async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));

  try {
    const response = await request(server, "/health");

    assert.equal(response.statusCode, 200);
    assert.deepEqual(JSON.parse(response.body), { status: "ok" });
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
