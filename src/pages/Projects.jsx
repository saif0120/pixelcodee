import { useSearchParams } from 'react-router-dom';
import { FiSearch, FiX } from 'react-icons/fi';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';
import { useSEO } from '../hooks/useSEO';
import { useJsonLd, breadcrumb } from '../hooks/useJsonLd';
import { seo } from '../data/seo';
import { FILTERS, usesTech } from '../utils/projects';
import './Projects.css';

const crumbs = breadcrumb([
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
]);

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const filter = FILTERS.find((f) => f.id === params.get('filter')) ?? FILTERS[0];
  const query = params.get('q') ?? '';
  const tech = params.get('tech') ?? '';

  useSEO(seo['/projects']);
  useJsonLd('bc-projects', crumbs);

  // replace: filtering should not pile up history entries.
  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next, { replace: true });
  };

  const needle = query.trim().toLowerCase();
  const visible = projects.filter(
    (p) =>
      filter.test(p) &&
      (!tech || usesTech(p, tech)) &&
      (!needle || [p.title, p.blurb, ...p.tech, ...p.tags].join(' ').toLowerCase().includes(needle))
  );

  return (
    <div className="projects page">
      <div className="container">
        <SectionTitle
          eyebrow="Portfolio"
          title="Websites, apps and workflows I’ve built"
          lead="Client websites, a private internal web app and AI-assisted workflows. Each one has a case study."
        />

        <div className="projects__controls">
          <div className="chips" role="group" aria-label="Filter projects by type">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className="chip"
                aria-pressed={filter.id === f.id}
                onClick={() => update({ filter: f.id === 'all' ? '' : f.id })}
              >
                {f.label} <span className="chip__count">{projects.filter(f.test).length}</span>
              </button>
            ))}
          </div>
          <label className="projects__search">
            <FiSearch aria-hidden="true" />
            <span className="sr-only">Search projects by name or technology</span>
            <input type="search" className="input" value={query} onChange={(e) => update({ q: e.target.value })} placeholder="Search name or tech" />
          </label>
        </div>

        <div className="projects__status">
          <p aria-live="polite">Showing {visible.length} of {projects.length} projects</p>
          {tech && (
            <button type="button" className="chip" onClick={() => update({ tech: '' })} aria-label={`Remove ${tech} filter`}>
              {tech} <FiX aria-hidden="true" />
            </button>
          )}
        </div>

        <h2 className="sr-only">Project list</h2>
        <ul className="projects__grid" key={`${filter.id}-${tech}`}>
          {visible.map((p, i) => (
            <li key={p.id} className="enter" style={{ '--d': `${Math.min(i, 5) * 60}ms` }}>
              <ProjectCard project={p} priority={i < 2} />
            </li>
          ))}
        </ul>

        {visible.length === 0 && (
          <div className="projects__empty">
            <p>No projects match that search.</p>
            <button type="button" className="chip" onClick={() => setParams({}, { replace: true })}>Clear filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
