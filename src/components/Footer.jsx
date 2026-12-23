import { Link, useLocation } from 'react-router-dom';
import { FiArrowUp, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import Logo from './Logo';
import SocialLinks from './SocialLinks';
import { site, whatsappLink } from '../data/site';
import { legalIndex } from '../data/legal';
import './Footer.css';

const pages = [
  { to: '/projects', label: 'Projects' },
  { to: '/for-clients', label: 'Services and pricing' },
  { to: '/about', label: 'About' },
  { to: '/for-recruiters', label: 'For Recruiters' },
  { to: '/resources', label: 'Resources' },
  { to: '/contact', label: 'Contact' },
];

const toTop = () => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.__lenis) window.__lenis.scrollTo(0, { immediate: reduce });
  else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  document.getElementById('main-content')?.focus({ preventScroll: true });
};

export default function Footer() {
  const { pathname } = useLocation();
  const hiring = pathname === '/for-recruiters';
  const cta = hiring
    ? { title: 'Want to talk about a role?', text: 'I’m open to opportunities. Send a message or take the resume with you.', primary: 'Get in touch' }
    : { title: 'Have a project in mind?', text: 'Tell me what you need. You get a written quote and timeline before any work starts.', primary: 'Get a free quote' };

  return (
    <footer className="footer">
      {/* The contact page is already the call to action */}
      {pathname !== '/contact' && (
        <div className="footer__cta">
          <div className="container footer__cta-inner">
            <div>
              <h2 className="h2">{cta.title}</h2>
              <p>{cta.text}</p>
            </div>
            <div className="actions">
              <Link to="/contact" className="btn footer__btn-light">
                {cta.primary} <FiArrowUpRight className="arrow" aria-hidden="true" />
              </Link>
              {hiring ? (
                <a className="btn footer__btn-line" href={site.resumeUrl} target="_blank" rel="noreferrer">
                  <FiDownload aria-hidden="true" /> Resume
                </a>
              ) : (
                <a className="btn footer__btn-line" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp aria-hidden="true" /> WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" aria-label="PixelCodee home"><Logo /></Link>
          <p>Websites and web apps by Saif Ali, an independent full stack web developer.</p>
          <SocialLinks />
        </div>

        <nav aria-label="Footer">
          <h2 className="footer__h">Pages</h2>
          <ul>
            {pages.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
          </ul>
        </nav>

        <div>
          <h2 className="footer__h">Contact</h2>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={`tel:${site.phone}`}>{site.phone}</a></li>
            <li>
              <a href={site.resumeUrl} target="_blank" rel="noreferrer">
                Resume (PDF) <FiDownload aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Legal">
          <h2 className="footer__h">Legal</h2>
          <ul>
            {legalIndex.map((l) => <li key={l.slug}><Link to={`/legal/${l.slug}`}>{l.label}</Link></li>)}
          </ul>
        </nav>
      </div>

      <div className="container footer__base">
        <p>© {new Date().getFullYear()} PixelCodee · {site.name}</p>
        <button type="button" onClick={toTop}>
          Back to top <FiArrowUp aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
