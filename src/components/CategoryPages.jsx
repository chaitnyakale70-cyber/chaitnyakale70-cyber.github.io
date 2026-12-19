import React, { useState } from 'react';
import { ArrowLeft, Download, ExternalLink, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { RESUME_DATA } from '../data/portfolioData';
import {
  EducationObjectiveMockup,
  ErpSummaryMockup,
  SecondaryWebMockup,
  StudioDisplayMockup,
  TabletMockup,
} from './Mockups';

export default function CategoryPage({ categoryId, onBackToDoors }) {
  const [resumeTab, setResumeTab] = useState('summary');
  return (
    <div className="category-page">
      <div className="category-shell">
        {categoryId === 'web-developer' && (
          <>
            <h1 className="category-title">Web Development</h1>
            <p className="category-lead">
              Websites, landing pages and interactive tools, built end to end: from layout and
              interaction to responsive front-end, SEO and launch.
            </p>

            <div className="showcase-card">
              <div>
                <div className="showcase-eyebrow">WEBSITE BUILD</div>
                <h2 className="showcase-name">Sundown Studio</h2>
                <div className="showcase-tagline">Studio website</div>
                <p className="showcase-desc">
                  An editorial website for a multi-disciplinary studio that creates spaces and
                  experiences: oversized type, a soft red glow that follows the story and a
                  project list that reveals imagery on hover.
                </p>
                <div className="tag-row">
                  <span className="chip-tag">Design &amp; build</span>
                  <span className="chip-tag">Motion</span>
                  <span className="chip-tag">Hover interactions</span>
                </div>
                <div className="recording-badge">Screen recording of the build</div>
              </div>
              <StudioDisplayMockup />
            </div>

            <div className="showcase-card">
              <div>
                <div className="showcase-eyebrow">INTERACTIVE PORTFOLIO</div>
                <h2 className="showcase-name">Architectural Doors</h2>
                <div className="showcase-tagline">Interactive web experience</div>
                <p className="showcase-desc">
                  A tactile multi-room portfolio built around physical metaphors: a pull-cord
                  theme switch, spiral-bound role flip cards, 3D opening doors and a scroll-synced
                  career timeline.
                </p>
                <div className="tag-row">
                  <span className="chip-tag">React &amp; CSS 3D</span>
                  <span className="chip-tag">Scroll choreography</span>
                  <span className="chip-tag">Responsive</span>
                </div>
                <div className="recording-badge">Live interactive build</div>
              </div>
              <SecondaryWebMockup />
            </div>
          </>
        )}

        {categoryId === 'professional-summary' && (
          <>
            <h1 className="category-title">Professional Summary</h1>
            <p className="category-lead">
              Third-year B.Sc. Information Technology student with 1 year of work experience in
              store and inventory operations. Foundational knowledge of web development and
              computer networking, including LAN/WAN, IP configuration, Wi-Fi and router
              troubleshooting, and Windows network settings.
            </p>

            <div className="showcase-card">
              <div>
                <div className="showcase-eyebrow">WORK &amp; PROJECT EXPERIENCE</div>
                <h2 className="showcase-name">SMTAUTO Store &amp; Inventory ERP</h2>
                <div className="showcase-tagline">
                  1 year experience · Inventory, Inward/Outward &amp; ERP Operations
                </div>
                <p className="showcase-desc">
                  Handled day-to-day store and inventory-related activities, material inward and
                  outward processes, and stock records. Gained practical exposure to a web-based
                  ERP workflow, database-backed record management, and Microsoft Excel data
                  management.
                </p>
                <div className="tag-row">
                  <span className="chip-tag">HTML · CSS · JS</span>
                  <span className="chip-tag">Python · C · C++</span>
                  <span className="chip-tag">SQL · PostgreSQL · MongoDB</span>
                  <span className="chip-tag">ERP &amp; Excel</span>
                </div>
                <div className="recording-badge">Technical stack &amp; SMTAUTO experience</div>
              </div>
              <ErpSummaryMockup />
            </div>

            <div className="showcase-card">
              <div>
                <div className="showcase-eyebrow">EDUCATION &amp; CAREER OBJECTIVE</div>
                <h2 className="showcase-name">B.Sc. Information Technology</h2>
                <div className="showcase-tagline">
                  MAEER&apos;s MIT Arts, Commerce and Science College, Alandi, Pune
                </div>
                <p className="showcase-desc">
                  To begin or grow a career in IT support, computer networking, or web development,
                  while applying my technical knowledge, troubleshooting ability, and workplace
                  experience.
                </p>
                <div className="tag-row">
                  <span className="chip-tag">Third Year – Pursuing</span>
                  <span className="chip-tag">HSC (2024) · 76%</span>
                  <span className="chip-tag">SSC (2022) · 70%</span>
                </div>
                <div className="recording-badge">Chaitanya Bhanudas Kale · Maharashtra, India</div>
              </div>
              <EducationObjectiveMockup />
            </div>
          </>
        )}

        {categoryId === 'it-support' && (
          <>
            <h1 className="category-title">IT Support</h1>
            <p className="category-lead">
              Reliable hardware, network and workstation support — from endpoint provisioning and
              OS troubleshooting to helpdesk ticketing and zero-downtime team onboarding.
            </p>

            <div className="showcase-card">
              <div>
                <div className="showcase-eyebrow">HELPDESK &amp; INFRASTRUCTURE</div>
                <h2 className="showcase-name">DeskOps Console</h2>
                <div className="showcase-tagline">IT ticketing · endpoint &amp; network support</div>
                <p className="showcase-desc">
                  A centralized IT operations workspace for triaging support tickets, monitoring
                  workstation health, provisioning user accounts, and resolving VPN or hardware
                  issues fast. Built around clear SLAs, automated diagnostics and remote support.
                </p>
                <div className="tag-row">
                  <span className="chip-tag">Troubleshooting</span>
                  <span className="chip-tag">Networking &amp; VPN</span>
                  <span className="chip-tag">Active Directory</span>
                </div>
                <div className="recording-badge">Live support console preview</div>
              </div>
              <TabletMockup />
            </div>
          </>
        )}

        {categoryId === 'resume' && (
          <>
            <h1 className="category-title">Resume</h1>
            <p className="category-lead">
              {RESUME_DATA.fullName} — {RESUME_DATA.headline}. Preview the structured CV or view
              and download the original PDF below.
            </p>

            <div className="showcase-card" style={{ gridTemplateColumns: '1fr', gap: 24 }}>
              <div className="resume-head">
                <div>
                  <h2 style={{ margin: '0 0 4px', fontSize: '1.55rem', fontWeight: 800 }}>
                    {RESUME_DATA.fullName}
                  </h2>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#b4afa6' }}>
                    {RESUME_DATA.headline}
                  </p>
                  <div className="resume-contact-row">
                    <span>
                      <Phone size={13} /> {RESUME_DATA.phone}
                    </span>
                    <span>
                      <Mail size={13} /> {RESUME_DATA.email}
                    </span>
                    <span>
                      <MapPin size={13} /> {RESUME_DATA.location}
                    </span>
                  </div>
                </div>

                <div className="resume-tabs">
                  <button
                    type="button"
                    className={`resume-tab-btn ${resumeTab === 'summary' ? 'active' : ''}`}
                    onClick={() => setResumeTab('summary')}
                  >
                    Overview
                  </button>
                  <button
                    type="button"
                    className={`resume-tab-btn ${resumeTab === 'pdf' ? 'active' : ''}`}
                    onClick={() => setResumeTab('pdf')}
                  >
                    PDF Preview
                  </button>
                </div>
              </div>

              {resumeTab === 'summary' ? (
                <div className="resume-body" style={{ overflow: 'visible', padding: 0 }}>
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
                          <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{exp.title}</div>
                          <div style={{ fontSize: '0.8rem', color: '#9b968e', marginBottom: 6 }}>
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
                            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{edu.degree}</div>
                            {edu.school && (
                              <div style={{ fontSize: '0.8rem', color: '#9b968e', marginTop: 2 }}>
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
                <div className="resume-pdf-frame-wrap" style={{ height: '72vh', marginTop: 0 }}>
                  <iframe
                    src="/Chaitanya_Kale_Resume.pdf#view=FitH"
                    title="Chaitanya Bhanudas Kale Resume PDF"
                    className="resume-pdf-iframe"
                  />
                </div>
              )}

              <div className="resume-footer" style={{ marginTop: 4 }}>
                <span
                  style={{
                    fontSize: '0.8rem',
                    color: '#8f8a80',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <FileText size={14} /> Chaitanya_Kale_Resume.pdf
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
          </>
        )}
      </div>

      <button type="button" className="back-doors-btn" onClick={onBackToDoors}>
        <ArrowLeft size={15} />
        <span>Back to the doors</span>
      </button>
    </div>
  );
}
