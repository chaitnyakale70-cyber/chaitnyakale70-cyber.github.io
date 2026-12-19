import React, { useState } from 'react';

export default function CookieBanner() {
  const [status, setStatus] = useState('open');
  const [showDetails, setShowDetails] = useState(false);

  if (status !== 'open') return null;

  return (
    <div className="cookie-pill" role="region" aria-label="Analytics consent">
      <div>
        <span>May I count your visit with Google Analytics? It sets cookies. </span>
        <button
          type="button"
          onClick={() => setShowDetails((d) => !d)}
          style={{
            background: 'none',
            border: 'none',
            color: '#fff',
            textDecoration: 'underline',
            fontFamily: 'inherit',
            fontSize: 'inherit',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          Details
        </button>
        {showDetails && (
          <div style={{ marginTop: 4, fontSize: '0.72rem', color: '#a5a097' }}>
            Anonymous page-view metrics only; no personal data is sold or shared.
          </div>
        )}
      </div>

      <div className="cookie-actions">
        <button
          type="button"
          className="cookie-btn-ghost"
          onClick={() => setStatus('declined')}
        >
          No thanks
        </button>
        <button
          type="button"
          className="cookie-btn-allow"
          onClick={() => setStatus('allowed')}
        >
          Allow
        </button>
      </div>
    </div>
  );
}
