import { useParams, Navigate, Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import { useSEO } from '../hooks/useSEO';
import { legalSeo } from '../data/seo';
import { legalPages, legalIndex } from '../data/legal';
import './Legal.css';

function Document({ slug, doc }) {
  useSEO(legalSeo(slug));

  return (
    <div className="legal page container">
      <SectionTitle eyebrow="Legal" title={doc.title} lead={doc.intro} />

      <div className="legal__layout">
        <nav className="legal__nav" aria-label="Policies">
          <ul>
            {legalIndex.map((l) => (
              <li key={l.slug}>
                <Link to={`/legal/${l.slug}`} aria-current={l.slug === slug ? 'page' : undefined}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <article className="legal__content">
          <p className="legal__updated">Last updated: {doc.updated}</p>
          {doc.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              <p>{s.p}</p>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}

export default function Legal() {
  const { slug } = useParams();
  const doc = legalPages[slug];
  if (!doc) return <Navigate to="/legal/privacy" replace />;
  return <Document slug={slug} doc={doc} />;
}
