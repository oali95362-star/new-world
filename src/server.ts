import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT ?? 8080);
const host = "0.0.0.0";
const currentDir = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.resolve(currentDir, "../dist/client");

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "new-world-agent-platform",
    version: process.env.npm_package_version ?? "0.1.0",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/status", (_req, res) => {
  res.json({
    status: "ready",
    agentEngine: "not-configured",
    aiProvider: process.env.OPENROUTER_API_KEY ? "configured" : "not-configured",
    localInference: "not-configured"
  });
});

app.use(express.static(clientDir));
app.get("/{*path}", (_req, res) => {
  res.sendFile(path.join(clientDir, "index.html"));
});

app.listen(port, host, () => {
  console.log(`New World server listening on http://${host}:${port}`);
});