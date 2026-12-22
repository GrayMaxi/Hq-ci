import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, lstat, writeFile } from "node:fs/promises";
import { extname, resolve, sep, normalize } from "node:path";
import { pathToFileURL } from "node:url";

const workDir = resolve(process.env.WORK_DIR || process.cwd());
const distDir = resolve(workDir, "dist");
const apiUrl = (process.env.SUPABASE_LOCAL_URL || "").replace(/\/$/, "");
const anonKey = process.env.SUPABASE_LOCAL_ANON_KEY || "";
let serviceKey = process.env.SUPABASE_LOCAL_SERVICE_ROLE_KEY || "";
const browserApiUrl = "http://127.0.0.1:4173/supabase";

function requireLoopbackOrigin(value, label) {
  const parsed = new URL(value);
  assert.equal(parsed.protocol, "http:", label + " must use local HTTP.");
  assert.ok(["127.0.0.1", "localhost"].includes(parsed.hostname), label + " must be loopback-only.");
  assert.equal(parsed.username, "", label + " must not contain credentials.");
  assert.equal(parsed.password, "", label + " must not contain credentials.");
  assert.equal(parsed.pathname, "/", label + " must be an origin only.");
  assert.equal(parsed.search, "", label + " must not contain a query.");
  assert.equal(parsed.hash, "", label + " must not contain a fragment.");
  return parsed;
}

const localApi = requireLoopbackOrigin(apiUrl, "Local Supabase API");
assert.ok(anonKey.length > 20, "A local anon/publishable key is required.");
assert.ok(serviceKey.length > 20, "A local service-role key is required for synthetic seeding.");
const proxyModule = await import(pathToFileURL(resolve(workDir, "scripts/supabase-local-proxy.mjs")));
assert.equal(typeof proxyModule.createSupabaseLocalProxy, "function", "The origin-locked proxy helper is required.");
const proxyHandler = proxyModule.createSupabaseLocalProxy(localApi.origin);

for (const user of [
  { email: "gate9-alpha@example.test", label: "Alpha" },
  { email: "gate9-bravo@example.test", label: "Bravo" },
]) {
  const response = await fetch(localApi.origin + "/auth/v1/admin/users", {
    method: "POST",
    headers: {
      apikey: serviceKey,
      authorization: "Bearer " + serviceKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      email: user.email,
      email_confirm: true,
      user_metadata: { gate9_synthetic: true, gate9_label: user.label },
    }),
  });
  if (!response.ok) throw new Error("Could not seed synthetic account " + user.label + " (HTTP " + response.status + ").");
}

const indexPath = resolve(distDir, "index.html");
let html = await readFile(indexPath, "utf8");
const urlMatch = html.match(/const SUPABASE_URL='([^']+)'/);
const keyMatch = html.match(/const SUPABASE_PUBLISHABLE_KEY='([^']+)'/);
assert.ok(urlMatch && keyMatch, "Generated HTML must contain the expected Supabase config constants.");
html = html.replace(urlMatch[0], "const SUPABASE_URL='" + browserApiUrl + "';")
  .replace(keyMatch[0], "const SUPABASE_PUBLISHABLE_KEY='" + anonKey + "';");
assert.ok(!html.includes(serviceKey), "Service-role key must never enter the app bundle.");
await writeFile(indexPath, html, "utf8");
serviceKey = "";
delete process.env.SUPABASE_LOCAL_SERVICE_ROLE_KEY;

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

const server = createServer(async (req, res) => {
  if (proxyHandler(req, res)) return;
  if (!["GET", "HEAD"].includes(String(req.method || "").toUpperCase())) {
    res.writeHead(405, { allow: "GET, HEAD", "cache-control": "no-store" }).end();
    return;
  }
  try {
    const rawPath = String(req.url || "/").split("?", 1)[0];
    if (!rawPath.startsWith("/") || rawPath.startsWith("//") || rawPath.length > 4096 || /%(?:2f|5c|2e|25)/i.test(rawPath)) {
      res.writeHead(400, { "cache-control": "no-store" }).end();
      return;
    }
    const pathname = decodeURIComponent(new URL(rawPath, "http://127.0.0.1:4173").pathname);
    if (pathname.includes("\\") || pathname.includes("\0")) {
      res.writeHead(400, { "cache-control": "no-store" }).end();
      return;
    }
    const segments = pathname.split("/").filter(Boolean);
    if (segments.some(segment => segment === "." || segment === "..")) {
      res.writeHead(400, { "cache-control": "no-store" }).end();
      return;
    }
    const filePath = resolve(distDir, normalize(segments.length ? segments.join("/") : "index.html"));
    if (filePath !== distDir && !filePath.startsWith(distDir + sep)) {
      res.writeHead(403, { "cache-control": "no-store" }).end();
      return;
    }
    const info = await lstat(filePath);
    if (!info.isFile() || info.isSymbolicLink()) {
      res.writeHead(404, { "cache-control": "no-store" }).end();
      return;
    }
    res.writeHead(200, {
      "cache-control": "no-store",
      "content-type": mimeTypes[extname(filePath).toLowerCase()] || "application/octet-stream",
      "x-content-type-options": "nosniff",
    });
    if (req.method === "HEAD") res.end();
    else res.end(await readFile(filePath));
  } catch (error) {
    const status = error && error.code === "ENOENT" ? 404 : 500;
    if (!res.headersSent) res.writeHead(status, { "cache-control": "no-store" });
    res.end();
  }
});

server.listen(4173, "127.0.0.1", () => {
  process.stdout.write("READY: ephemeral app and origin-locked /supabase proxy listening on loopback port 4173.\n");
  process.stdout.write("READY: two synthetic local Auth users seeded; service-role key discarded.\n");
});

function stop() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 5000).unref();
}
process.on("SIGTERM", stop);
process.on("SIGINT", stop);
