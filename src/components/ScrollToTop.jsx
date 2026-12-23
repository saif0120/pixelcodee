import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Scroll handling for route changes:
//  - new navigation  -> top (or the #hash target)
//  - back / forward  -> the position the visitor left
const positions = new Map();
let frame = 0;

export function scrollToTarget(target, { immediate = false, offset = 0 } = {}) {
  // Elements become a number first: given an element, Lenis would add the page's
  // scroll-padding on top of the offset.
  const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY + offset;
  if (window.__lenis) {
    window.__lenis.resize();
    window.__lenis.scrollTo(top, { immediate, force: true });
    return;
  }
  window.scrollTo({ top, behavior: 'auto' });
}

function settle(y, hash) {
  cancelAnimationFrame(frame);
  const started = performance.now();
  const attempt = () => {
    const waited = performance.now() - started;
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) return scrollToTarget(el, { immediate: true, offset: -140 });
    } else {
      // A lazy page may still be loading: wait until it is tall enough.
      const reachable = document.documentElement.scrollHeight - window.innerHeight;
      if (y === 0 || reachable >= y || waited > 1500) return scrollToTarget(y, { immediate: true });
    }
    if (waited <= 1500) frame = requestAnimationFrame(attempt);
  };
  attempt();
}

export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const current = useRef({ pathname, key });

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    if (hash) settle(0, hash);
    // Remember the position continuously: once the next page renders it is too late.
    const remember = () => positions.set(current.current.key, window.scrollY);
    window.addEventListener('scroll', remember, { passive: true });
    return () => {
      window.removeEventListener('scroll', remember);
      cancelAnimationFrame(frame);
    };
  }, []);

  useLayoutEffect(() => {
    const last = current.current;
    if (last.key === key) return;
    current.current = { pathname, key };
    // Same page (filters, in-page links): leave the scroll position alone.
    if (last.pathname === pathname) {
      positions.set(key, window.scrollY);
      return;
    }
    document.getElementById('main-content')?.focus({ preventScroll: true });
    settle(type === 'POP' ? positions.get(key) ?? 0 : 0, type === 'POP' ? '' : hash);
  }, [pathname, hash, key, type]);

  return null;
}
