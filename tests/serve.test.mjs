import assert from "node:assert/strict";
import test from "node:test";
import { request } from "node:http";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "../scripts/build.mjs";
import { createStaticServer } from "../scripts/serve.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
build();

function listen(server) {
  return new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
}

function close(server) {
  return new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())));
}

function rawGet(port, path) {
  return new Promise((resolve, reject) => {
    const req = request({ hostname: "127.0.0.1", port, path }, (response) => {
      response.resume();
      response.on("end", () => resolve(response.statusCode));
    });
    req.on("error", reject);
    req.end();
  });
}

test("the local server serves the hub, printables, and a 404 for missing files", async (t) => {
  const server = createStaticServer(join(root, "dist"));
  await listen(server);
  t.after(() => close(server));

  const address = server.address();
  const base = `http://127.0.0.1:${address.port}`;

  const hub = await fetch(`${base}/`);
  assert.equal(hub.status, 200);
  assert.match(hub.headers.get("content-type") || "", /text\/html/);
  const hubHtml = await hub.text();
  assert.match(hubHtml, /Free Music Practice Printables Kit/);
  assert.match(hubHtml, /printables\/practice-log\.html/);

  const printable = await fetch(`${base}/printables/practice-log.html`);
  assert.equal(printable.status, 200);
  assert.match(await printable.text(), /Daily Practice Log/);

  const css = await fetch(`${base}/assets/print.css`);
  assert.equal(css.status, 200);
  assert.match(css.headers.get("content-type") || "", /text\/css/);

  const missing = await fetch(`${base}/not-a-real-page.html`);
  assert.equal(missing.status, 404);
});

test("the local server refuses path traversal", async (t) => {
  const server = createStaticServer(join(root, "dist"));
  await listen(server);
  t.after(() => close(server));

  const address = server.address();
  const status = await rawGet(address.port, "/%2e%2e%2f%2e%2e%2fetc/passwd");
  assert.equal(status, 403);
});
