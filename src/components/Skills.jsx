import React from 'react';
import { skillsCategories } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="animate-fade-in">
      <div className="section-header">
        <span className="section-subtitle">SKILLS</span>
        <h2 className="section-title-large">My Technical Toolkit</h2>
        <p className="section-desc">
          Tools and technologies I use to ship products. From backend systems to modern frontend experiences and cloud deployment.
        </p>
      </div>

      <div className="skills-grid">
        {skillsCategories.map((category, idx) => (
          <div key={idx} className="skills-category-card">
            <h3 className="skills-category-title">
              <span>{category.icon}</span> {category.title}
            </h3>
            <div className="skills-pill-container">
              {category.skills.map((skill, sIdx) => (
                <span key={sIdx} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
