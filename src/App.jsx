import { useState } from "react";
import Panel from "./components/Panel";
import { questions } from "./data/qaData";
import "./App.css";

export default function App() {
  const [selected, setSelected] = useState(null);
  const [visible, setVisible] = useState(false);

  const handleSelect = (q) => {
    if (selected?.id === q.id) return;
    setVisible(false);
    setTimeout(() => {
      setSelected(q);
      setVisible(true);
    }, 180);
  };

  return (
    <div className="app">

      {/* ── Header ── */}
      <header className="header">
        <div className="header__left">
          <div className="header__mark">
            <svg viewBox="0 0 16 16"><path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z"/></svg>
          </div>
          <span className="header__wordmark">KnowledgeAI</span>
          <div className="header__pipe" />
          <span className="header__client">FreshMart Retail Group</span>
        </div>
        <div className="header__right">
          <div className="header__live">
            <span className="header__live-dot" />
            RAG Engine Active
          </div>
          <span className="header__tag">Demo</span>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__eyebrow">
          <span className="hero__eyebrow-dot" />
          AI Knowledge Platform
        </div>
        <h1 className="hero__title">
          Your AI knows nothing.<br />
          <span className="hero__title-accent">Until you give it yours.</span>
        </h1>
        <p className="hero__sub">
          Watch a general-purpose AI struggle with company questions — then see what happens when it's trained on your knowledge base.
        </p>
        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-value">847</span>
            <span className="hero__stat-label">Docs Indexed</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">94.7%</span>
            <span className="hero__stat-label">Accuracy</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">~340ms</span>
            <span className="hero__stat-label">Avg Response</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">24/7</span>
            <span className="hero__stat-label">Availability</span>
          </div>
        </div>
      </section>

      {/* ── Scenario Selector ── */}
      <nav className="selector">
        <span className="selector__label">Try a scenario</span>
        {questions.map((q) => (
          <button
            key={q.id}
            className={`schip ${selected?.id === q.id ? "schip--active" : ""}`}
            onClick={() => handleSelect(q)}
          >
            {q.label}
          </button>
        ))}
      </nav>

      {/* ── Query Banner ── */}
      <div className={`query-banner ${visible ? "query-banner--visible" : ""}`}>
        <span className="query-banner__tag">Query</span>
        <span className="query-banner__text">
          {selected ? `"${selected.text}"` : ""}
        </span>
      </div>

      {/* ── Panels ── */}
      <div className="panels-wrapper">
        <Panel
          variant="generic"
          index="Model A — No Context"
          title="Generic AI"
          subtitle="No organizational knowledge"
          badge="UNAUGMENTED"
          answer={selected?.generic}
          visible={visible}
        />
        <Panel
          variant="knowledge"
          index="Model B — RAG Augmented"
          title="AI + Knowledge Base"
          subtitle="Trained on FreshMart data"
          badge="RAG ENABLED"
          answer={selected?.knowledge}
          visible={visible}
        />
        <div className="panels__versus">
          <span>VS</span>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="footer__group">
          <div className="footer__item footer__item--green">
            <span>Status</span>
            <b>● Online</b>
          </div>
          <div className="footer__divider" />
          <div className="footer__item">
            <span>Engine</span>
            <b>Claude Sonnet · RAG v2</b>
          </div>
          <div className="footer__divider" />
          <div className="footer__item footer__item--green">
            <span>Docs</span>
            <b>847 indexed</b>
          </div>
        </div>

        <span className="footer__center">KnowledgeAI · Enterprise Platform</span>

        <div className="footer__group">
          <div className="footer__item">
            <span>Latency</span>
            <b>~340ms</b>
          </div>
          <div className="footer__divider" />
          <div className="footer__item footer__item--green">
            <span>Accuracy</span>
            <b>94.7%</b>
          </div>
          <div className="footer__divider" />
          <div className="footer__item">
            <span>Vector DB</span>
            <b>Pinecone</b>
          </div>
        </div>
      </footer>

    </div>
  );
}
