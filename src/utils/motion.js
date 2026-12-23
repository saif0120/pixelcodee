import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export const EASE_OUT = [0.22, 1, 0.36, 1];

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

// Pointer-driven and scroll-linked effects run only for a mouse/trackpad
// user who has not asked for reduced motion.
export function useRichMotion() {
  const reduce = useReducedMotion();
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  return fine && !reduce;
}

// The intro loader plays once per browser session. Entrance animations wait
// for it so they are not spent behind the overlay.
function shouldShowIntro() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !window.sessionStorage.getItem('pc-intro');
  } catch {
    return false;
  }
}
export const SHOW_INTRO = shouldShowIntro();
export const INTRO_MS = 900;
let introDone = !SHOW_INTRO;
export const finishIntro = () => {
  introDone = true;
  try {
    window.sessionStorage.setItem('pc-intro', '1');
  } catch {
    /* storage blocked: the intro simply plays again next load */
  }
};
export const introDelay = () => (introDone ? 0 : INTRO_MS / 1000);
