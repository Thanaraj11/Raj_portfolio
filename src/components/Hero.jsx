import React from 'react';
import { profileData } from '../data';

export default function Hero({ onScrollToSection }) {
  return (
    <section id="home" className="hero-container animate-fade-in">
      <div className="hero-text">
        <span className="hero-greeting">{profileData.greeting}</span>
        <h1 className="hero-name">
          I'm <span>{profileData.name}</span>
        </h1>
        <p className="hero-bio">{profileData.heroBio}</p>
        <div className="hero-cta">
          <a 
            href="#resume"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              alert("Mock Resume Download: Resume download initiated successfully!");
            }}
          >
            Download Resume 📄
          </a>
          <button 
            className="btn btn-outline" 
            onClick={() => onScrollToSection('projects')}
          >
            View Projects 📁
          </button>
          <button 
            className="btn btn-outline-purple" 
            onClick={() => onScrollToSection('contact')}
          >
            Contact Me ✉️
          </button>
        </div>
      </div>

      <div className="hero-visualizer">
        {/* Futuristic glowing neural network visualizer */}
        <div className="network-core">
         <img 
             src="src/assets/image1.png" 
             alt="Your Photo"
             style={{
               width: '440px',
               height: '360px',
               borderRadius: '10%',
               objectFit: 'cover'
          }}
        />
      </div>
        <div className="node node-1"></div>
        <div className="node node-2"></div>
        <div className="node node-3"></div>
        <div className="node node-4"></div>
      </div>
    </section>
  );
}
