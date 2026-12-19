import React, { useEffect, useState } from 'react';

function formatLocalTime(now, compactDate) {
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const suffix = hours >= 12 ? 'pm' : 'am';
  hours = hours % 12 || 12;
  const day = now.getDate();
  const month = now.toLocaleString('en-US', {
    month: compactDate ? 'short' : 'long',
  });
  const year = now.getFullYear();

  return {
    timeStr: `${hours}:${minutes}${suffix}`,
    dateStr: compactDate ? `${day} ${month}` : `${day} ${month}, ${year}`,
  };
}

export default function Navbar({
  activeRoute,
  scrolled,
  compactDate,
  onNavigateHome,
  onOpenDoorCategory,
  onNavigateStory,
  onOpenHireModal,
}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  const { timeStr, dateStr } = formatLocalTime(now, compactDate);

  const items = [
    { id: 'home', label: 'Home', action: onNavigateHome },
    {
      id: 'web-developer',
      label: 'Web Development',
      action: () => onOpenDoorCategory('web-developer'),
    },
    {
      id: 'professional-summary',
      label: 'Professional Summary',
      action: () => onOpenDoorCategory('professional-summary'),
    },
    {
      id: 'it-support',
      label: 'IT Support',
      action: () => onOpenDoorCategory('it-support'),
    },
    { id: 'my-story', label: 'My story', action: onNavigateStory },
    { id: 'contact', label: 'Contact', action: onOpenHireModal },
  ];

  return (
    <header className={`top-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <nav className="nav-links" aria-label="Primary navigation">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activeRoute === item.id ? 'active' : ''}`}
              onClick={item.action}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="time-pill" aria-label="Local time">
          <span>Local time</span>
          <strong>{timeStr}</strong>
          <span>•</span>
          <span>{dateStr}</span>
        </div>
      </div>
    </header>
  );
}
