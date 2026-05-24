import React from 'react';
import { profileData } from '../data';

export default function About() {
  return (
    <section id="about" className="about-container animate-fade-in">
  
{/* Left Side - Image */}
<div className="about-visual">
  <div className="about-placeholder-img">
    <img 
      src="src/assets/image.png" 
      alt={profileData.name}
      className="about-photo"
      style={{
        width: '440px',
        height: '500px',
        borderRadius: '10%',
        objectFit: 'cover',
        marginBottom: '1rem'
      }}
    />

    {/* <span
      style={{
        fontWeight: 600,
        color: 'var(--text-primary)',
        zIndex: 1,
      }}
    >
      {profileData.name}
    </span> */}

    <span
      style={{
        fontSize: '0.85rem',
        zIndex: 1,
        color: 'var(--accent-cyan)',
      }}
    >
      {profileData.title}
    </span>
  </div>
</div>

  {/* Right Side - Content */}
  <div className="about-text-content">
    <span className="about-header-text">
      {profileData.aboutHeading}
    </span>

    <h2 className="about-title">
      {profileData.aboutSubheading}
    </h2>

    <p className="about-paragraph">
      {profileData.aboutParagraph}
    </p>

    <div className="about-divider"></div>

    {/* Experience Timeline */}
    <h3
      style={{
        fontSize: '1.25rem',
        color: '#ffffff',
        marginBottom: '1.25rem',
        fontWeight: 700,
      }}
    >
      Experience & Education 🎓
    </h3>

    <div className="about-timeline">
      <div className="timeline-card">
        <div className="timeline-dot"></div>

        <div className="timeline-role">
          B.Sc. (Hons) in Software Engineering
        </div>

        <div className="timeline-company">
          Kelaniya University
        </div>

        <div className="timeline-desc">
          Specialized in Machine Learning, Statistical Inference,
          and Distributed Cloud Computing. Formulated multiple
          research projects on prediction pipelines.
        </div>
      </div>
    </div>

    <div
      className="about-divider"
      style={{ marginTop: '2rem' }}
    ></div>

    {/* Social Links */}
    <div className="about-socials">
      <a
        href={profileData.socials.behance}
        target="_blank"
        rel="noopener noreferrer"
        className="social-link"
      >
        🎨 Behance
      </a>

      <a
        href={profileData.socials.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="social-link"
      >
        💼 LinkedIn
      </a>

      <a
        href={profileData.socials.twitter}
        target="_blank"
        rel="noopener noreferrer"
        className="social-link"
      >
        🐦 Twitter
      </a>

      <a
        href={profileData.socials.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="social-link"
      >
        📸 Instagram
      </a>
    </div>
  </div>
</section>
  );
}
