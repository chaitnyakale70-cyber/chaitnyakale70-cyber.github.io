import React from 'react';
import { DOORS } from '../data/portfolioData';

export default function DoorsSection({ openingDoorId, instantPose = false, onSelectDoor }) {
  const activeDoorIdx = DOORS.findIndex((d) => d.id === openingDoorId);
  const centerIdx = (DOORS.length - 1) / 2;

  const stageStyle = {
    ...(activeDoorIdx >= 0
      ? {
          transform: `scale(3.1) translateX(${(centerIdx - activeDoorIdx) * 18}%) translateY(6%)`,
        }
      : {}),
    ...(instantPose ? { transition: 'none' } : {}),
  };

  return (
    <section id="work-section" className="doors-section">
      <div className="doors-top-meta">
        <span>AVAILABLE FOR WORK</span>
        <span>REMOTE-FIRST, WORLDWIDE</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

      <h2 className="doors-heading">Magic happens behind the doors</h2>

      <div className={`doors-stage ${instantPose ? 'instant-pose' : ''}`} style={stageStyle}>
        {DOORS.map((door) => {
          const isOpening = openingDoorId === door.id;
          return (
            <div
              key={door.id}
              className={`door-frame ${isOpening ? 'opening' : ''}`}
              onClick={() => onSelectDoor(door.id)}
              role="button"
              tabIndex={0}
              aria-label={`Open ${door.navLabel} door`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectDoor(door.id);
                }
              }}
            >
              <div className="door-interior">
                <div
                  className="door-leaf"
                  style={{ '--door-color': door.color }}
                >
                  <div className="door-plate">
                    <div>{door.plateLine1}</div>
                    {door.plateLine2 && <div>{door.plateLine2}</div>}
                  </div>

                  <div className="door-handle-wrap" aria-hidden="true">
                    <div className="door-handle" />
                    <div className="door-keyhole" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
