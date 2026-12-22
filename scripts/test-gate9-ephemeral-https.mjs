import assert from "node:assert/strict";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { copyFile, mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const harnessDir = dirname(fileURLToPath(import.meta.url));
const sourceDir = resolve(process.env.DAD_BOD_SOURCE_DIR || "");
assert.ok(process.env.DAD_BOD_SOURCE_DIR, "DAD_BOD_SOURCE_DIR must point at the fixed private PR checkout.");
const root = await mkdtemp(join(tmpdir(), "gate9-ephemeral-test-"));
const workDir = join(root, "app");
const distDir = join(workDir, "dist");
const scriptsDir = join(workDir, "scripts");
const anonKey = "gate9-test-anon-key-0123456789abcdef";
const serviceKey = "gate9-test-service-role-key-0123456789abcdef";
const seenUsers = [];
let child;
let apiServer;

try {
  await mkdir(distDir, { recursive: true });
  await mkdir(scriptsDir, { recursive: true });
  await copyFile(join(sourceDir, "scripts/supabase-local-proxy.mjs"), join(scriptsDir, "supabase-local-proxy.mjs"));
  await writeFile(join(distDir, "index.html"),
    "const SUPABASE_URL='https://placeholder.invalid';\nconst SUPABASE_PUBLISHABLE_KEY='placeholder';\n", "utf8");
  await writeFile(join(root, "outside-private.txt"), "must not be served", "utf8");
  await symlink(join(root, "outside-private.txt"), join(distDir, "outside-link"));

  apiServer = createServer(async (req, res) => {
    if (req.method === "POST" && req.url === "/auth/v1/admin/users") {
      let body = "";
      for await (const chunk of req) body += chunk;
      const user = JSON.parse(body);
      assert.equal(req.headers.authorization, "Bearer " + serviceKey);
      assert.equal(req.headers.apikey, serviceKey);
      assert.equal(user.email_confirm, true);
      seenUsers.push(user.email);
      res.writeHead(201, { "content-type": "application/json" }).end("{}");
      return;
    }
    if (req.method === "GET" && req.url === "/auth/v1/health") {
      res.writeHead(200, { "content-type": "text/plain" }).end("ok");
      return;
    }
    res.writeHead(404).end();
  });
  await new Promise((resolveListen, reject) => {
    apiServer.once("error", reject);
    apiServer.listen(0, "127.0.0.1", resolveListen);
  });
  const address = apiServer.address();
  const apiUrl = "http://127.0.0.1:" + address.port;

  child = spawn(process.execPath, [join(harnessDir, "gate9-ephemeral-https.mjs")], {
    cwd: harnessDir,
    env: {
      ...process.env,
      WORK_DIR: workDir,
      SUPABASE_LOCAL_URL: apiUrl,
      SUPABASE_LOCAL_ANON_KEY: anonKey,
      SUPABASE_LOCAL_SERVICE_ROLE_KEY: serviceKey,
    },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let childOutput = "";
  child.stdout.on("data", chunk => { childOutput += chunk; });
  child.stderr.on("data", chunk => { childOutput += chunk; });

  let ready = false;
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (child.exitCode !== null || child.signalCode !== null) throw new Error("Gate 9 server exited before readiness: " + childOutput);
    try {
      const response = await fetch("http://127.0.0.1:4173/");
      if (response.ok) { ready = true; break; }
    } catch { /* server is still starting */ }
    await new Promise(resolveWait => setTimeout(resolveWait, 100));
  }
  assert.ok(ready, "Gate 9 server must become ready. Output: " + childOutput);
  assert.deepEqual(seenUsers.sort(), ["gate9-alpha@example.test", "gate9-bravo@example.test"]);

  const html = await (await fetch("http://127.0.0.1:4173/")).text();
  assert.ok(html.includes("http://127.0.0.1:4173/supabase"));
  assert.ok(html.includes(anonKey));
  assert.ok(!html.includes(serviceKey), "Service-role key must not be exposed in the static bundle.");

  const proxiedHealth = await fetch("http://127.0.0.1:4173/supabase/auth/v1/health");
  assert.equal(proxiedHealth.status, 200);
  assert.equal(await proxiedHealth.text(), "ok");

  const blockedRoot = await fetch("http://127.0.0.1:4173/supabase/admin/v1/health");
  assert.equal(blockedRoot.status, 404, "Non-allowlisted API roots must be rejected.");
  const blockedSymlink = await fetch("http://127.0.0.1:4173/outside-link");
  assert.equal(blockedSymlink.status, 404, "Symlinked files must not be served.");
  const blockedTraversal = await fetch("http://127.0.0.1:4173/%252e%252e/private.txt");
  assert.equal(blockedTraversal.status, 400, "Encoded traversal must be rejected.");
  const blockedMethod = await fetch("http://127.0.0.1:4173/", { method: "POST" });
  assert.equal(blockedMethod.status, 405, "Static serving must be read-only.");

  process.stdout.write("PASS: Gate 9 server seeds only two synthetic accounts, serves anon-key-only app HTML, proxies only allowed local Supabase routes, and rejects symlinks, traversal and write methods.\n");
} finally {
  if (child && child.exitCode === null) {
    child.kill("SIGTERM");
    await new Promise(resolveExit => {
      const timeout = setTimeout(resolveExit, 3000);
      child.once("exit", () => { clearTimeout(timeout); resolveExit(); });
    });
  }
  if (apiServer) await new Promise(resolveClose => apiServer.close(resolveClose));
  await rm(root, { recursive: true, force: true });
}
