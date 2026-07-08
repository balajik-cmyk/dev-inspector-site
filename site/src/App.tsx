import { useState, type SyntheticEvent } from "react";

const VERSION = "0.2.0";
const REPO_URL = "https://github.com/balajik-cmyk/dev-inspector";

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "install", label: "Install" },
  { id: "features", label: "Features" },
  { id: "changelog", label: "Changelog" },
] as const;

function CodeBlock({ children }: { children: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <pre className="code-block">
      <code>{children}</code>
      <button
        type="button"
        className="copy-btn"
        onClick={() => {
          navigator.clipboard.writeText(children);
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </pre>
  );
}

function Sidebar() {
  return (
    <nav className="sidebar">
      <a href="#overview" className="logo">
        dev-inspector
      </a>

      <div className="nav-group">
        {NAV.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="nav-link">
            {item.label}
          </a>
        ))}
      </div>

      <div className="sidebar-footer">
        <span>v{VERSION}</span>
        <span aria-hidden>·</span>
        <a href={REPO_URL} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <div className="layout">
      <Sidebar />

      <main className="content">
       <div className="content-inner">
        <section id="overview" className="section hero">
          <h1>See your UI the way it's built.</h1>
          <p className="subhead">
            Drop-in inspector for computed CSS, Figma-style spacing
            measurement, and structured annotations you can hand straight to
            an AI coding agent.
          </p>
          <CodeBlock>npm install @balajik-cmyk/dev-inspector -D</CodeBlock>

          <div className="preview-frame">
            <img
              src={`${import.meta.env.BASE_URL}preview.png`}
              alt="DevInspector widget in use"
              className="preview-image"
              onError={(e: SyntheticEvent<HTMLImageElement>) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.parentElement?.classList.add(
                  "preview-frame-empty",
                );
              }}
            />
            <span className="preview-placeholder">Screenshot coming soon</span>
          </div>
        </section>

        <section id="install" className="section">
          <h2>Install</h2>
          <p>
            Published on the public npm registry — no token or registry
            setup required.
          </p>
          <CodeBlock>npm install @balajik-cmyk/dev-inspector -D</CodeBlock>
          <p>Drop it into your app behind a dev-only flag:</p>
          <CodeBlock>{`import { DevInspector } from "@balajik-cmyk/dev-inspector";

function App() {
  return (
    <>
      <YourApp />
      {import.meta.env.DEV && <DevInspector captureMode="alt-click" />}
    </>
  );
}`}</CodeBlock>
          <p>Styles are injected automatically — no separate CSS import needed.</p>
        </section>

        <section id="features" className="section">
          <h2>Features</h2>
          <div className="feature-list">
            <div className="feature-card">
              <div>
                <div className="feature-title">CSS inspector</div>
                <p className="feature-desc">
                  Computed layout, typography, background, border, effects,
                  and motion for any element.
                </p>
              </div>
            </div>
            <div className="feature-card">
              <div>
                <div className="feature-title">Figma spacing</div>
                <p className="feature-desc">
                  Neighbor bands on hover and distance guides between two
                  picked elements.
                </p>
              </div>
            </div>
            <div className="feature-card">
              <div>
                <div className="feature-title">Annotations</div>
                <p className="feature-desc">
                  Leave notes on picked elements and copy structured markdown
                  for AI agents.
                </p>
              </div>
            </div>
            <div className="feature-card">
              <div>
                <div className="feature-title">Radix-safe capture</div>
                <p className="feature-desc">
                  Default alt+click mode lets normal clicks pass through
                  untouched.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="changelog" className="section">
          <h2>Changelog</h2>
          <div className="changelog-entry">
            <h3>0.2.0</h3>
            <ul>
              <li>
                Fix: styles now auto-inject at runtime in any bundler,
                instead of only working when consuming raw source via Vite.
              </li>
              <li>Change: FAB launcher icon switched to a code-brackets icon.</li>
              <li>
                Publish: moved distribution to the public npm registry for
                zero-config team installs.
              </li>
            </ul>
          </div>
          <div className="changelog-entry">
            <h3>0.1.0</h3>
            <ul>
              <li>Initial release.</li>
            </ul>
          </div>
        </section>
       </div>
      </main>
    </div>
  );
}
