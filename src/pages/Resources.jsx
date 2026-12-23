import { FiGithub, FiLinkedin, FiMail, FiFileText, FiArrowUpRight } from 'react-icons/fi';
import SectionTitle from '../components/SectionTitle';
import Reveal from '../components/Reveal';
import { useSEO } from '../hooks/useSEO';
import { useJsonLd, breadcrumb } from '../hooks/useJsonLd';
import { seo } from '../data/seo';
import { site, currentLearning } from '../data/site';
import './Resources.css';

const available = [
  { Icon: FiFileText, title: 'Resume', text: 'My resume as a PDF.', href: site.resumeUrl },
  { Icon: FiGithub, title: 'GitHub', text: 'Code and repositories.', href: site.github },
  { Icon: FiLinkedin, title: 'LinkedIn', text: 'Professional profile and updates.', href: site.linkedin },
  { Icon: FiMail, title: 'Email', text: site.email, href: `mailto:${site.email}` },
];

const roadmap = [
  { phase: 'Now', items: ['Strengthening React and Node.js', 'Building real client websites', ...currentLearning.items.slice(0, 3).map((i) => `Learning ${i}`)] },
  { phase: 'Next', items: ['Deeper into ASP.NET Core', 'SQL Server and EF Core', 'More full-stack projects'] },
  { phase: 'Later', items: ['Cloud deployment (Azure)', 'Automated testing', 'Open-source contributions'] },
];

const crumbs = breadcrumb([
  { name: 'Home', path: '/' },
  { name: 'Resources', path: '/resources' },
]);

export default function Resources() {
  useSEO(seo['/resources']);
  useJsonLd('bc-resources', crumbs);

  return (
    <div className="resources page container">
      <SectionTitle eyebrow="Resources" title="Everything in one place" lead="Resume, profiles and where I’m heading next." />

      <section aria-labelledby="links-h">
        <h2 className="sr-only" id="links-h">Links</h2>
        <ul className="res__list">
          {available.map(({ Icon, title, text, href }) => {
            const external = !href.startsWith('mailto:');
            return (
              <li key={title}>
                <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
                  <Icon aria-hidden="true" />
                  <strong>{title}</strong>
                  <span>{text}</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="res__roadmap" aria-labelledby="road-h">
        <Reveal className="section-head">
          <p className="label">Learning roadmap</p>
          <h2 className="h2" id="road-h">What I’m working towards</h2>
        </Reveal>
        <ol className="roadmap">
          {roadmap.map((r, i) => (
            <Reveal as="li" key={r.phase} delay={i * 70}>
              <h3>{r.phase}</h3>
              <ul>{r.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </Reveal>
          ))}
        </ol>
      </section>
    </div>
  );
}
