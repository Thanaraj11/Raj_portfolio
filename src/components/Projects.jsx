import React from 'react';
import { featuredProjects } from '../data';

export default function Projects({ onViewProjectDetails }) {
  return (
    <section id="projects" className="animate-fade-in">
      <div className="section-header">
        <span className="section-subtitle">PORTFOLIO</span>
        <h2 className="section-title-large">Featured Projects</h2>
        <p className="section-desc">
          Some of my recent work bridging the gap between intelligent predictive models and production systems.
        </p>
      </div>

      <div className="projects-grid">
        {featuredProjects.map((project) => (
          <div 
            key={project.id} 
            className={`project-card ${project.isMLSpotlight ? 'spotlight-card' : ''}`}
          >
            <div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-tagline">{project.tagline}</p>
              <p className="project-description">{project.description}</p>
              
              <div className="project-badges">
                {project.tech.map((badge, idx) => (
                  <span key={idx} className="project-badge">
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-actions">
              {project.isMLSpotlight ? (
                <>
                  <button 
                    onClick={() => onViewProjectDetails(project.id)}
                    className="btn btn-primary"
                    style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}
                  >
                    🔍 View Case Study
                  </button>
                  <a 
                    href="https://github.com/vedant-patel/disease-risk-prediction" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-link"
                    style={{ fontSize: '0.85rem' }}
                  >
                    View Repository →
                  </a>
                </>
              ) : (
                <>
                  <a 
                    href="#live-demo" 
                    className="btn-link"
                    style={{ fontSize: '0.85rem' }}
                  >
                    Live Demo
                  </a>
                  <a 
                    href={project.repoLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-link"
                    style={{ fontSize: '0.85rem' }}
                  >
                    Explore / View Repo →
                  </a>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
