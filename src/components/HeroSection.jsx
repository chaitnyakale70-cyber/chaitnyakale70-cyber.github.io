import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { ROLES } from '../data/portfolioData';
import PortraitReveal from './PortraitReveal';

export default function HeroSection({ onOpenHireModal, onSeeMyWork }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [peelingRole, setPeelingRole] = useState(null);
  const timerRef = useRef(null);

  const advanceRole = () => {
    setRoleIdx((prev) => {
      setPeelingRole(ROLES[prev]);
      return (prev + 1) % ROLES.length;
    });
  };

  useEffect(() => {
    timerRef.current = setInterval(() => {
      advanceRole();
    }, 2800);
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    if (!peelingRole) return;
    const t = setTimeout(() => setPeelingRole(null), 560);
    return () => clearTimeout(t);
  }, [peelingRole]);

  const handleManualFlip = () => {
    clearInterval(timerRef.current);
    advanceRole();
    timerRef.current = setInterval(() => {
      advanceRole();
    }, 2800);
  };

  const currentRole = ROLES[roleIdx];

  return (
    <section id="home-section" className="hero-section">
      <div className="hero-left">
        <div className="eyebrow-row">
          <span className="eyebrow-dot" />
          <span>Independent Freelancer</span>
        </div>

        <h1 className="hero-heading">Hi, I&apos;m Chaitn.</h1>
        <p className="hero-subheading">I am a</p>

        <div
          className="flip-pad-wrapper"
          onClick={handleManualFlip}
          role="button"
          tabIndex={0}
          aria-label={`Current role: ${currentRole.title}. Click to flip to next role.`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleManualFlip();
            }
          }}
        >
          <div className="spiral-rings" aria-hidden="true">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="spiral-ring" />
            ))}
          </div>

          <div className="flip-pad-stack">
            <div className="flip-page-face">
              <span className="flip-role-text">{currentRole.title}</span>
              <span className="flip-index">{currentRole.index}</span>
            </div>

            {peelingRole && (
              <div key={peelingRole.index} className="flip-falling-leaf" aria-hidden="true">
                <span className="flip-role-text">{peelingRole.title}</span>
                <span className="flip-index">{peelingRole.index}</span>
              </div>
            )}
          </div>
        </div>

        <div className="hero-actions">
          <button type="button" className="btn-hire" onClick={onOpenHireModal}>
            <span>Hire me</span>
            <span className="btn-hire-circle">
              <ArrowRight size={15} strokeWidth={2.2} />
            </span>
          </button>

          <button type="button" className="btn-secondary" onClick={onSeeMyWork}>
            See my work
          </button>
        </div>
      </div>

      <div className="hero-right">
        <div className="portrait-frame">
          <PortraitReveal alt="Chaitn portrait" />
        </div>
      </div>

      <div className="hero-footer-strip">
        <span>AVAILABLE FOR WORK</span>
        <button type="button" className="scroll-explore-btn" onClick={onSeeMyWork}>
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={13} />
        </button>
      </div>
    </section>
  );
}
