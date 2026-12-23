import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiChevronRight, FiExternalLink, FiGithub, FiLock } from 'react-icons/fi';
import Button from '../components/Button';
import Shot from '../components/Shot';
import Reveal from '../components/Reveal';
import NotFound from './NotFound';
import { projects } from '../data/projects';
import { useSEO } from '../hooks/useSEO';
import { useJsonLd, breadcrumb } from '../hooks/useJsonLd';
import { projectSeo } from '../data/seo';
import { isDevelopment, isPrivate, isWorkflow, typeLabel } from '../utils/projects';
import './CaseStudy.css';

function Study({ project, index }) {
  const hidden = isPrivate(project);
  const workflow = isWorkflow(project);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  useSEO(projectSeo(project));
  useJsonLd('bc-project', breadcrumb([
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: project.title, path: `/projects/${project.id}` },
  ]));

  const sections = [
    ['The problem', project.problem],
    [workflow ? 'What I set up' : 'What I built', project.solution],
    ['Key features', project.features],
    ['Why it matters', project.value],
    ['What I learned', project.lessons],
    ['Possible next steps', project.future],
  ].filter(([, body]) => body && body.length > 0);

  return (
    <article className="study page">
      <header className="container study__head">
        <nav className="study__crumbs" aria-label="Breadcrumb">
          <Link to="/projects">Projects</Link>
          <FiChevronRight aria-hidden="true" />
          <span aria-current="page">{project.title}</span>
        </nav>
        <p className="label enter">{typeLabel(project)}</p>
        <h1 className="h1 enter-move">{project.title}</h1>
        <p className="lead enter" style={{ '--d': '80ms' }}>{project.blurb}</p>

        {hidden && (
          <p className="study__private">
            <FiLock aria-hidden="true" />
            {workflow
              ? 'An internal AI-assisted workflow, not a coded application. There is no public demo.'
              : isDevelopment(project)
                ? 'A development project. The source code is private and there is no public demo.'
                : 'A private internal tool. There is no public demo or repository.'}
          </p>
        )}

        <div className="actions enter" style={{ '--d': '140ms' }}>
          {project.demo && <Button href={project.demo} icon={<FiExternalLink />}>Visit live site</Button>}
          {project.github && <Button href={project.github} variant="secondary" icon={<FiGithub />}>GitHub</Button>}
          {hidden && <Button to={`/contact?project=${project.id}`} icon={<FiArrowUpRight />}>Request a walkthrough</Button>}
        </div>
      </header>

      <div className="container enter" style={{ '--d': '180ms' }}>
        <Shot src={project.image} alt={`Screenshot of ${project.title}`} priority sizes="(max-width: 1220px) 94vw, 1180px" />
      </div>

      <div className="container study__layout">
        <aside className="study__facts" aria-label="Project facts">
          <dl>
            <div>
              <dt>Type</dt>
              <dd>{typeLabel(project)}</dd>
            </div>
            <div>
              <dt>{workflow ? 'Built with' : 'Technology'}</dt>
              <dd>
                <ul className="tags">{project.tech.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
              </dd>
            </div>
            <div>
              <dt>Access</dt>
              <dd>{hidden ? 'Private, walkthrough on request' : 'Public website'}</dd>
            </div>
          </dl>
        </aside>

        <div className="study__body">
          <p className="study__overview">{project.overview}</p>
          {sections.map(([title, body]) => (
            <Reveal as="section" key={title} className="study__section">
              <h2>{title}</h2>
              {Array.isArray(body)
                ? <ul className="study__list">{body.map((f) => <li key={f}>{f}</li>)}</ul>
                : <p>{body}</p>}
            </Reveal>
          ))}
        </div>
      </div>

      <nav className="container study__pager" aria-label="More projects">
        <Link to={`/projects/${prev.id}`} rel="prev">
          <span><FiArrowLeft aria-hidden="true" /> Previous project</span>
          <strong>{prev.title}</strong>
        </Link>
        <Link to={`/projects/${next.id}`} rel="next">
          <span>Next project <FiArrowRight aria-hidden="true" /></span>
          <strong>{next.title}</strong>
        </Link>
      </nav>
    </article>
  );
}

export default function CaseStudy() {
  const { id } = useParams();
  const index = projects.findIndex((p) => p.id === id);
  if (index < 0) return <NotFound />;
  return <Study project={projects[index]} index={index} />;
}
