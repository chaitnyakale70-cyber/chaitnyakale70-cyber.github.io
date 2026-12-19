import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { HIRE_STEPS } from '../data/portfolioData';

export default function HireModal({ onClose }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [contact, setContact] = useState({ name: '', email: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const currentStep = HIRE_STEPS[stepIdx];
  const progressPct = ((stepIdx + 1) / HIRE_STEPS.length) * 100;

  const canContinue =
    currentStep.type === 'contact'
      ? contact.name.trim().length > 0 && contact.email.trim().includes('@')
      : Boolean(answers[currentStep.id]);

  const handleNext = () => {
    if (stepIdx < HIRE_STEPS.length - 1) {
      setStepIdx((s) => s + 1);
    } else {
      setSubmitted(true);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="hire-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-row">
          <div className="eyebrow-row" style={{ marginBottom: 0, color: '#9b968e' }}>
            <span className="eyebrow-dot" />
            <span>Hire me</span>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {!submitted ? (
          <>
            <h2 style={{ margin: '0 0 6px', fontSize: '1.55rem', fontWeight: 800 }}>
              Tell me what you need built.
            </h2>
            <p style={{ margin: 0, fontSize: '0.82rem', color: '#9b968e' }}>
              Five quick questions. Projects start at{' '}
              <strong style={{ color: '#f4f1ea' }}>₹45,000</strong>.
            </p>

            <div className="hire-progress-bar">
              <span>
                {stepIdx + 1} of {HIRE_STEPS.length}
              </span>
              <div className="hire-progress-track">
                <div className="hire-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>
              {currentStep.question}
            </div>

            {currentStep.type === 'single' ? (
              <div>
                {currentStep.options.map((opt) => {
                  const selected = answers[currentStep.id] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`hire-option ${selected ? 'selected' : ''}`}
                      onClick={() => setAnswers((prev) => ({ ...prev, [currentStep.id]: opt }))}
                    >
                      <span className="hire-radio" />
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <input
                  type="text"
                  placeholder="Your name"
                  value={contact.name}
                  onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 11,
                    border: '1px solid rgba(255,255,255,0.14)',
                    background: 'rgba(255,255,255,0.04)',
                    color: '#f4f1ea',
                    fontFamily: 'inherit',
                    fontSize: '0.875rem',
                  }}
                />
                <input
                  type="email"
                  placeholder="Email address"
                  value={contact.email}
                  onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 11,
                    border: '1px solid rgba(255,255,255,0.14)',
                    background: 'rgba(255,255,255,0.04)',
                    color: '#f4f1ea',
                    fontFamily: 'inherit',
                    fontSize: '0.875rem',
                  }}
                />
                <textarea
                  rows={3}
                  placeholder="Optional: link or brief note about your project"
                  value={contact.notes}
                  onChange={(e) => setContact((c) => ({ ...c, notes: e.target.value }))}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 11,
                    border: '1px solid rgba(255,255,255,0.14)',
                    background: 'rgba(255,255,255,0.04)',
                    color: '#f4f1ea',
                    fontFamily: 'inherit',
                    fontSize: '0.875rem',
                    resize: 'vertical',
                  }}
                />
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 22,
              }}
            >
              <span style={{ fontSize: '0.78rem', color: '#8f8a80' }}>
                {stepIdx > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStepIdx((s) => s - 1)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#c7c2b9',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      fontSize: '0.8rem',
                      padding: 0,
                      textDecoration: 'underline',
                    }}
                  >
                    ← Previous step
                  </button>
                ) : (
                  'I reply within one business day.'
                )}
              </span>

              <button
                type="button"
                disabled={!canContinue}
                onClick={handleNext}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '6px 6px 6px 18px',
                  borderRadius: 999,
                  border: 'none',
                  background: canContinue ? '#f4f1ea' : 'rgba(244,241,234,0.35)',
                  color: '#161514',
                  fontFamily: 'inherit',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  cursor: canContinue ? 'pointer' : 'not-allowed',
                }}
              >
                <span>{stepIdx === HIRE_STEPS.length - 1 ? 'Send brief' : 'Next'}</span>
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: '#161514',
                    color: '#f4f1ea',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ArrowUpRight size={14} />
                </span>
              </button>
            </div>
          </>
        ) : (
          <div style={{ padding: '18px 0 8px' }}>
            <CheckCircle2 size={38} color="#6fb268" style={{ marginBottom: 14 }} />
            <h2 style={{ margin: '0 0 8px', fontSize: '1.5rem', fontWeight: 800 }}>
              Brief received, {contact.name}.
            </h2>
            <p style={{ margin: '0 0 20px', fontSize: '0.9rem', color: '#aba69e', lineHeight: 1.55 }}>
              Thanks for reaching out about <strong>{answers.need}</strong> ({answers.budget}). I
              will reply to <strong>{contact.email}</strong> within one business day.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="cookie-btn-allow"
              style={{ padding: '10px 22px' }}
            >
              Back to portfolio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
