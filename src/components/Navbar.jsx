import React, { useState } from 'react';

export default function Navbar({ currentView, onViewChange, onScrollToSection }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    if (currentView !== 'landing') {
      onViewChange('landing');
      // Delay scroll slightly to allow landing view to mount
      setTimeout(() => {
        onScrollToSection(sectionId);
      }, 100);
    } else {
      onScrollToSection(sectionId);
    }
  };

  const handleResumeDownload = () => {
    // Generate a beautiful mock PDF download using window.print() or simple alert/data-uri
    // For ultimate premium experience, we open a nice printer-friendly styled resume window
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Resume - Thanaraj</title>
          <style>
            body { font-family: sans-serif; color: #333; padding: 40px; line-height: 1.5; }
            h1 { color: #0d1f3c; margin-bottom: 5px; }
            h2 { color: #3b82f6; font-size: 1.2rem; margin-top: 0; }
            .section { margin-top: 30px; border-bottom: 1px solid #ddd; padding-bottom: 10px; }
            .section-title { font-weight: bold; text-transform: uppercase; color: #0d1f3c; margin-bottom: 10px; }
            ul { padding-left: 20px; }
            li { margin-bottom: 5px; }
          </style>
        </head>
        <body>
          <h1>Thanaraj</h1>
          <h2>AI/ML Engineer & Data Scientist</h2>
          <p>Email: vedant.patel@example.com | LinkedIn: linkedin.com/in/vedant-patel | GitHub: github.com/vedant-patel</p>
          
          <div class="section">
            <div class="section-title">Professional Summary</div>
            <p>High-performance AI/ML Engineer and Full-Stack Developer specializing in training production-ready models, optimization of predictive diagnostics pipelines, and scalable microservices architectures.</p>
          </div>
          
          <div class="section">
            <div class="section-title">Technical Skills</div>
            <p><strong>Languages & Frameworks:</strong> Python, Java, Spring Boot, React.js, React Native, FastAPI, Node.js</p>
            <p><strong>ML & Analysis:</strong> Scikit-Learn, XGBoost, TensorFlow, Pandas, NumPy, Seaborn, EDA</p>
            <p><strong>Cloud & Databases:</strong> AWS, MySQL, MongoDB, Docker, Git, REST APIs, CI/CD</p>
          </div>
          
          <div class="section">
            <div class="section-title">Experience & Projects</div>
            <p><strong>Disease Risk Prediction System:</strong> Optimized gradient boosting XGBoost pipelines yielding 94% validation accuracy on patient diagnostic telemetry. Serving low-overhead REST APIs on Docker and AWS ECS.</p>
            <p><strong>Fresh Produce E-Commerce:</strong> Built Spring Boot microservices platform facilitating B2B commerce directly linking farmers to wholesalers.</p>
          </div>
          
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
          <span>🛰️</span>Raj<span>.AI</span>
        </a>

        <button className="mobile-menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation Menu">
          {isOpen ? '✕' : '☰'}
        </button>

        <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
          <li>
            <button className="nav-link-btn" onClick={() => handleNavClick('home')}>
              Home
            </button>
          </li>
          <li>
            <button className="nav-link-btn" onClick={() => handleNavClick('about')}>
              About
            </button>
          </li>
          <li>
            <button className="nav-link-btn" onClick={() => handleNavClick('skills')}>
              Skills
            </button>
          </li>
          <li>
            <button className="nav-link-btn" onClick={() => handleNavClick('projects')}>
              Projects
            </button>
          </li>
          <li>
            <button className="nav-link-btn" onClick={() => handleNavClick('certifications')}>
              Certifications
            </button>
          </li>
          <li>
            <button className="nav-link-btn" onClick={() => handleNavClick('contact')}>
              Contact
            </button>
          </li>
          {/* View toggle link in mobile menu */}
          <li style={{ marginTop: '0.5rem' }} className="mobile-only-item">
            <button className="btn btn-outline" style={{ width: '100%', padding: '0.5rem' }} onClick={handleResumeDownload}>
              📄 Resume
            </button>
          </li>
        </ul>

        <div className="nav-actions">
          <button className="btn btn-outline" onClick={handleResumeDownload}>
            📄 Resume
          </button>
        </div>
      </div>
    </nav>
  );
}
