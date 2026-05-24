import React, { useEffect } from 'react';
import { spotlightCaseStudy } from '../data';

export default function ProjectDetails({ onBack }) {
  // Scroll to top of details page when loaded
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const data = spotlightCaseStudy;

  return (
    <div className="details-page-backdrop animate-fade-in">
      {/* Sticky Sub-Header with title & back button */}
      <div className="details-sticky-header">
        <div className="details-sticky-container">
          <div className="details-title-nav">
            🔬 {data.title} <span>Case Study</span>
          </div>
          <button className="details-back-btn" onClick={onBack}>
            ← Back to Projects
          </button>
        </div>
      </div>

      <div className="details-lab-container">
        {/* Lab Hero Card */}
        <div className="details-hero-card">
          <p className="details-hero-tagline">{data.tagline}</p>
          <h1 className="details-hero-title">disease-risk-prediction.py</h1>
          <p style={{ color: 'var(--lt-text-secondary)', fontSize: '1.1rem', maxWidth: '800px' }}>
            A rigorous scientific exploration of epidemiological risk analytics, leveraging cloud deployment containers and low-latency REST microservices.
          </p>
        </div>

        {/* SECTION 1 — Problem Statement */}
        <div id="section-1" className="details-section">
          <span className="section-num">SECTION 01</span>
          <h2 className="details-section-title">🚨 Problem Statement</h2>
          <div className="details-problem-grid">
            <p style={{ color: 'var(--lt-text-secondary)', fontSize: '1rem', lineHeight: '1.6' }}>
              {data.problemStatement.description}
            </p>
            <div className="quote-box">
              "{data.problemStatement.quote}"
            </div>
          </div>
        </div>

        {/* SECTION 2 — Project Architecture */}
        <div id="section-2" className="details-section">
          <span className="section-num">SECTION 02</span>
          <h2 className="details-section-title">🏗️ Project Architecture</h2>
          <p style={{ color: 'var(--lt-text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            The operational machine learning pipeline consists of seven critical stages mapping data collection telemetry directly to sub-second REST endpoint responses:
          </p>
          <div className="arch-pipeline">
            {data.architecture.map((step, idx) => (
              <React.Fragment key={idx}>
                <div className="arch-node">
                  <span className="arch-node-icon">{step.icon}</span>
                  <span className="arch-node-title">{step.name}</span>
                  <span className="arch-node-desc">{step.desc}</span>
                </div>
                {idx < data.architecture.length - 1 && (
                  <div className="arch-arrow">➔</div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* SECTION 3 — Dataset Information */}
        <div id="section-3" className="details-section">
          <span className="section-num">SECTION 03</span>
          <h2 className="details-section-title">📊 Dataset Information</h2>
          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  {data.datasetInfo.headers.map((h, idx) => (
                    <th key={idx}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.datasetInfo.rows.map((row, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: 600, color: 'var(--lt-text-primary)' }}>{row.param}</td>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SECTION 4 — Tech Stack */}
        <div id="section-4" className="details-section">
          <span className="section-num">SECTION 04</span>
          <h2 className="details-section-title">💻 Tech Stack Groupings</h2>
          <div className="stack-groups">
            {data.techStack.map((group, idx) => (
              <div key={idx} className="stack-group-card">
                <h3 className="stack-group-title">{group.category}</h3>
                <div className="stack-group-pills">
                  {group.tools.map((t, tIdx) => (
                    <span key={tIdx} className="stack-group-pill">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 5 — Exploratory Data Analysis */}
        <div id="section-5" className="details-section">
          <span className="section-num">SECTION 05</span>
          <h2 className="details-section-title">📈 Exploratory Data Analysis (EDA)</h2>
          <p style={{ color: 'var(--lt-text-secondary)', fontSize: '0.95rem' }}>
            {data.eda.description}
          </p>

          <div className="eda-layout">
            {/* Chart 1: Vertical Bar chart */}
            <div className="eda-chart-card">
              <h3 className="eda-chart-title">{data.eda.charts[0].title}</h3>
              <div className="eda-chart-canvas">
                {data.eda.charts[0].data.map((bar, idx) => (
                  <div key={idx} className="eda-bar-container">
                    <div 
                      className="eda-bar" 
                      style={{ height: `${bar.val}%` }}
                    >
                      <span className="eda-bar-value">{bar.val}</span>
                    </div>
                    <span className="eda-bar-label">{bar.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart 2: Horizontal Bar chart */}
            <div className="eda-chart-card">
              <h3 className="eda-chart-title">{data.eda.charts[1].title}</h3>
              <div className="eda-chart-canvas-horizontal">
                {data.eda.charts[1].data.map((row, idx) => (
                  <div key={idx} className="eda-hbar-row">
                    <span className="eda-hbar-label">{row.label}</span>
                    <div className="eda-hbar-track">
                      <div 
                        className="eda-hbar-fill" 
                        style={{ width: `${row.val}%` }}
                      ></div>
                    </div>
                    <span className="eda-hbar-value">{row.val}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 6 — Model Building */}
        <div id="section-6" className="details-section">
          <span className="section-num">SECTION 06</span>
          <h2 className="details-section-title">⚙️ Model Building & Strategy</h2>
          <div className="model-building-grid">
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--lt-text-primary)' }}>
                Algorithms Selected & Rationale
              </h3>
              <div className="algo-card-list">
                {data.modelBuilding.algorithms.map((algo, idx) => (
                  <div key={idx} className="algo-card-item">
                    <div className="algo-card-name">{algo.name}</div>
                    <div className="algo-card-desc">{algo.why}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--lt-text-primary)' }}>
                Training & Tuning Process
              </h3>
              <p className="process-text">
                {data.modelBuilding.process}
              </p>
              <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: 'var(--lt-bg)', borderRadius: '8px', border: '1px dashed var(--lt-border)' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--lt-accent)', textTransform: 'uppercase' }}>Cross Validation Strategy</span>
                <p style={{ fontSize: '0.8rem', color: 'var(--lt-text-secondary)', marginTop: '0.25rem' }}>
                  Used stratified folds representing natural epidemiological densities. Hyperparameters were bounded to minimize False Negatives, protecting potential clinical workloads.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 7 — Results & Metrics */}
        <div id="section-7" className="details-section">
          <span className="section-num">SECTION 07</span>
          <h2 className="details-section-title">🏆 Results & Performance Metrics</h2>
          <div className="metrics-layout">
            <div className="metric-cards-subgrid">
              {data.metrics.cards.map((card, idx) => (
                <div key={idx} className="metric-card-details">
                  <div className="metric-card-value">{card.value}</div>
                  <div className="metric-card-name">{card.name}</div>
                </div>
              ))}
            </div>

            <div className="visualizations-subgrid">
              {/* High Fidelity Confusion Matrix */}
              <div className="matrix-container">
                <h3 className="matrix-title">Confusion Matrix Grid (Hold-out Set)</h3>
                <div className="matrix-grid">
                  <div className="matrix-header-cell"></div>
                  <div className="matrix-header-cell">Pred Pos</div>
                  <div className="matrix-header-cell">Pred Neg</div>
                  
                  <div className="matrix-header-cell">Act Pos</div>
                  <div className="matrix-data-cell tp">
                    <span className="matrix-cell-val">{data.metrics.confusionMatrix.tp}</span>
                    <span className="matrix-cell-lbl">True Pos (TP)</span>
                  </div>
                  <div className="matrix-data-cell fp">
                    <span className="matrix-cell-val">{data.metrics.confusionMatrix.fp}</span>
                    <span className="matrix-cell-lbl">False Pos (FP)</span>
                  </div>
                  
                  <div className="matrix-header-cell">Act Neg</div>
                  <div className="matrix-data-cell fn">
                    <span className="matrix-cell-val">{data.metrics.confusionMatrix.fn}</span>
                    <span className="matrix-cell-lbl">False Neg (FN)</span>
                  </div>
                  <div className="matrix-data-cell tn">
                    <span className="matrix-cell-val">{data.metrics.confusionMatrix.tn}</span>
                    <span className="matrix-cell-lbl">True Neg (TN)</span>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--lt-text-secondary)', padding: '0.5rem', border: '1px solid var(--lt-border)', borderRadius: '8px', backgroundColor: 'var(--lt-bg)' }}>
                ⭐ **Area Under Curve (ROC-AUC):** <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--lt-accent)' }}>{data.metrics.auc}</span> — Demonstrates superior discrimination metrics across clinical decision limits.
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 8 — Challenges & Solutions */}
        <div id="section-8" className="details-section">
          <span className="section-num">SECTION 08</span>
          <h2 className="details-section-title">🛡️ Challenges & Implemented Solutions</h2>
          <div className="challenge-grid">
            {data.challenges.map((c, idx) => (
              <div key={idx} className="challenge-row">
                <div>
                  <div className="challenge-col-title">⚠️ Challenge</div>
                  <p className="challenge-text">{c.problem}</p>
                </div>
                <div>
                  <div className="solution-col-title">✅ Solution</div>
                  <p className="solution-text">{c.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 9 — Deployment */}
        <div id="section-9" className="details-section">
          <span className="section-num">SECTION 09</span>
          <h2 className="details-section-title">🚀 Deployment Architecture</h2>
          <div className="deploy-grid">
            <div className="deploy-node-card">
              <div className="deploy-node-lbl">UI Layer</div>
              <div className="deploy-node-val">{data.deployment.frontend}</div>
            </div>
            <div className="deploy-node-card">
              <div className="deploy-node-lbl">API Layer</div>
              <div className="deploy-node-val">{data.deployment.backend}</div>
            </div>
            <div className="deploy-node-card">
              <div className="deploy-node-lbl">Inference Eng</div>
              <div className="deploy-node-val">{data.deployment.serving}</div>
            </div>
            <div className="deploy-node-card">
              <div className="deploy-node-lbl">Infrastructure</div>
              <div className="deploy-node-val">{data.deployment.hosting}</div>
            </div>
          </div>
          <div className="deploy-cta">
            <a href="#live-demo" className="btn btn-primary">
              ⚡ Launch Disease Risk Demo
            </a>
          </div>
        </div>

        {/* SECTION 10 — Key Learnings */}
        <div id="section-10" className="details-section" style={{ marginBottom: 0 }}>
          <span className="section-num">SECTION 10</span>
          <h2 className="details-section-title">🎓 Key Learnings</h2>
          <ul className="learnings-list">
            {data.keyLearnings.map((item, idx) => (
              <li key={idx} className="learning-item">
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
