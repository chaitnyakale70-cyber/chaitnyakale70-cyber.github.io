import React, { useEffect, useRef, useState } from 'react';
import { FileText, History } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data/portfolioData';

export default function StorySection({ onOpenResume }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-idx'));
            if (!Number.isNaN(idx)) {
              setActiveIdx(idx);
            }
          }
        });
      },
      {
        rootMargin: '-32% 0px -45% 0px',
        threshold: 0.1,
      }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const current = TIMELINE_ITEMS[activeIdx] || TIMELINE_ITEMS[0];
  const progressPct = ((activeIdx + 1) / TIMELINE_ITEMS.length) * 100;

  return (
    <section id="story-section" className="story-section">
      <div className="story-radial-bg" aria-hidden="true" />

      <div className="story-grid">
        <div className="story-sticky">
          <svg
            className="story-rings-svg"
            viewBox="0 0 500 500"
            fill="none"
            aria-hidden="true"
          >
            {[75, 118, 160, 205, 244].map((r, i) => (
              <circle
                key={r}
                cx="250"
                cy="250"
                r={r}
                stroke="currentColor"
                strokeWidth="0.9"
                strokeDasharray={i % 2 === 0 ? '3 6' : '1 9'}
              />
            ))}
            <line x1="250" y1="0" x2="250" y2="500" stroke="currentColor" strokeWidth="0.6" />
            <line x1="0" y1="250" x2="500" y2="250" stroke="currentColor" strokeWidth="0.6" />
          </svg>

          <div className="eyebrow-row">
            <span className="eyebrow-dot" />
            <span>My story</span>
          </div>

          <h2 className="story-title">Let&apos;s go back in time.</h2>
          <div className="story-year">{current.year}</div>
          <div className="story-range-label">{current.range}</div>

          <div className="story-progress-row">
            <History size={15} />
            <span>{current.counter}</span>
            <div className="story-progress-track">
              <div className="story-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <button
            type="button"
            className="btn-secondary"
            onClick={onOpenResume}
            style={{ marginTop: 26, gap: 8 }}
          >
            <FileText size={15} />
            <span>View / Download Resume</span>
          </button>
        </div>

        <div className="timeline-list">
          {TIMELINE_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              data-idx={idx}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={`timeline-item ${activeIdx === idx ? 'active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <span className="timeline-node" aria-hidden="true" />
              <div className="timeline-date">{item.range}</div>
              <h3 className="timeline-role">{item.role}</h3>
              <p className="timeline-company">{item.company}</p>
              <ul className="timeline-bullets">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
