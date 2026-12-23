import { Link } from 'react-router-dom';
import { FiArrowRight, FiExternalLink, FiGithub, FiLock } from 'react-icons/fi';
import Shot from './Shot';
import { isPrivate, typeLabel } from '../utils/projects';
import './ProjectCard.css';

// The title link covers the whole card; the other links sit above it.
export default function ProjectCard({ project, as: Heading = 'h3', priority = false }) {
  const hidden = isPrivate(project);

  return (
    <article className="work">
      <Shot src={project.image} alt={`Screenshot of ${project.title}`} priority={priority} className="work__shot" />
      <div className="work__body">
        <p className="work__type">
          {hidden && <FiLock aria-hidden="true" />}
          {typeLabel(project)}
        </p>
        <Heading className="work__title">
          <Link to={`/projects/${project.id}`}>{project.title}</Link>
        </Heading>
        <p className="work__blurb">{project.blurb}</p>
        <ul className="tags" aria-label="Technology">
          {project.tech.slice(0, 4).map((t) => <li key={t} className="tag">{t}</li>)}
          {project.tech.length > 4 && <li className="tag">+{project.tech.length - 4}</li>}
        </ul>
        <div className="work__links">
          <span className="work__more" aria-hidden="true">
            Read case study <FiArrowRight />
          </span>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              Live site<span className="sr-only"> of {project.title}</span> <FiExternalLink aria-hidden="true" />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              GitHub<span className="sr-only"> repository of {project.title}</span> <FiGithub aria-hidden="true" />
            </a>
          )}
          {hidden && (
            <Link to={`/contact?project=${project.id}`}>
              Request walkthrough<span className="sr-only"> of {project.title}</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
