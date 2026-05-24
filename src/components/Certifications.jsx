import React from 'react';
import { achievementsList } from '../data';

export default function Certifications() {
  return (
    <section id="certifications" className="animate-fade-in">
      <div className="section-header">
        <span className="section-subtitle">CREDENTIALS</span>
        <h2 className="section-title-large">Certifications & Achievements</h2>
        <p className="section-desc">
          Recognition through practical problem-solving, coding accolades, and verified cloud engineering credentials.
        </p>
      </div>

      <div className="certs-grid">
        {achievementsList.map((item, idx) => (
          <div key={idx} className="cert-card">
            <div className="cert-icon-container">
              {item.icon}
            </div>
            <div className="cert-content">
              <div className="cert-header">
                <h3 className="cert-title">{item.title}</h3>
                <span className="cert-year-chip">{item.year}</span>
              </div>
              <p className="cert-issuer">{item.issuer}</p>
              <p className="cert-description">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
