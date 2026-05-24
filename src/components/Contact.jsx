import React, { useState } from 'react';
import { profileData } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      // Simulate form submission
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="animate-fade-in">
      <div className="section-header">
        <span className="section-subtitle">CONTACT</span>
        <h2 className="section-title-large">Get in Touch</h2>
        <p className="section-desc">
          Feel free to reach out for collaboration opportunities, engineering challenges, or just to say hi!
        </p>
      </div>

      <div className="contact-container">
        {/* Contact Form Card */}
        <div className="contact-card-box">
          {submitted ? (
            <div className="form-success-banner">
              🎉 Thank you! Your message has been sent successfully. I will get back to you shortly.
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  placeholder="Your Message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                SEND MESSAGE 🚀
              </button>
            </form>
          )}
        </div>

        {/* Contact Information Aside Panel */}
        <div className="contact-info-panel">
          <div className="info-item">
            <div className="info-icon-box">✉️</div>
            <div className="info-details">
              <span className="info-lbl">Email Address</span>
              <a href={`mailto:${profileData.contact.email}`} className="info-val">
                {profileData.contact.email}
              </a>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon-box">💼</div>
            <div className="info-details">
              <span className="info-lbl">LinkedIn</span>
              <a href={profileData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="info-val">
                linkedin.com/in/Thanaraj
              </a>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon-box">💻</div>
            <div className="info-details">
              <span className="info-lbl">GitHub Codebases</span>
              <a href={profileData.contact.github} target="_blank" rel="noopener noreferrer" className="info-val">
                github.com/Thanaraj
              </a>
            </div>
          </div>

          <div style={{ marginTop: '1rem' }}>
            <span className="info-lbl" style={{ display: 'block', marginBottom: '0.75rem' }}>Social Networks</span>
            <div className="social-links-footer">
              <a href={profileData.socials.behance} target="_blank" rel="noopener noreferrer" className="social-icon-btn">🎨</a>
              <a href={profileData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon-btn">💼</a>
              <a href={profileData.socials.twitter} target="_blank" rel="noopener noreferrer" className="social-icon-btn">🐦</a>
              <a href={profileData.socials.instagram} target="_blank" rel="noopener noreferrer" className="social-icon-btn">📸</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
