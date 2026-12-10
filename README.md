# New World Agent Platform

Private, Docker-first foundation for a cloud AI coding workspace.

## Current foundation

- React 19 + Vite web workspace
- Node.js 22 + Express 5 API
- TypeScript server build
- Multi-stage Docker image
- Fly.io configuration for app `new-world-lq55kw`
- Health endpoint at `/api/health`
- Runtime status endpoint at `/api/status`

## Local development

Requirements: Node.js 22 or newer.

```bash
npm install
npm run dev
```

Web UI: http://localhost:5173  
API health: http://localhost:8080/api/health

## Production build

```bash
npm install
npm run build
npm start
```

## Docker

```bash
docker build -t new-world-agent-platform .
docker run --rm -p 8080:8080 new-world-agent-platform
```

## Fly.io deployment

The repository includes `fly.toml` and a root `Dockerfile`. From the repository directory:

```bash
fly auth whoami
fly deploy -a new-world-lq55kw
```

Set secrets separately. Never commit API keys:

```bash
fly secrets set OPENROUTER_API_KEY=your_key -a new-world-lq55kw
```

The initial Fly configuration targets Singapore (`sin`), one shared CPU and 1 GB RAM, with automatic stop/start. Machine creation and runtime usage can incur charges. No persistent volume is created by this initial commit. Add a Fly Volume only after selecting the required capacity and approving its cost.

## Planned modules

1. Agent engine: planning, provider adapters, tool-call loop and task state.
2. Workspace execution: per-project filesystem, constrained shell runner, logs and build/test orchestration.
3. AI providers: OpenRouter first; local inference adapters later.
4. Model manager: persistent model library, llama.cpp baseline and experimental AirLLM runtime.
5. REA integration: separate MCP integration with selected reverse-engineering tools.

## Security baseline

- Keep credentials in Fly secrets or a trusted secret manager.
- Do not expose unrestricted shell execution to unauthenticated users.
- Add authentication, per-task isolation, command approvals, timeouts and resource limits before enabling agent tools.
- Treat uploaded repositories and files as untrusted input.