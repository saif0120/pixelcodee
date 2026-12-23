import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { FiSend, FiCheck, FiMail, FiPhone, FiArrowUpRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import SectionTitle from '../components/SectionTitle';
import SocialLinks from '../components/SocialLinks';
import { site, whatsappLink } from '../data/site';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { useSEO } from '../hooks/useSEO';
import { seo } from '../data/seo';
import './Contact.css';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const empty = { name: '', email: '', phone: '', projectType: '', budget: '', message: '' };
const projectTypes = [...services.map((s) => s.title), 'E-Commerce Store', 'Web Application', 'Other'];
const budgets = ['Under ₹10,000', '₹10,000 – ₹25,000', '₹25,000 – ₹50,000', '₹50,000+', 'Not sure yet'];

const COOLDOWN_MS = 60000;
const COOLDOWN_KEY = 'pc-last-enquiry';
const lastSent = () => {
  try { return Number(window.sessionStorage.getItem(COOLDOWN_KEY)) || 0; } catch { return 0; }
};
const markSent = () => {
  try { window.sessionStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch { /* storage blocked */ }
};

// Start the form from the link the visitor followed (a service or a project).
function prefill(params) {
  const service = services.find((s) => s.id === params.get('service'));
  if (service) return { ...empty, projectType: service.title };
  const project = projects.find((p) => p.id === params.get('project'));
  if (project) return { ...empty, message: `I would like a walkthrough of ${project.title}.` };
  return empty;
}

export default function Contact() {
  useSEO(seo['/contact']);
  const [params] = useSearchParams();
  const [form, setForm] = useState(() => prefill(params));
  const [trap, setTrap] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error | wait
  const formRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => {
    if (status === 'success' || status === 'error' || status === 'wait') resultRef.current?.focus({ preventScroll: false });
  }, [status]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please add your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email address.';
    if (form.message.trim().length < 10) e.message = 'A little more detail helps (at least 10 characters).';
    setErrors(e);
    const firstInvalid = Object.keys(e)[0];
    if (firstInvalid) formRef.current?.elements[firstInvalid]?.focus();
    return !firstInvalid;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: undefined });
    if (status === 'error' || status === 'wait') setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading' || !validate()) return;
    if (Date.now() - lastSent() < COOLDOWN_MS) {
      setStatus('wait');
      return;
    }
    setStatus('loading');
    try {
      // Never report success unless the message was actually sent.
      if (trap) throw new Error('Spam check failed');
      if (!(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)) throw new Error('EmailJS is not configured');
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        from_name: form.name.trim(), from_email: form.email.trim(),
        phone: form.phone.trim(), project_type: form.projectType,
        budget: form.budget, message: form.message.trim(),
      }, { publicKey: PUBLIC_KEY, blockHeadless: true });
      markSent();
      setStatus('success');
      setForm(empty);
    } catch (err) {
      console.error('Contact form:', err?.status || err?.message || 'send failed');
      setStatus('error');
    }
  };

  // If sending fails, hand the visitor's own words to WhatsApp or email.
  const draft = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    form.phone && `Phone: ${form.phone}`,
    form.projectType && `Project type: ${form.projectType}`,
    form.budget && `Budget: ${form.budget}`,
    '',
    form.message,
  ].filter((line) => typeof line === 'string').join('\n');

  const field = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: handleChange,
    className: errors[name] ? 'has-error' : undefined,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });
  const errorFor = (name) => errors[name] && (
    <span className="field__error" id={`${name}-error`} role="alert">{errors[name]}</span>
  );

  return (
    <div className="contact page container">
      <SectionTitle
        eyebrow="Contact"
        title="Tell me about your project"
        lead="Send the details and I’ll get back to you with a free assessment and quote."
      />

      <div className="contact__grid">
        <aside className="contact__aside" aria-label="Other ways to reach me">
          <ul className="contact__channels">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp aria-hidden="true" />
                <span><strong>WhatsApp</strong><em>Usually the quickest</em></span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone}`}>
                <FiPhone aria-hidden="true" />
                <span><strong>Call</strong><em>{site.phone}</em></span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <FiMail aria-hidden="true" />
                <span><strong>Email</strong><em>{site.email}</em></span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </li>
          </ul>

          <div className="contact__tips">
            <h2>Helpful to include</h2>
            <ul>
              <li>What your business does</li>
              <li>What the website should achieve</li>
              <li>Pages or features you have in mind</li>
              <li>Any date you are working towards</li>
            </ul>
          </div>

          <SocialLinks />
        </aside>

        <section className="contact__panel" aria-labelledby="form-h">
          <h2 id="form-h" className="sr-only">Project enquiry form</h2>

          {status === 'success' ? (
            <div className="contact__success enter" role="status" tabIndex={-1} ref={resultRef}>
              <span className="contact__check"><FiCheck aria-hidden="true" /></span>
              <h3>Message sent</h3>
              <p>Thanks for reaching out. I’ll read your project details and reply.</p>
              <button type="button" className="btn btn--secondary" onClick={() => setStatus('idle')}>Send another</button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate aria-busy={status === 'loading'}>
              <p className="contact__required">Fields marked * are required.</p>
              <div className="contact__row">
                <div className="field">
                  <label htmlFor="name">Name *</label>
                  <input {...field('name')} autoComplete="name" required maxLength={100} />
                  {errorFor('name')}
                </div>
                <div className="field">
                  <label htmlFor="email">Email *</label>
                  <input {...field('email')} type="email" inputMode="email" autoComplete="email" required maxLength={150} />
                  {errorFor('email')}
                </div>
              </div>
              <div className="contact__row">
                <div className="field">
                  <label htmlFor="phone">Phone or WhatsApp</label>
                  <input {...field('phone')} type="tel" autoComplete="tel" maxLength={30} />
                </div>
                <div className="field">
                  <label htmlFor="projectType">Project type</label>
                  <select {...field('projectType')}>
                    <option value="">Choose one</option>
                    {projectTypes.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="budget">Budget range</label>
                <select {...field('budget')}>
                  <option value="">Choose one</option>
                  {budgets.map((b) => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">Project details *</label>
                <textarea {...field('message')} rows="5" required maxLength={3000} />
                {errorFor('message')}
              </div>

              {/* Hidden from people; automated spam tends to fill it in */}
              <div className="contact__trap" aria-hidden="true">
                <label htmlFor="fax_number">Fax number</label>
                <input id="fax_number" name="fax_number" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
              </div>

              {(status === 'error' || status === 'wait') && (
                <div className="contact__fallback" role="alert" tabIndex={-1} ref={resultRef}>
                  <p>
                    <strong>Your message was not sent.</strong>{' '}
                    {status === 'wait'
                      ? 'You sent one less than a minute ago. Wait a moment and try again, or send it directly:'
                      : 'Your details are still here. Send them directly instead:'}
                  </p>
                  <div className="actions">
                    <a className="btn btn--wa btn--sm" href={whatsappLink(draft)} target="_blank" rel="noopener noreferrer">
                      <FaWhatsapp aria-hidden="true" /> Send on WhatsApp
                    </a>
                    <a className="btn btn--secondary btn--sm" href={`mailto:${site.email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(draft)}`}>
                      <FiMail aria-hidden="true" /> Send by email
                    </a>
                  </div>
                </div>
              )}

              <button className="btn btn--primary contact__submit" type="submit" disabled={status === 'loading'}>
                {status === 'loading'
                  ? <><span className="spinner" aria-hidden="true" /> Sending…</>
                  : <>Send project details <FiSend className="arrow" aria-hidden="true" /></>}
              </button>
              <p className="contact__privacy">
                Your details are used only to reply to you. See the <Link className="prose-link" to="/legal/privacy">privacy policy</Link>.
              </p>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
