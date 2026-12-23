import { useEffect } from 'react';
import { useRichMotion } from '../utils/motion';

// One delegated listener that gives every card a cursor-following highlight.
const TARGETS = '.card, .project-card, .path-card, .stats';

export default function SpotlightFX() {
  const rich = useRichMotion();
  useEffect(() => {
    if (!rich) return;
    document.documentElement.classList.add('has-spotlight');
    let frame = 0;
    const onMove = (e) => {
      const el = e.target.closest?.(TARGETS);
      if (!el) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove('has-spotlight');
    };
  }, [rich]);
  return null;
}
