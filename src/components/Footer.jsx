import React from 'react';
import { profileData } from '../data';

export default function Footer({ onScrollToSection }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="footer-logo" onClick={(e) => { e.preventDefault(); onScrollToSection('home'); }}>
          🛰️ Thanaraj<span>.AI</span>
        </a>

        <div className="footer-nav">
          <button className="footer-nav-link" onClick={() => onScrollToSection('home')}>Home</button>
          <button className="footer-nav-link" onClick={() => onScrollToSection('about')}>About</button>
          <button className="footer-nav-link" onClick={() => onScrollToSection('skills')}>Skills</button>
          <button className="footer-nav-link" onClick={() => onScrollToSection('projects')}>Projects</button>
          <button className="footer-nav-link" onClick={() => onScrollToSection('certifications')}>Certifications</button>
          <button className="footer-nav-link" onClick={() => onScrollToSection('contact')}>Contact</button>
        </div>

        <p className="footer-copyright">
          © {currentYear} {profileData.name}. All Rights Reserved. Engineered with React & CSS.
        </p>
      </div>
    </footer>
  );
}
