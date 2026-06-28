import React from 'react';
import { ChevronUp, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { name } = portfolioData.profile;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-wrapper">
      <div className="container footer-container">
        <p className="footer-copyright">
          © {currentYear} {name}. All rights reserved.
        </p>
        
        <p className="footer-built-with">
          Built with <Heart size={14} className="heart-icon" /> and React.
        </p>

        <button 
          onClick={scrollToTop} 
          className="scroll-top-btn" 
          aria-label="Scroll to top of page"
        >
          <ChevronUp size={20} />
        </button>
      </div>
    </footer>
  );
}
