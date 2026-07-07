import React from 'react';
import { dummyData } from '../../constants/dummy';
import './Footer.css';

export default function Footer() {
  const handleLinkClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">{dummyData.footer.logo}</div>
            <p className="footer-desc">{dummyData.footer.description}</p>
          </div>

          {dummyData.footer.sections.map((section, i) => (
            <div key={i} className="footer-section">
              <div className="footer-section-title">{section.title}</div>
              <div className="footer-links">
                {section.links.map((link, j) => (
                  <a 
                    key={j} 
                    href={`#${link.toLowerCase()}`} 
                    onClick={(e) => handleLinkClick(e, link.toLowerCase())}
                    className="footer-link"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          {dummyData.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
