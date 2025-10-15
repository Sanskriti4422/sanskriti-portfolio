import React, { useState } from 'react';
import './Portfolio.css';
import profileImage from './images/me.jpg';

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className={`navbar ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="nav-container">
          <div className="nav-header">
            <div className="logo">Sanskriti Chobe</div>
            <button 
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
          
          <div className={`nav-links ${mobileMenuOpen ? 'show' : ''}`}>
            <button onClick={() => scrollToSection('about')}>About</button>
            <button onClick={() => scrollToSection('skills')}>Skills</button>
            <button onClick={() => scrollToSection('projects')}>Projects</button>
            <button onClick={() => scrollToSection('certifications')}>Certifications</button>
            <button onClick={() => scrollToSection('hobbies')}>Hobbies</button>
            <button onClick={() => scrollToSection('contact')}>Contact</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">Hi, I'm Sanskriti 👋</h1>
              <p className="hero-subtitle">
                3rd Year Engineering Student | <span className="highlight-yellow">Java</span> • <span className="highlight-green">DSA</span> • <span className="highlight-pink">Data Science</span> Enthusiast
              </p>
            </div>
            <div className="hero-image">
              <div className="profile-pic">
               <img 
    src={profileImage} 
    alt="Sanskriti Chobe" 
    style={{
      width: '100%', 
      height: '100%', 
      objectFit: 'cover', 
      borderRadius: '50%'
    }} 
  />

              </div>
            </div>
          </div>

          <div className="about-card">
            <h2>About Me</h2>
            <p>
              I'm <span className="text-red">Sanskriti Chobe</span>, a 3rd-year Computer Science Engineering student passionate about{' '}
              <span className="text-orange">Java</span>,{' '}
              <span className="text-green">DSA</span>, and{' '}
              <span className="text-purple">Data Science</span>. I enjoy problem-solving, building projects, and continuously learning new technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section section-dark">
        <div className="container">
          <h2 className="section-title">Skills</h2>
          <div className="content-card">
            <div className="skills-grid">
              <div className="skill-item">Java</div>
              <div className="skill-item">DSA</div>
              <div className="skill-item">Data Science</div>
              <div className="skill-item">Python</div>
              <div className="skill-item">SQL</div>
              <div className="skill-item">Web Development Basics</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section section-medium">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <div className="content-card">
            <div className="projects-grid">
              <div className="project-card project-pink">
                <h3>Blood Report Analysis (AI)</h3>
                <p>A multilingual website using Python, OCR, and JavaScript to analyze blood reports.</p>
              </div>
              <div className="project-card project-green">
                <h3>Personal Finance Tracker</h3>
                <p>React + Node.js project for tracking expenses, budgets, and financial data visualization.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="section section-dark">
        <div className="container">
          <h2 className="section-title">Certifications</h2>
          <div className="content-card">
            <ul className="cert-list">
              <li>
                <span className="cert-bullet">•</span>
                <span className="cert-name">Forage – Data Science Simulation</span>
              </li>
              <li>
                <span className="cert-bullet">•</span>
                <span className="cert-name">Programming in Java – Red Hat</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section id="hobbies" className="section section-medium">
        <div className="container">
          <h2 className="section-title">Hobbies</h2>
          <div className="content-card">
            <div className="hobbies-grid">
              <div className="hobby-card">
                <div className="hobby-icon">🏏</div>
                <p>Watching Cricket</p>
              </div>
              <div className="hobby-card">
                <div className="hobby-icon">📚</div>
                <p>Reading</p>
              </div>
              <div className="hobby-card">
                <div className="hobby-icon">🎵</div>
                <p>Listening to Music</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section section-dark">
        <div className="container">
          <h2 className="section-title">Contact Me</h2>
          <div className="content-card contact-card">
            <p className="contact-text">Feel free to connect with me:</p>
            <div className="contact-buttons">
              <a 
                href="https://github.com/Sanskriti4422" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-github"
              >
                GitHub
              </a>
              <a 
                href="https://www.linkedin.com/in/sanskriti-chobe-97481228a" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-linkedin"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Sanskriti Chobe. All rights reserved.</p>
      </footer>
    </div>
  );
}