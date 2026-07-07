import { useState } from 'react';
import './FAQ.css';

const faqs = [
  {
    question: 'How quickly can I get started with LuxeSync?',
    answer: 'Most hotels are fully onboarded within 2–3 business days. Our team provides guided setup, data migration support, and one-on-one training to ensure your staff is confident using the platform from day one.',
  },
  {
    question: 'Does LuxeSync work for boutique and small properties?',
    answer: 'Absolutely. LuxeSync is specifically designed for independent hotels, boutique properties, resorts, and small hospitality teams. Our pricing and features scale with your needs, so you only pay for what you use.',
  },
  {
    question: 'Can I keep my existing booking channels and OTA connections?',
    answer: 'Yes. LuxeSync integrates seamlessly with all major OTAs including Airbnb, Booking.com, Expedia, VRBO, and Google Hotels. You can connect your existing channels while maintaining your direct booking flow without any disruption.',
  },
  {
    question: 'What happens if a channel goes down or disconnects?',
    answer: 'LuxeSync monitors all channel connections 24/7. If a channel disconnects, you receive an instant alert via email and dashboard notification. Our auto-reconnect feature attempts to restore the connection immediately, and our support team is available around the clock.',
  },
  {
    question: 'Is my guest data and payment information secure?',
    answer: 'Security is our top priority. LuxeSync is PCI-DSS compliant and uses bank-grade 256-bit SSL encryption for all data transfers. We also support GDPR compliance and regular third-party security audits to ensure your data is always protected.',
  },
  {
    question: 'Can I customize rates and availability per channel?',
    answer: 'Yes. LuxeSync gives you full control to set different rates, minimum stays, and availability restrictions for each channel. You can also create channel-specific promotions and blackout dates directly from your dashboard.',
  },
  {
    question: 'Does LuxeSync support multi-property management?',
    answer: 'Yes. Whether you manage one property or fifty, LuxeSync supports multi-property dashboards with consolidated reporting, cross-property guest profiles, and centralized rate management — all from a single login.',
  },
  {
    question: 'What kind of reporting and analytics does LuxeSync provide?',
    answer: 'LuxeSync offers real-time dashboards with occupancy rates, revenue per available room (RevPAR), average daily rate (ADR), channel performance comparisons, guest demographics, and customizable reports that can be exported to Excel or PDF.',
  },
  {
    question: 'Is there a mobile app for managing my property on the go?',
    answer: 'Yes. The LuxeSync mobile app is available for iOS and Android, allowing you to manage reservations, update availability, communicate with guests, and view analytics from anywhere in the world.',
  },
  {
    question: 'What support options are available if I need help?',
    answer: 'We offer 24/7 live chat support, email support with a 2-hour response guarantee, an extensive knowledge base with video tutorials, and dedicated account managers for enterprise clients. Phone support is also available during business hours.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="faq-inner">
        {/* Header */}
        <div className="faq-header">
          <div className="faq-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            FAQ
          </div>
          <h2 className="faq-title">
            Frequently asked <span>questions</span>
          </h2>
          <p className="faq-subtitle">
            Everything you need to know before switching to a smarter hospitality workflow.
          </p>
        </div>

        {/* FAQ List */}
        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  className="faq-question-btn"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question-text">{item.question}</span>
                  <span className="faq-icon-wrap">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>
                <div className={`faq-answer-wrap ${isOpen ? 'open' : ''}`}>
                  <p className="faq-answer">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="faq-cta">
          <h3 className="faq-cta-title">Still have questions?</h3>
          <p className="faq-cta-text">Our team is happy to help you with any questions you may have.</p>
          <button className="faq-cta-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
