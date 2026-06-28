import React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { bio } = portfolioData.profile;
  const { skills, timeline } = portfolioData;

  // Group skills by category
  const categories = ["AI/ML", "Web Dev", "Systems"];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">A summary of my background, skills, and professional experience.</p>

        <div className="about-grid">
          {/* Left Column: Bio & Skills */}
          <div className="about-info">
            <div className="glass-card bio-card">
              <h3>My Story</h3>
              <p className="bio-text">{bio}</p>
            </div>

            <div className="skills-card glass-card">
              <h3>Technical Competencies</h3>
              <div className="skills-list">
                {skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <div 
                        className="skill-bar-fill" 
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Timeline */}
          <div className="about-timeline">
            <h3 className="timeline-heading">Experience & Education</h3>
            <div className="timeline-container">
              {timeline.map((item, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-badge">
                    {item.role.toLowerCase().includes('student') || item.role.toLowerCase().includes('b.tech') || item.role.toLowerCase().includes('m.tech') ? (
                      <GraduationCap size={18} />
                    ) : (
                      <Briefcase size={18} />
                    )}
                  </div>
                  <div className="timeline-content glass-card">
                    <span className="timeline-year">{item.year}</span>
                    <h4 className="timeline-role">{item.role}</h4>
                    <span className="timeline-company">{item.company}</span>
                    <p className="timeline-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
