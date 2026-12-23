import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiExternalLink, FiGithub, FiArrowLeft, FiArrowRight, FiArrowUpRight, FiLock } from 'react-icons/fi';
import { EASE_OUT } from '../utils/motion';
import { isPrivate, isWorkflow, privacyLabel } from '../utils/projects';
import './ProjectModal.css';

const Block = ({ label, children }) => (
  <div className="modal__block">
    <h4 className="modal__block-h">{label}</h4>
    {children}
  </div>
);

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({ project, list = [], onSelect, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const open = Boolean(project);
  const index = project ? list.findIndex((p) => p.id === project.id) : -1;
  const step = (dir) => {
    if (index < 0 || list.length < 2) return;
    onSelect?.(list[(index + dir + list.length) % list.length]);
  };

  // Handlers change every render; keep them in a ref so the lock effect runs once per opening.
  const handlers = useRef({});
  handlers.current = { onClose, step };

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    const onKey = (e) => {
      if (e.key === 'Escape') handlers.current.onClose();
      if (e.key === 'ArrowLeft') handlers.current.step(-1);
      if (e.key === 'ArrowRight') handlers.current.step(1);
      if (e.key === 'Tab' && panelRef.current) {
        const items = [...panelRef.current.querySelectorAll(FOCUSABLE)];
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const outside = !panelRef.current.contains(document.activeElement);
        if (e.shiftKey && (outside || document.activeElement === first)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && (outside || document.activeElement === last)) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    const raf = requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      window.__lenis?.start();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    panelRef.current?.querySelector('.modal__scroll')?.scrollTo(0, 0);
  }, [project?.id]);

  // Portal: a transformed page wrapper would otherwise trap position:fixed.
  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={onClose}>
          <motion.div
            ref={panelRef}
            className="modal__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={closeRef} type="button" className="modal__close" onClick={onClose} aria-label="Close case study" data-cursor="hover"><FiX /></button>
            <div className="modal__scroll" data-lenis-prevent>
              <motion.div key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
                <div className="modal__media">
                  <img src={project.image} alt={`${project.title} preview`} />
                </div>
                <div className="modal__body">
                  <div className="modal__tags">
                    {project.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                  <h3 className="modal__title" id="modal-title">{project.title}</h3>
                  {isPrivate(project) && <p className="modal__private"><FiLock aria-hidden="true" /> {privacyLabel(project)}. No public demo.</p>}

                  {project.overview && <p className="modal__desc">{project.overview}</p>}
                  {project.problem && <Block label="Business Problem"><p>{project.problem}</p></Block>}
                  {project.solution && <Block label="Solution"><p>{project.solution}</p></Block>}
                  {project.features?.length > 0 && (
                    <Block label="Key Features">
                      <ul className="modal__list">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
                    </Block>
                  )}
                  {project.value && <Block label="Business Value"><p>{project.value}</p></Block>}
                  <Block label={isWorkflow(project) ? 'Built with' : 'Technology Stack'}>
                    <div className="modal__techrow">{project.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                  </Block>
                  {project.lessons && <Block label="Lessons Learned"><p>{project.lessons}</p></Block>}
                  {project.future && <Block label="Future Improvements"><p>{project.future}</p></Block>}

                  <div className="modal__actions">
                    {project.demo && (
                      <a className="btn btn--primary" href={project.demo} target="_blank" rel="noreferrer" data-cursor="hover">
                        <span className="btn__label">Live demo <FiExternalLink /></span>
                      </a>
                    )}
                    {project.github && (
                      <a className="btn btn--ghost" href={project.github} target="_blank" rel="noreferrer" data-cursor="hover">
                        <span className="btn__label">GitHub <FiGithub /></span>
                      </a>
                    )}
                    {isPrivate(project) && (
                      <Link className="btn btn--primary" to="/contact" onClick={onClose} data-cursor="hover">
                        <span className="btn__label">Request a walkthrough <FiArrowUpRight /></span>
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
            {index >= 0 && list.length > 1 && (
              <div className="modal__pager">
                <button type="button" onClick={() => step(-1)} data-cursor="hover"><FiArrowLeft /> Previous</button>
                <span aria-live="polite">{index + 1} / {list.length}</span>
                <button type="button" onClick={() => step(1)} data-cursor="hover">Next <FiArrowRight /></button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
