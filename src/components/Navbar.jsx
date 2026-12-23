import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { m, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiMail } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import ThemeToggle from './ThemeToggle';
import Logo from './Logo';
import { site, whatsappLink } from '../data/site';
import './Navbar.css';

const links = [
  { to: '/projects', label: 'Projects' },
  { to: '/for-clients', label: 'Services', also: '/services' },
  { to: '/about', label: 'About' },
  { to: '/for-recruiters', label: 'For Recruiters' },
  { to: '/resources', label: 'Resources' },
];

const WIDE = '(min-width: 961px)';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const burgerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      burgerRef.current?.focus();
    };
    const wide = window.matchMedia(WIDE);
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    return () => {
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [open]);

  const className = (also) => ({ isActive }) =>
    `nav__link ${isActive || (also && pathname === also) ? 'is-active' : ''}`;

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''}`}>
      <div className="nav__inner container">
        <Link to="/" className="nav__brand" aria-label="PixelCodee home">
          <Logo />
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={className(l.also)}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="nav__actions">
          <ThemeToggle />
          <Link to="/contact" className="btn btn--primary btn--sm nav__cta">Get a quote</Link>
          <button
            ref={burgerRef}
            type="button"
            className="nav__burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="nav__panel"
            data-lenis-prevent
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <nav className="container" aria-label="Mobile">
              <NavLink to="/" end className={className()}>Home</NavLink>
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} className={className(l.also)}>{l.label}</NavLink>
              ))}
              <div className="nav__panel-actions">
                <Link to="/contact" className="btn btn--primary">Get a quote</Link>
                <a className="btn btn--secondary" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp aria-hidden="true" /> WhatsApp
                </a>
                <a className="btn btn--secondary" href={`mailto:${site.email}`}>
                  <FiMail aria-hidden="true" /> Email
                </a>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
