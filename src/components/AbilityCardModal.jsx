import React from 'react';
import { Sparkles, X } from 'lucide-react';
import { ABILITY_CARD_DATA } from '../data/portfolioData';

export default function AbilityCardModal({ onClose, onHire }) {
  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="hire-modal"
        style={{
          width: 'min(440px, 100%)',
          background: 'linear-gradient(155deg, #21201e 0%, #141312 100%)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header-row">
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.7rem',
              letterSpacing: '0.12em',
              color: '#9b968e',
            }}
          >
            {ABILITY_CARD_DATA.edition}
          </span>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close ability card"
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '10px 0 20px' }}>
          <div
            aria-hidden="true"
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: '#2a2825',
              border: '1px solid rgba(255,255,255,0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1.25rem',
              color: '#f4f1ea',
            }}
          >
            C
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>{ABILITY_CARD_DATA.name}</div>
            <div style={{ fontSize: '0.82rem', color: '#9b968e' }}>{ABILITY_CARD_DATA.handle}</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 13, marginBottom: 20 }}>
          {ABILITY_CARD_DATA.disciplines.map((d) => (
            <div key={d.label}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.83rem',
                  marginBottom: 5,
                }}
              >
                <span style={{ fontWeight: 700 }}>{d.label}</span>
                <span style={{ color: '#9b968e', fontSize: '0.75rem' }}>{d.stack}</span>
              </div>
              <div
                style={{
                  height: 6,
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.09)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${d.level}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: 'linear-gradient(90deg, #9b968e, #f4f1ea)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="tag-row" style={{ marginBottom: 20 }}>
          {ABILITY_CARD_DATA.traits.map((trait) => (
            <span key={trait} className="chip-tag">
              {trait}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onHire}
          className="cookie-btn-allow"
          style={{
            width: '100%',
            padding: '12px 18px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontSize: '0.88rem',
          }}
        >
          <Sparkles size={15} />
          <span>Start a project together</span>
        </button>
      </div>
    </div>
  );
}
