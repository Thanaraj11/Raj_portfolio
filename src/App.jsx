import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectDetails from './components/ProjectDetails';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing' or 'project-details'

  const handleScrollToSection = (sectionId) => {
    // If the target is the hero section, scroll to the top of the page
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      // Calculate navbar height offset
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleViewProjectDetails = (projectId) => {
    setCurrentView('project-details');
  };

  const handleBackToProjects = () => {
    setCurrentView('landing');
    // Scroll back to projects section after returning
    setTimeout(() => {
      handleScrollToSection('projects');
    }, 100);
  };

  return (
    <div className="app-wrapper">
      {/* Persistent Sticky Navbar */}
      <Navbar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        onScrollToSection={handleScrollToSection} 
      />

      {/* Main Responsive Routing Content Area */}
      <main className="main-content">
        {currentView === 'landing' ? (
          <>
            <Hero onScrollToSection={handleScrollToSection} />
            <About />
            <Skills />
            <Projects onViewProjectDetails={handleViewProjectDetails} />
            <Certifications />
            <Contact />
          </>
        ) : (
          <ProjectDetails onBack={handleBackToProjects} />
        )}
      </main>

      {/* Persistent Footer */}
      <Footer onScrollToSection={handleScrollToSection} />
    </div>
  );
}
