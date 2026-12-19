import React, { useState } from 'react';
import { Download, ExternalLink, FileText, Mail, MapPin, Phone, X } from 'lucide-react';
import { RESUME_DATA } from '../data/portfolioData';

export default function ResumeModal({ onClose }) {
  const [tab, setTab] = useState('summary'); // 'summary' | 'pdf'

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="hire-modal resume-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header-row">
          <div className="eyebrow-row" style={{ marginBottom: 0, color: '#9b968e' }}>
            <span className="eyebrow-dot" />
            <span>Curriculum Vitae</span>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close resume viewer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="resume-head">
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: '1.45rem', fontWeight: 800 }}>
              {RESUME_DATA.fullName}
            </h2>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#b4afa6' }}>
              {RESUME_DATA.headline}
            </p>
            <div className="resume-contact-row">
              <span>
                <Phone size={12} /> {RESUME_DATA.phone}
              </span>
              <span>
                <Mail size={12} /> {RESUME_DATA.email}
              </span>
              <span>
                <MapPin size={12} /> {RESUME_DATA.location}
              </span>
            </div>
          </div>

          <div className="resume-tabs">
            <button
              type="button"
              className={`resume-tab-btn ${tab === 'summary' ? 'active' : ''}`}
              onClick={() => setTab('summary')}
            >
              Overview
            </button>
            <button
              type="button"
              className={`resume-tab-btn ${tab === 'pdf' ? 'active' : ''}`}
              onClick={() => setTab('pdf')}
            >
              PDF Preview
            </button>
          </div>
        </div>

        {tab === 'summary' ? (
          <div className="resume-body">
            <div className="resume-section">
              <div className="resume-section-label">Professional Summary</div>
              <p className="resume-text">{RESUME_DATA.summary}</p>
            </div>

            <div className="resume-section">
              <div className="resume-section-label">Technical Skills</div>
              <div className="resume-skills-grid">
                {RESUME_DATA.skills.map((item) => (
                  <div key={item.category} className="resume-skill-card">
                    <div className="resume-skill-cat">{item.category}</div>
                    <div className="resume-skill-val">{item.items}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="resume-two-col">
              <div className="resume-section">
                <div className="resume-section-label">Work &amp; Project Experience</div>
                {RESUME_DATA.experience.map((exp) => (
                  <div key={exp.title} style={{ marginBottom: 14 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{exp.title}</div>
                    <div style={{ fontSize: '0.78rem', color: '#9b968e', marginBottom: 6 }}>
                      {exp.meta}
                    </div>
                    <ul className="resume-bullets">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="resume-section">
                <div className="resume-section-label">Education</div>
                {RESUME_DATA.education.map((edu) => (
                  <div key={edu.degree} className="resume-edu-row">
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{edu.degree}</div>
                      {edu.school && (
                        <div style={{ fontSize: '0.78rem', color: '#9b968e', marginTop: 2 }}>
                          {edu.school}
                        </div>
                      )}
                    </div>
                    <span className="resume-edu-year">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="resume-pdf-frame-wrap">
            <iframe
              src="/Chaitanya_Kale_Resume.pdf#view=FitH"
              title="Chaitanya Bhanudas Kale Resume PDF"
              className="resume-pdf-iframe"
            />
          </div>
        )}

        <div className="resume-footer">
          <span style={{ fontSize: '0.78rem', color: '#8f8a80', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <FileText size={13} /> Chaitanya_Kale_Resume.pdf
          </span>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a
              href="/Chaitanya_Kale_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cookie-btn-ghost"
              style={{
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>Open PDF</span>
              <ExternalLink size={13} />
            </a>
            <a
              href="/Chaitanya_Kale_Resume.pdf"
              download="Chaitanya_Kale_Resume.pdf"
              className="cookie-btn-allow"
              style={{
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Download size={13} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
