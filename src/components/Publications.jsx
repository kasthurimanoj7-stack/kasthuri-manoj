import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, ExternalLink, Code, Copy, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Publications() {
  const { publications } = portfolioData;
  const [expandedPubId, setExpandedPubId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const toggleAbstract = (id) => {
    if (expandedPubId === id) {
      setExpandedPubId(null);
    } else {
      setExpandedPubId(id);
    }
  };

  const copyCitation = (citation, id) => {
    navigator.clipboard.writeText(citation);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="publications" className="section publications-section">
      <div className="container">
        <h2 className="section-title">Papers & Publications</h2>
        <p className="section-subtitle">Academic research papers, conference proceedings, and journals.</p>

        <div className="publications-list">
          {publications.map((pub) => {
            const isExpanded = expandedPubId === pub.id;
            
            return (
              <div key={pub.id} className="publication-card glass-card">
                <div className="pub-header">
                  <div className="pub-title-area">
                    {pub.featured && <span className="featured-pub-badge">Featured Paper</span>}
                    <h3 className="pub-card-title">{pub.title}</h3>
                    <p className="pub-authors">{pub.authors}</p>
                    <p className="pub-venue">
                      <span className="venue-name">{pub.venue}</span> • <span className="pub-year">{pub.year}</span>
                    </p>
                  </div>
                  
                  {/* Actions & Links */}
                  <div className="pub-actions">
                    {pub.pdfLink && (
                      <a href={pub.pdfLink} className="pub-action-btn" title="Download PDF">
                        <FileText size={18} /> <span>PDF</span>
                      </a>
                    )}
                    {pub.codeLink && (
                      <a href={pub.codeLink} className="pub-action-btn" title="View Source Code">
                        <Code size={18} /> <span>Code</span>
                      </a>
                    )}
                    {pub.publisherLink && (
                      <a href={pub.publisherLink} className="pub-action-btn" title="Publisher Link">
                        <ExternalLink size={18} /> <span>Publisher</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Abstract Drawer Toggle */}
                {pub.abstract && (
                  <div className="pub-drawer">
                    <button 
                      onClick={() => toggleAbstract(pub.id)}
                      className="abstract-toggle-btn"
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? 'Hide Abstract' : 'View Abstract'}</span>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>

                    <div className={`abstract-content-wrapper ${isExpanded ? 'expanded' : ''}`}>
                      <div className="abstract-inner">
                        <p className="abstract-text"><strong>Abstract:</strong> {pub.abstract}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Citation Info */}
                {pub.citation && (
                  <div className="pub-citation-box">
                    <span className="citation-label">Cite:</span>
                    <code className="citation-text">{pub.citation}</code>
                    <button 
                      onClick={() => copyCitation(pub.citation, pub.id)}
                      className="citation-copy-btn"
                      title="Copy Citation"
                      aria-label="Copy citation reference"
                    >
                      {copiedId === pub.id ? (
                        <Check size={14} className="copied-icon" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
