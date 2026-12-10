import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  const [apiState, setApiState] = React.useState("Checking...");
  const [apiDetails, setApiDetails] = React.useState("Connecting to backend");

  React.useEffect(() => {
    fetch("/api/health")
      .then(async (response) => {
        if (!response.ok) throw new Error("API unavailable");
        return response.json();
      })
      .then((data) => {
        setApiState("Online");
        setApiDetails(`API healthy · ${new Date(data.timestamp).toLocaleTimeString()}`);
      })
      .catch(() => {
        setApiState("Unavailable");
        setApiDetails("The backend health check failed");
      });
  }, []);

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">NW</span><div><strong>New World</strong><small>AGENT WORKSPACE</small></div></div>
        <div className="nav-label">WORKSPACE</div>
        <a className="nav-item active" href="#overview">▦ <span>Overview</span></a>
        <a className="nav-item" href="#projects">▣ <span>Projects</span></a>
        <a className="nav-item" href="#files">⌘ <span>Files</span></a>
        <a className="nav-item" href="#terminal">›_ <span>Terminal</span></a>
        <div className="nav-label tools-label">SYSTEM</div>
        <a className="nav-item" href="#models">◈ <span>AI Models</span></a>
        <a className="nav-item" href="#settings">⚙ <span>Settings</span></a>
        <div className="sidebar-footer"><span className="pulse"></span> Workspace initialized</div>
      </aside>

      <section className="main">
        <header className="topbar"><div><span className="crumb">Workspace</span><span className="slash">/</span><strong>Overview</strong></div><div className="top-right"><span className="environment">CLOUD ENVIRONMENT</span><div className="avatar">O</div></div></header>
        <div className="content">
          <div className="eyebrow">YOUR DEVELOPMENT SPACE</div>
          <h1>Build something <span>remarkable.</span></h1>
          <p className="subtitle">Your AI-powered coding workspace is being prepared.</p>

          <section className="welcome-card">
            <div className="welcome-copy"><div className="tag">FOUNDATION · 0.1.0</div><h2>Welcome to New World</h2><p>The platform foundation is online. Agent tools, project execution and AI providers will be connected in the next stages.</p><a href="#roadmap" className="text-link">View build roadmap <span>→</span></a></div>
            <div className="orb"><div className="orb-core"></div><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div></div>
          </section>

          <div className="section-heading"><div><h2>System overview</h2><p>Live foundation checks</p></div><span className="refresh-label">INITIAL CHECK</span></div>
          <div className="cards">
            <article className="status-card"><div className="card-top"><span className="card-icon violet">⌘</span><span className="status-dot"></span></div><h3>Web workspace</h3><strong>Ready</strong><p>React interface loaded</p></article>
            <article className="status-card"><div className="card-top"><span className="card-icon blue">⌁</span><span className="status-dot"></span></div><h3>Backend API</h3><strong>{apiState}</strong><p>{apiDetails}</p></article>
            <article className="status-card"><div className="card-top"><span className="card-icon amber">✧</span><span className="pending-dot"></span></div><h3>AI provider</h3><strong>Not configured</strong><p>OpenRouter integration pending</p></article>
            <article className="status-card"><div className="card-top"><span className="card-icon green">◫</span><span className="pending-dot"></span></div><h3>Local models</h3><strong>Not configured</strong><p>Model runtime pending</p></article>
          </div>

          <div className="section-heading roadmap-heading" id="roadmap"><div><h2>Build roadmap</h2><p>Platform components will be enabled incrementally</p></div></div>
          <div className="roadmap">
            <div className="roadmap-item done"><span className="step">✓</span><div><strong>Application foundation</strong><p>Docker, web interface, API and health endpoint</p></div><small>FOUNDATION</small></div>
            <div className="roadmap-item"><span className="step">02</span><div><strong>AI agent engine</strong><p>OpenRouter, planning, tool calls and task history</p></div><small>UP NEXT</small></div>
            <div className="roadmap-item"><span className="step">03</span><div><strong>Execution workspace</strong><p>Isolated project files, terminal and build tools</p></div><small>PLANNED</small></div>
            <div className="roadmap-item"><span className="step">04</span><div><strong>Local AI and REA</strong><p>Model manager, llama.cpp, AirLLM and MCP tools</p></div><small>PLANNED</small></div>
          </div>
          <footer>NEW WORLD · PRIVATE DEVELOPMENT PLATFORM <span>v0.1.0</span></footer>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>);