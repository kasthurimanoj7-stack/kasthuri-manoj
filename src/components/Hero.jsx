import React from 'react';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { name, title, tagline, github, linkedin, email, cvLink, interests } = portfolioData.profile;

  return (
    <section id="hero" className="hero-section">
      {/* Background glow effects */}
      <div className="hero-glow-1 animate-pulse-glow" />
      <div className="hero-glow-2 animate-pulse-glow" />

      <div className="container hero-container hero-container--centered animate-fade-in">
        <div className="hero-content">
          <span className="hero-badge">Available for research & software opportunities</span>
          <h1 className="hero-name">
            Hi, I'm <span className="gradient-text">{name}</span>
          </h1>
          <h2 className="hero-title">{title}</h2>
          <p className="hero-tagline">{tagline}</p>
          
          <div className="hero-interests">
            {interests.map((interest, index) => (
              <span key={index} className="interest-tag">
                {interest}
              </span>
            ))}
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>

          <div className="hero-socials">
            <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="social-icon">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="social-icon">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href={`mailto:${email}`} aria-label="Email">
              <Mail size={22} className="social-icon" />
            </a>
            <a href={cvLink} target="_blank" rel="noopener noreferrer" aria-label="Resume/CV">
              <FileText size={22} className="social-icon" />
            </a>
          </div>
        </div>


      </div>
    </section>
  );
}
