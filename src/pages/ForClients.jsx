import { FiArrowUpRight, FiCheck, FiPlus } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import SectionTitle from '../components/SectionTitle';
import Button from '../components/Button';
import SectionNav from '../components/SectionNav';
import Reveal from '../components/Reveal';
import { useSEO } from '../hooks/useSEO';
import { useJsonLd, breadcrumb } from '../hooks/useJsonLd';
import { seo } from '../data/seo';
import { services, process, faqs, businessBenefits, capabilities, pricingDisclaimer, timelineNote } from '../data/services';
import { whatsappLink } from '../data/site';
import './ForClients.css';

const sections = [
  { id: 'services', label: 'Services and prices' },
  { id: 'benefits', label: 'What you get' },
  { id: 'process', label: 'Process' },
  { id: 'faq', label: 'FAQ' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const crumbs = breadcrumb([
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/for-clients' },
]);

export default function ForClients() {
  useSEO(seo['/for-clients']);
  useJsonLd('faq-schema', faqSchema);
  useJsonLd('bc-clients', crumbs);

  return (
    <div className="clients page">
      <div className="container">
        <SectionTitle
          eyebrow="Services and pricing"
          title="A website for your business, without the agency price tag"
          lead="Work directly with an independent developer. Starting prices are listed below; your quote depends on what you need."
        >
          <Button to="/contact" icon={<FiArrowUpRight />}>Get a free quote</Button>
          <a className="btn btn--secondary" href={whatsappLink('Hi Saif, I want a website for my business.')} target="_blank" rel="noopener noreferrer">
            <FaWhatsapp aria-hidden="true" /> Ask on WhatsApp
          </a>
        </SectionTitle>
      </div>

      <SectionNav items={sections} />

      <section className="section container" id="services" aria-labelledby="services-h">
        <Reveal className="section-head">
          <p className="label">Services</p>
          <h2 className="h2" id="services-h">Pick the closest fit</h2>
          <p className="lead">{pricingDisclaimer}</p>
        </Reveal>

        <ul className="svc">
          {services.map((s, i) => (
            <Reveal as="li" className="svc__card" key={s.id} delay={(i % 3) * 70}>
              <h3 className="svc__title">{s.title}</h3>
              <p className="svc__price">{s.price}</p>
              <p className="svc__desc">{s.description}</p>
              <ul className="svc__features">
                {s.features.map((f) => <li key={f}><FiCheck aria-hidden="true" /> {f}</li>)}
              </ul>
              <p className="svc__best"><strong>Good for:</strong> {s.best}</p>
              <Button to={`/contact?service=${s.id}`} variant="secondary" icon={<FiArrowUpRight />}>
                Get a quote<span className="sr-only"> for {s.title}</span>
              </Button>
            </Reveal>
          ))}
        </ul>

        <div className="svc__also">
          <span>Also available</span>
          <ul className="tags">{capabilities.map((c) => <li key={c} className="tag">{c}</li>)}</ul>
        </div>
      </section>

      <section className="section section--band" id="benefits" aria-labelledby="benefits-h">
        <div className="container benefits">
          <Reveal className="section-head">
            <p className="label">What you get</p>
            <h2 className="h2" id="benefits-h">The basics, done properly</h2>
          </Reveal>
          <Reveal as="ul" className="benefits__list">
            {businessBenefits.map((b) => <li key={b}><FiCheck aria-hidden="true" /> {b}</li>)}
          </Reveal>
        </div>
      </section>

      <section className="section container" id="process" aria-labelledby="process-h">
        <Reveal className="section-head">
          <p className="label">Process</p>
          <h2 className="h2" id="process-h">How a project runs</h2>
          <p className="lead">{timelineNote}</p>
        </Reveal>
        <ol className="proc">
          {process.map((p, i) => (
            <Reveal as="li" key={p.step} delay={(i % 4) * 60}>
              <span className="proc__num">{p.step}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section section--rule" id="faq" aria-labelledby="faq-h">
        <div className="container faq">
          <Reveal className="section-head">
            <p className="label">FAQ</p>
            <h2 className="h2" id="faq-h">Questions people ask first</h2>
          </Reveal>
          <div className="faq__list">
            {faqs.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>
                  <span>{f.q}</span>
                  <FiPlus aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
