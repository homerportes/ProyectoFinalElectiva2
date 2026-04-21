const http = require("node:http");

/*
DESIGN TOKENS
-----------------------------------------
Background:   #f7f5ef
Surface:      #ffffff
Primary:      #0f766e
Text:         #17201d
Text Muted:   #5d6965
Border:       #d8ded7

TYPOGRAPHY
-----------------------------------------
Display:  system sans-serif / 800 / clamp(2.75rem, 8vw, 6.5rem)
Headline: system sans-serif / 750 / clamp(2rem, 4vw, 3.5rem)
Body:     system sans-serif / 400 / 1rem
Caption:  system sans-serif / 700 / 0.78rem

STYLE DECISION
-----------------------------------------
Style:       Editorial SaaS launch page with precise DevOps details
Mood:        Confident, fresh, and deploy-ready
Anti-patterns to avoid: generic icon grid, low-contrast hero text, decorative-only gradients
*/

const landingPage = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>ProyectoFinalElectiva2 | DevOps CI/CD</title>
    <meta
      name="description"
      content="Landing page de una practica final DevOps con GitHub Actions, Docker Hub y despliegue automatico en Render."
    />
    <style>
      :root {
        --bg: #f7f5ef;
        --ink: #17201d;
        --muted: #5d6965;
        --primary: #0f766e;
        --primary-dark: #0b514c;
        --surface: #ffffff;
        --border: #d8ded7;
        --accent: #f0b429;
        --code: #102421;
        --shadow: 0 24px 70px rgba(23, 32, 29, 0.12);
      }

      * {
        box-sizing: border-box;
      }

      html {
        scroll-behavior: smooth;
      }

      body {
        margin: 0;
        color: var(--ink);
        background:
          linear-gradient(120deg, rgba(15, 118, 110, 0.14), transparent 34rem),
          linear-gradient(230deg, rgba(240, 180, 41, 0.16), transparent 30rem),
          var(--bg);
        font-family:
          "Plus Jakarta Sans",
          "Segoe UI",
          system-ui,
          -apple-system,
          sans-serif;
        line-height: 1.6;
      }

      a {
        color: inherit;
        text-decoration: none;
      }

      .shell {
        width: min(1120px, calc(100% - 32px));
        margin: 0 auto;
      }

      .site-header {
        position: sticky;
        top: 0;
        z-index: 2;
        background: rgba(247, 245, 239, 0.86);
        border-bottom: 1px solid rgba(216, 222, 215, 0.75);
        backdrop-filter: blur(18px);
      }

      .nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 72px;
        gap: 20px;
      }

      .brand {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        font-weight: 800;
        letter-spacing: 0;
      }

      .brand-mark {
        display: grid;
        width: 38px;
        height: 38px;
        place-items: center;
        color: #ffffff;
        background: var(--primary);
        border-radius: 8px;
        box-shadow: 0 12px 28px rgba(15, 118, 110, 0.24);
      }

      .nav-links {
        display: flex;
        align-items: center;
        gap: 18px;
        color: var(--muted);
        font-size: 0.94rem;
        font-weight: 700;
      }

      .nav-links a {
        padding: 8px 0;
        transition: color 180ms ease;
      }

      .nav-links a:hover,
      .nav-links a:focus-visible {
        color: var(--primary-dark);
        outline: none;
      }

      .hero {
        display: grid;
        grid-template-columns: minmax(0, 1.03fr) minmax(320px, 0.97fr);
        align-items: center;
        gap: clamp(36px, 6vw, 84px);
        min-height: calc(100svh - 72px);
        padding: clamp(52px, 8vw, 96px) 0 44px;
      }

      .eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 22px;
        color: var(--primary-dark);
        font-size: 0.78rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      .eyebrow::before {
        content: "";
        width: 34px;
        height: 2px;
        background: var(--accent);
      }

      h1,
      h2,
      h3,
      p {
        margin-top: 0;
      }

      h1 {
        max-width: 760px;
        margin-bottom: 24px;
        font-size: clamp(2.75rem, 8vw, 6.5rem);
        font-weight: 850;
        line-height: 0.94;
        letter-spacing: 0;
      }

      .hero-copy {
        max-width: 620px;
        margin-bottom: 32px;
        color: var(--muted);
        font-size: clamp(1.04rem, 2vw, 1.22rem);
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
        margin-bottom: 34px;
      }

      .button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 48px;
        padding: 0 18px;
        border: 1px solid var(--primary);
        border-radius: 8px;
        font-weight: 800;
        transition:
          transform 180ms ease,
          box-shadow 180ms ease,
          background 180ms ease;
      }

      .button.primary {
        color: #ffffff;
        background: var(--primary);
        box-shadow: 0 14px 30px rgba(15, 118, 110, 0.22);
      }

      .button.secondary {
        color: var(--primary-dark);
        background: rgba(255, 255, 255, 0.54);
      }

      .button:hover,
      .button:focus-visible {
        transform: translateY(-2px);
        box-shadow: 0 16px 34px rgba(23, 32, 29, 0.12);
        outline: 3px solid rgba(15, 118, 110, 0.18);
        outline-offset: 3px;
      }

      .metrics {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        max-width: 620px;
        gap: 12px;
      }

      .metric {
        padding: 18px;
        background: rgba(255, 255, 255, 0.58);
        border: 1px solid rgba(216, 222, 215, 0.86);
        border-radius: 8px;
      }

      .metric strong {
        display: block;
        margin-bottom: 4px;
        font-size: 1.45rem;
        line-height: 1;
      }

      .metric span {
        color: var(--muted);
        font-size: 0.86rem;
        font-weight: 700;
      }

      .pipeline-panel {
        position: relative;
        padding: clamp(18px, 3vw, 28px);
        overflow: hidden;
        background: var(--code);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 8px;
        box-shadow: var(--shadow);
      }

      .pipeline-panel::before {
        content: "";
        position: absolute;
        inset: 0;
        background:
          radial-gradient(circle at 80% 12%, rgba(240, 180, 41, 0.2), transparent 34%),
          radial-gradient(circle at 10% 80%, rgba(15, 118, 110, 0.32), transparent 38%);
        pointer-events: none;
      }

      .terminal {
        position: relative;
        display: grid;
        gap: 14px;
        color: #dff7f3;
      }

      .terminal-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding-bottom: 14px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      }

      .dots {
        display: flex;
        gap: 7px;
      }

      .dots span {
        width: 10px;
        height: 10px;
        border-radius: 999px;
        background: #f0b429;
      }

      .dots span:nth-child(2) {
        background: #34d399;
      }

      .dots span:nth-child(3) {
        background: #60a5fa;
      }

      .terminal small {
        color: rgba(223, 247, 243, 0.72);
        font-weight: 800;
      }

      .step {
        display: grid;
        grid-template-columns: 34px 1fr auto;
        align-items: center;
        gap: 14px;
        min-height: 72px;
        padding: 14px;
        background: rgba(255, 255, 255, 0.065);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 8px;
      }

      .step-number {
        display: grid;
        width: 34px;
        height: 34px;
        place-items: center;
        color: #102421;
        background: #dff7f3;
        border-radius: 8px;
        font-weight: 900;
      }

      .step b {
        display: block;
        margin-bottom: 2px;
        color: #ffffff;
      }

      .step span {
        color: rgba(223, 247, 243, 0.7);
        font-size: 0.9rem;
      }

      .badge {
        padding: 6px 10px;
        color: #143a35;
        background: #bff3e8;
        border-radius: 999px;
        font-size: 0.76rem;
        font-weight: 900;
        white-space: nowrap;
      }

      section {
        padding: clamp(64px, 9vw, 112px) 0;
      }

      .section-header {
        display: grid;
        grid-template-columns: 0.8fr 1fr;
        gap: 28px;
        align-items: end;
        margin-bottom: 34px;
      }

      h2 {
        margin-bottom: 0;
        font-size: clamp(2rem, 4vw, 3.5rem);
        line-height: 1.02;
        letter-spacing: 0;
      }

      .section-header p {
        margin-bottom: 0;
        color: var(--muted);
        font-size: 1.05rem;
      }

      .cards {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 18px;
      }

      .card {
        padding: 24px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 8px;
        box-shadow: 0 16px 44px rgba(23, 32, 29, 0.06);
      }

      .card h3 {
        margin-bottom: 10px;
        font-size: 1.18rem;
      }

      .card p {
        margin-bottom: 0;
        color: var(--muted);
      }

      .code-strip {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        gap: 18px;
        padding: 24px;
        color: #dff7f3;
        background: var(--code);
        border-radius: 8px;
      }

      .code-strip code {
        display: block;
        overflow-wrap: anywhere;
        font-family: "Cascadia Code", Consolas, monospace;
        font-size: 0.95rem;
      }

      .status-pill {
        padding: 8px 12px;
        color: #102421;
        background: var(--accent);
        border-radius: 999px;
        font-weight: 900;
        white-space: nowrap;
      }

      .footer {
        padding: 28px 0 40px;
        color: var(--muted);
        border-top: 1px solid var(--border);
      }

      .footer .shell {
        display: flex;
        justify-content: space-between;
        gap: 18px;
      }

      @media (max-width: 820px) {
        .nav {
          align-items: flex-start;
          flex-direction: column;
          padding: 16px 0;
        }

        .nav-links {
          flex-wrap: wrap;
        }

        .hero,
        .section-header,
        .cards,
        .code-strip {
          grid-template-columns: 1fr;
        }

        .hero {
          min-height: auto;
        }

        .metrics {
          grid-template-columns: 1fr;
        }

        .step {
          grid-template-columns: 34px 1fr;
        }

        .badge {
          grid-column: 2;
          justify-self: start;
        }

        .footer .shell {
          flex-direction: column;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        html {
          scroll-behavior: auto;
        }

        *,
        *::before,
        *::after {
          transition-duration: 0.01ms;
          animation-duration: 0.01ms;
          animation-iteration-count: 1;
        }
      }
    </style>
  </head>
  <body>
    <header class="site-header">
      <nav class="shell nav" aria-label="Navegacion principal">
        <a class="brand" href="/">
          <span class="brand-mark" aria-hidden="true">PF</span>
          <span>ProyectoFinalElectiva2</span>
        </a>
        <div class="nav-links">
          <a href="#pipeline">Pipeline</a>
          <a href="#stack">Stack</a>
          <a href="https://github.com/homerportes/ProyectoFinalElectiva2">GitHub</a>
        </div>
      </nav>
    </header>

    <main>
      <section class="shell hero">
        <div>
          <span class="eyebrow">DevOps CI/CD Practice</span>
          <h1>Hola Mundo desplegado con pipeline real.</h1>
          <p class="hero-copy">
            Una aplicacion web lista para produccion que instala dependencias,
            corre pruebas unitarias, publica una imagen Docker y despliega en
            Render automaticamente desde GitHub Actions.
          </p>
          <div class="actions">
            <a class="button primary" href="https://github.com/homerportes/ProyectoFinalElectiva2">
              Ver repositorio
            </a>
            <a class="button secondary" href="#pipeline">Ver pipeline</a>
          </div>
          <div class="metrics" aria-label="Metricas del proyecto">
            <div class="metric">
              <strong>100%</strong>
              <span>automatizado</span>
            </div>
            <div class="metric">
              <strong>2</strong>
              <span>pruebas unitarias</span>
            </div>
            <div class="metric">
              <strong>1</strong>
              <span>imagen Docker</span>
            </div>
          </div>
        </div>

        <aside class="pipeline-panel" aria-label="Vista del pipeline CI/CD">
          <div class="terminal">
            <div class="terminal-top">
              <div class="dots" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
              <small>github-actions.yml</small>
            </div>
            <article class="step">
              <span class="step-number">1</span>
              <div>
                <b>Install dependencies</b>
                <span>npm ci prepara el entorno de build.</span>
              </div>
              <span class="badge">OK</span>
            </article>
            <article class="step">
              <span class="step-number">2</span>
              <div>
                <b>Run unit tests</b>
                <span>node:test valida la respuesta web y healthcheck.</span>
              </div>
              <span class="badge">PASS</span>
            </article>
            <article class="step">
              <span class="step-number">3</span>
              <div>
                <b>Docker Hub</b>
                <span>buildx construye y sube latest + SHA.</span>
              </div>
              <span class="badge">PUSH</span>
            </article>
            <article class="step">
              <span class="step-number">4</span>
              <div>
                <b>Render deploy</b>
                <span>Deploy Hook publica la version estable.</span>
              </div>
              <span class="badge">LIVE</span>
            </article>
          </div>
        </aside>
      </section>

      <section class="shell" id="pipeline">
        <div class="section-header">
          <h2>De commit a produccion sin pasos manuales.</h2>
          <p>
            Cada push a main activa una ruta completa de entrega continua:
            calidad, empaquetado, publicacion y despliegue.
          </p>
        </div>
        <div class="cards">
          <article class="card">
            <h3>Control de calidad</h3>
            <p>Las pruebas unitarias verifican el endpoint principal y el healthcheck antes de publicar.</p>
          </article>
          <article class="card">
            <h3>Contenedor reproducible</h3>
            <p>Docker empaqueta la aplicacion con Node 20 Alpine para ejecutar igual en local y produccion.</p>
          </article>
          <article class="card">
            <h3>Entrega continua</h3>
            <p>GitHub Actions conecta Docker Hub con Render para desplegar automaticamente.</p>
          </article>
        </div>
      </section>

      <section class="shell" id="stack">
        <div class="code-strip">
          <code>git push origin main -> npm test -> docker build/push -> render deploy hook</code>
          <span class="status-pill">Production ready</span>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="shell">
        <span>Practica Final DevOps CI/CD con GitHub</span>
        <span>Node.js - Docker - GitHub Actions - Render</span>
      </div>
    </footer>
  </body>
</html>`;

function requestHandler(req, res) {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(landingPage);
    return;
  }

  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
  res.end("No encontrado");
}

function createServer() {
  return http.createServer(requestHandler);
}

module.exports = { createServer };
