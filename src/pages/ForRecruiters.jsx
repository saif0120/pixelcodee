import { Link } from 'react-router-dom';
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiArrowRight, FiExternalLink } from 'react-icons/fi';
import SectionTitle from '../components/SectionTitle';
import Timeline from '../components/Timeline';
import SectionNav from '../components/SectionNav';
import SkillExplorer from '../components/SkillExplorer';
import Reveal from '../components/Reveal';
import { isPrivate, privacyLabel } from '../utils/projects';
import { useSEO } from '../hooks/useSEO';
import { useJsonLd, breadcrumb } from '../hooks/useJsonLd';
import { seo } from '../data/seo';
import { experience } from '../data/experience';
import { education } from '../data/education';
import { projects } from '../data/projects';
import { site, currentLearning } from '../data/site';
import './ForRecruiters.css';

const sections = [
  { id: 'summary', label: 'Summary' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
  { id: 'learning', label: 'Learning' },
  { id: 'education', label: 'Education' },
];

const crumbs = breadcrumb([
  { name: 'Home', path: '/' },
  { name: 'For Hiring Managers', path: '/for-recruiters' },
]);

export default function ForRecruiters() {
  useSEO(seo['/for-recruiters']);
  useJsonLd('bc-recruiters', crumbs);

  return (
    <div className="recruiter page">
      <div className="container">
        <SectionTitle
          eyebrow="For hiring managers"
          title="A developer who ships, communicates and keeps learning"
          lead="Everything you need to evaluate me in one place: skills, experience, projects and resume."
        >
          <a className="btn btn--primary" href={site.resumeUrl} target="_blank" rel="noreferrer">
            <FiDownload aria-hidden="true" /> Download resume
          </a>
          <a className="btn btn--secondary" href={site.github} target="_blank" rel="noreferrer">
            <FiGithub aria-hidden="true" /> GitHub
          </a>
          <a className="btn btn--secondary" href={site.linkedin} target="_blank" rel="noreferrer">
            <FiLinkedin aria-hidden="true" /> LinkedIn
          </a>
          <a className="btn btn--secondary" href={`mailto:${site.email}`}>
            <FiMail aria-hidden="true" /> Email
          </a>
        </SectionTitle>
      </div>

      <SectionNav items={sections} />

      <section className="section container recruiter__summary" id="summary" aria-labelledby="summary-h">
        <h2 className="h2" id="summary-h">Summary</h2>
        <p>
          I’m a full stack web developer with hands-on experience building and deploying
          production websites and MERN-stack applications. I work across React, Node.js, Express
          and MongoDB on the application side, and WordPress/WooCommerce for content and e-commerce sites.
          I care about responsive design, clean code and clear communication, and I’ve completed my BCA examinations, with the result awaited.
        </p>
      </section>

      <section className="section section--rule" id="skills" aria-labelledby="skills-h">
        <div className="container">
          <Reveal className="section-head">
            <h2 className="h2" id="skills-h">Technical skills</h2>
          </Reveal>
          <SkillExplorer />
        </div>
      </section>

      <section className="section container" id="experience" aria-labelledby="exp-h">
        <Reveal className="section-head">
          <h2 className="h2" id="exp-h">Experience</h2>
        </Reveal>
        <Timeline items={experience.map((e) => ({ title: e.role, subtitle: e.company, period: e.period, points: e.points, tech: e.tech }))} />
      </section>

      <section className="section section--band" id="work" aria-labelledby="work-h">
        <div className="container">
          <Reveal className="section-head">
            <h2 className="h2" id="work-h">Projects</h2>
          </Reveal>
          <ul className="rows">
            {projects.map((p) => (
              <Reveal as="li" key={p.id}>
                <h3><Link to={`/projects/${p.id}`}>{p.title}</Link></h3>
                <p>{p.blurb}</p>
                <ul className="tags" aria-label="Technology">
                  {p.tech.map((t) => <li key={t} className="tag">{t}</li>)}
                </ul>
                <div className="rows__links">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer">
                      Live site<span className="sr-only"> of {p.title}</span> <FiExternalLink aria-hidden="true" />
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer">
                      Code<span className="sr-only"> of {p.title}</span> <FiGithub aria-hidden="true" />
                    </a>
                  )}
                  {isPrivate(p) && <span>{privacyLabel(p)}</span>}
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="recruiter__more">
            <Link className="link" to="/projects">See all case studies <FiArrowRight aria-hidden="true" /></Link>
          </p>
        </div>
      </section>

      <section className="section container" id="learning" aria-labelledby="learn-h">
        <Reveal className="section-head">
          <h2 className="h2" id="learn-h">Currently learning</h2>
          <p className="lead">{currentLearning.intro}</p>
        </Reveal>
        <ul className="tags recruiter__learning">
          {currentLearning.items.map((l) => <li key={l} className="tag">{l}</li>)}
        </ul>
        <p className="recruiter__note">These are being studied now. I list them as growth areas, not professional expertise.</p>
      </section>

      <section className="section section--rule" id="education" aria-labelledby="edu-h">
        <div className="container">
          <Reveal className="section-head">
            <h2 className="h2" id="edu-h">Education</h2>
          </Reveal>
          <Timeline items={education.map((e) => ({ title: e.degree, subtitle: e.institute, period: e.period, points: e.achievements }))} />
        </div>
      </section>
    </div>
  );
}
