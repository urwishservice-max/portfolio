import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { IntroOverlay } from './components/IntroOverlay';
import { StoryCanvas } from './components/StoryCanvas';
import { StoryHud } from './components/StoryHud';
import { StorySections } from './components/StorySections';
import { StudioGallery } from './components/StudioGallery';
import { ME, SECTIONS } from './data/portfolioData';

export default function App() {
  const still = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const [isGalleryOpen, setIsGalleryOpen] = useState(
    () => window.location.hash === '#gallery'
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeIndices, setActiveIndices] = useState(() => new Set([0]));

  const mainRef = useRef(null);
  const goalRef = useRef(0);
  const subRef = useRef(null);
  const tcRef = useRef(null);
  const tapeRef = useRef(null);
  const barRef = useRef(null);
  const autoplayBtnRef = useRef(null);
  const autoRafRef = useRef(0);
  const isPlayingRef = useRef(false);

  const stopAutoplay = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    if (autoRafRef.current) {
      cancelAnimationFrame(autoRafRef.current);
      autoRafRef.current = 0;
    }
  }, []);

  const toggleAutoplay = useCallback(() => {
    if (isPlayingRef.current) {
      stopAutoplay();
      return;
    }
    isPlayingRef.current = true;
    setIsPlaying(true);
    let last = 0;
    let y = window.scrollY;
    const step = (ms) => {
      if (!isPlayingRef.current) return;
      if (last) y += ((ms - last) / 1000) * window.innerHeight * 0.45;
      last = ms;
      window.scrollTo({ top: y, behavior: 'instant' });
      if (y < document.body.scrollHeight - window.innerHeight) {
        autoRafRef.current = requestAnimationFrame(step);
      } else {
        stopAutoplay();
      }
    };
    autoRafRef.current = requestAnimationFrame(step);
  }, [stopAutoplay]);

  useEffect(() => {
    const onHashChange = () => {
      const open = window.location.hash === '#gallery';
      setIsGalleryOpen(open);
      document.body.style.overflow = open ? 'hidden' : '';
      stopAutoplay();
    };
    onHashChange();
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      document.body.style.overflow = '';
    };
  }, [stopAutoplay]);

  useEffect(() => {
    const cancelOnInput = (e) => {
      if (e.target !== autoplayBtnRef.current) stopAutoplay();
    };
    const events = ['wheel', 'touchstart', 'keydown'];
    events.forEach((n) =>
      window.addEventListener(n, cancelOnInput, { passive: true })
    );
    return () => {
      events.forEach((n) => window.removeEventListener(n, cancelOnInput));
    };
  }, [stopAutoplay]);

  useEffect(() => {
    const N = SECTIONS.length;
    const onScroll = () => {
      const m = mainRef.current;
      if (!m || !m.firstElementChild) return;
      const h = m.firstElementChild.offsetHeight || 1;
      goalRef.current = Math.min(
        N - 1,
        Math.max(0, (window.scrollY - m.offsetTop) / h)
      );

      const nextActive = new Set();
      Array.from(m.children).forEach((sec, idx) => {
        const r = sec.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5) {
          nextActive.add(idx);
        }
      });

      setActiveIndices((prev) => {
        if (
          prev.size === nextActive.size &&
          [...prev].every((v) => nextActive.has(v))
        ) {
          return prev;
        }
        return nextActive;
      });

      if (barRef.current) {
        const maxScroll = Math.max(
          1,
          document.body.scrollHeight - window.innerHeight
        );
        barRef.current.style.transform = `scaleX(${window.scrollY / maxScroll})`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <IntroOverlay />
      <StoryCanvas
        goalRef={goalRef}
        isGalleryOpen={isGalleryOpen}
        still={still}
        subRef={subRef}
        tcRef={tcRef}
        tapeRef={tapeRef}
      />
      <Header name={ME.name} />
      <StoryHud
        subRef={subRef}
        tcRef={tcRef}
        tapeRef={tapeRef}
        barRef={barRef}
        isPlaying={isPlaying}
        onToggleAutoplay={toggleAutoplay}
        autoplayBtnRef={autoplayBtnRef}
      />
      <StudioGallery isOpen={isGalleryOpen} still={still} />
      <StorySections mainRef={mainRef} activeIndices={activeIndices} />
    </>
  );
}
