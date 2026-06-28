import React, { useState } from 'react';
import { Mail, MapPin, Send, MessageSquare, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { email } = portfolioData.profile;
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Uses mailto: — works perfectly on Vercel with no server needed.
  // Clicking Send opens the user's email client pre-filled with the message.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Have a question or want to collaborate? Drop me a message.</p>

        <div className="contact-grid">
          {/* Info Sidebar */}
          <div className="contact-sidebar">
            <div className="glass-card sidebar-card">
              <h3>Contact Details</h3>
              <p className="sidebar-intro">Feel free to reach out via the form, or email me directly if you have specific research inquiries.</p>
              
              <div className="contact-methods">
                <div className="contact-method-item">
                  <div className="contact-icon-box">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4>Email</h4>
                    <a href={`mailto:${email}`} className="contact-link">{email}</a>
                  </div>
                </div>

                <div className="contact-method-item">
                  <div className="contact-icon-box">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4>Location</h4>
                    <span className="contact-text">San Francisco Bay Area, CA</span>
                  </div>
                </div>

                <div className="contact-method-item">
                  <div className="contact-icon-box">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h4>Response Time</h4>
                    <span className="contact-text">Usually within 24–48 hours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-container">
            <form onSubmit={handleSubmit} className="contact-form glass-card">
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Let's build something awesome..."
                  className="form-input"
                />
              </div>

              <button 
                type="submit" 
                id="contact-submit-btn"
                className="btn btn-primary form-submit-btn"
              >
                {isSubmitted ? (
                  <>
                    Opening Email Client <Check size={18} />
                  </>
                ) : (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
              </button>

              <p className="contact-hint">
                Clicking Send will open your default email app with the message pre-filled.
              </p>

              {isSubmitted && (
                <div className="submission-success-toast">
                  Your email app should be opening now. Thanks for reaching out!
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
