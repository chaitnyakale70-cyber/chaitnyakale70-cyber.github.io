import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import AnimatedBackdrop from './components/AnimatedBackdrop';
import PullCord from './components/PullCord';
import HeroSection from './components/HeroSection';
import DoorsSection from './components/DoorsSection';
import StorySection from './components/StorySection';
import CategoryPage from './components/CategoryPages';
import HireModal from './components/HireModal';
import AbilityCardModal from './components/AbilityCardModal';
import ResumeModal from './components/ResumeModal';
import CookieBanner from './components/CookieBanner';
import { DOORS } from './data/portfolioData';

const CATEGORY_MAP = {
  'web-developer': { title: 'Web Development — Chaitanya Kale', path: '/web-developer/' },
  'professional-summary': {
    title: 'Professional Summary — Chaitanya Kale',
    path: '/professional-summary/',
  },
  'it-support': { title: 'IT Support — Chaitanya Kale', path: '/it-support/' },
  resume: { title: 'Resume — Chaitanya Kale', path: '/resume/' },
};

function parseRouteFromPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/home';
  const match = DOORS.find((d) => d.path.replace(/\/+$/, '') === clean);
  if (match) return { view: 'category', categoryId: match.id, navId: match.id };
  if (clean === '/work') return { view: 'main', section: 'work', navId: 'home' };
  if (clean === '/my-story') return { view: 'main', section: 'my-story', navId: 'my-story' };
  return { view: 'main', section: 'home', navId: 'home' };
}

export default function App() {
  const initial = parseRouteFromPath(window.location.pathname);

  const [theme, setTheme] = useState('light');
  const [view, setView] = useState(initial.view);
  const [categoryId, setCategoryId] = useState(initial.categoryId || null);
  const [activeNav, setActiveNav] = useState(initial.navId);
  const [openingDoorId, setOpeningDoorId] = useState(null);
  const [doorPoseInstant, setDoorPoseInstant] = useState(false);
  const [portalDark, setPortalDark] = useState(false);
  const [modalMode, setModalMode] = useState(null); // 'hire' | 'ability' | null
  const [scrolled, setScrolled] = useState(false);
  const exitingRef = useRef(false);
  const enteredCategoryAtRef = useRef(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (view === 'category' && categoryId && CATEGORY_MAP[categoryId]) {
      document.title = CATEGORY_MAP[categoryId].title;
    } else {
      document.title = 'Chaitanya Kale — Portfolio';
    }
  }, [view, categoryId]);

  // Sync browser back/forward
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseRouteFromPath(window.location.pathname);
      setView(parsed.view);
      setCategoryId(parsed.categoryId || null);
      setActiveNav(parsed.navId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Scroll spy for main page sections (/home, /work, /my-story)
  useEffect(() => {
    if (view !== 'main') return;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const workEl = document.getElementById('work-section');
      const storyEl = document.getElementById('story-section');
      if (!workEl || !storyEl) return;

      const workTop = workEl.offsetTop - 220;
      const storyTop = storyEl.offsetTop - 220;

      if (y >= storyTop) {
        setActiveNav('my-story');
        if (!openingDoorId && window.location.pathname !== '/my-story') {
          window.history.replaceState(null, '', '/my-story');
        }
      } else if (y >= workTop) {
        setActiveNav('home');
        if (!openingDoorId && window.location.pathname !== '/work') {
          window.history.replaceState(null, '', '/work');
        }
      } else {
        setActiveNav('home');
        if (!openingDoorId && window.location.pathname !== '/home') {
          window.history.replaceState(null, '', '/home');
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [view, openingDoorId]);

  const scrollToSection = (id, urlPath) => {
    if (view !== 'main') {
      setView('main');
      setCategoryId(null);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    if (urlPath) {
      window.history.pushState(null, '', urlPath);
    }
  };

  const handleOpenDoorCategory = (doorId) => {
    if (openingDoorId) return;

    const triggerDoorSequence = () => {
      window.history.pushState(null, '', '/work');
      setOpeningDoorId(doorId);

      setTimeout(() => {
        setPortalDark(true);
      }, 520);

      setTimeout(() => {
        const meta = CATEGORY_MAP[doorId];
        setView('category');
        setCategoryId(doorId);
        setActiveNav(doorId);
        if (meta) {
          window.history.pushState(null, '', meta.path);
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
        setOpeningDoorId(null);
        enteredCategoryAtRef.current = Date.now();
        setTimeout(() => setPortalDark(false), 180);
      }, 920);
    };

    if (view !== 'main') {
      setView('main');
      setCategoryId(null);
      setTimeout(() => {
        const workEl = document.getElementById('work-section');
        if (workEl) workEl.scrollIntoView({ behavior: 'smooth' });
        setTimeout(triggerDoorSequence, 320);
      }, 60);
      return;
    }

    const workEl = document.getElementById('work-section');
    const dist = workEl ? Math.abs(window.scrollY - workEl.offsetTop) : 0;
    if (dist > 140 && workEl) {
      workEl.scrollIntoView({ behavior: 'smooth' });
      setTimeout(triggerDoorSequence, 420);
    } else {
      triggerDoorSequence();
    }
  };

  const handleBackToDoors = useCallback(() => {
    if (exitingRef.current || view !== 'category') return;
    exitingRef.current = true;
    const exitingDoor = categoryId;

    setPortalDark(true);
    setTimeout(() => {
      setDoorPoseInstant(true);
      setOpeningDoorId(exitingDoor);
      setView('main');
      setCategoryId(null);
      setActiveNav('home');
      window.history.pushState(null, '', '/work');

      requestAnimationFrame(() => {
        const workEl = document.getElementById('work-section');
        if (workEl) {
          window.scrollTo({ top: workEl.offsetTop, behavior: 'instant' });
        }

        setTimeout(() => {
          setDoorPoseInstant(false);
          setPortalDark(false);
          setOpeningDoorId(null);
          setTimeout(() => {
            exitingRef.current = false;
          }, 850);
        }, 45);
      });
    }, 240);
  }, [categoryId, view]);

  // Scroll UP at top of category page -> exit smoothly back out through the door
  useEffect(() => {
    if (view !== 'category' || modalMode) return;

    let upAccum = 0;
    let resetTimer = null;
    let touchStartY = null;

    const onWheel = (e) => {
      if (exitingRef.current) return;
      if (Date.now() - enteredCategoryAtRef.current < 650) return;

      if (window.scrollY <= 2 && e.deltaY < 0) {
        upAccum += e.deltaY;
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          upAccum = 0;
        }, 320);

        if (upAccum <= -40) {
          upAccum = 0;
          handleBackToDoors();
        }
      } else {
        upAccum = 0;
      }
    };

    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e) => {
      if (exitingRef.current || touchStartY === null) return;
      if (Date.now() - enteredCategoryAtRef.current < 650) return;
      if (window.scrollY <= 2 && e.touches[0].clientY - touchStartY > 48) {
        touchStartY = null;
        handleBackToDoors();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      clearTimeout(resetTimer);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [view, modalMode, handleBackToDoors]);

  const handleOpenModal = (mode) => {
    if (mode === 'ability') {
      setModalMode('ability');
    } else {
      setModalMode('hire');
    }
  };

  return (
    <div className="app-shell">
      <AnimatedBackdrop theme={theme} />

      <Navbar
        activeRoute={activeNav}
        scrolled={scrolled || view === 'category'}
        compactDate={view === 'category'}
        onNavigateHome={() => {
          setActiveNav('home');
          scrollToSection('home-section', '/home');
        }}
        onOpenDoorCategory={handleOpenDoorCategory}
        onNavigateStory={() => {
          setActiveNav('my-story');
          scrollToSection('story-section', '/my-story');
        }}
        onOpenHireModal={() => setModalMode('hire')}
      />

      {view === 'main' && (
        <PullCord
          theme={theme}
          onToggle={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        />
      )}

      {view === 'main' ? (
        <main>
          <HeroSection
            onOpenHireModal={(arg) => handleOpenModal(arg)}
            onSeeMyWork={() => scrollToSection('work-section', '/work')}
          />
          <DoorsSection
            openingDoorId={openingDoorId}
            instantPose={doorPoseInstant}
            onSelectDoor={handleOpenDoorCategory}
          />
          <StorySection onOpenResume={() => handleOpenDoorCategory('resume')} />
        </main>
      ) : (
        <CategoryPage categoryId={categoryId} onBackToDoors={handleBackToDoors} />
      )}

      <div className={`door-zoom-portal ${portalDark ? 'active' : ''}`} aria-hidden="true" />

      {view === 'main' && scrolled && (
        <button
          type="button"
          className="scroll-top-btn"
          aria-label="Scroll to top"
          onClick={() => scrollToSection('home-section', '/home')}
        >
          <ArrowUp size={18} />
        </button>
      )}

      <CookieBanner />

      {modalMode === 'hire' && <HireModal onClose={() => setModalMode(null)} />}
      {modalMode === 'ability' && (
        <AbilityCardModal
          onClose={() => setModalMode(null)}
          onHire={() => setModalMode('hire')}
        />
      )}
      {modalMode === 'resume' && <ResumeModal onClose={() => setModalMode(null)} />}
    </div>
  );
}
