import SectionTitle from '../components/SectionTitle';
import Timeline from '../components/Timeline';
import Picture from '../components/Picture';
import SectionNav from '../components/SectionNav';
import SkillExplorer from '../components/SkillExplorer';
import Reveal from '../components/Reveal';
import { experience } from '../data/experience';
import { education } from '../data/education';
import { certificates } from '../data/certificates';
import { site } from '../data/site';
import { useSEO } from '../hooks/useSEO';
import { useJsonLd, breadcrumb } from '../hooks/useJsonLd';
import { seo } from '../data/seo';
import './About.css';

const whyMe = [
  { title: 'Direct communication', text: 'You talk to me directly — no middleman, no project managers.' },
  { title: 'Clear timelines', text: 'Typical projects may take 1–3 weeks, depending on scope, features and content readiness. The final timeline is confirmed before work begins.' },
  { title: 'Post-launch support', text: "I don't disappear after delivery. I provide support after your website goes live for fixes and questions." },
];

const sections = [
  { id: 'intro', label: 'Intro' },
  { id: 'why', label: 'How I work' },
  { id: 'stack', label: 'Tech stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
];

const crumbs = breadcrumb([
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
]);

export default function About() {
  useSEO(seo['/about']);
  useJsonLd('bc-about', crumbs);

  return (
    <div className="about page">
      <div className="container">
        <SectionTitle
          eyebrow="About"
          title="A developer who cares about your business"
          lead="I build websites with a job to do: explain what you offer and make it easy to get in touch."
        />
      </div>

      <SectionNav items={sections} />

      <section className="section container about__intro" id="intro" aria-labelledby="intro-h">
        <div className="about__photo">
          <Picture src="/profile.jpg" webp="/profile.webp" alt={`${site.name}, web developer`} width="583" height="800" loading="eager" />
        </div>
        <div className="about__text">
          <h2 className="h2" id="intro-h">I’m Saif Ali, a web developer.</h2>
          <p>I’ve built production websites for restaurants, e-commerce brands, and service businesses across India.</p>
          <p>I work with you directly, communicate clearly, and build your site to work on every device, load quickly, and follow SEO basics so search engines can read it.</p>
        </div>
      </section>

      <section className="section section--band" id="why" aria-labelledby="why-h">
        <div className="container">
          <Reveal className="section-head">
            <p className="label">How I work</p>
            <h2 className="h2" id="why-h">What working together looks like</h2>
          </Reveal>
          <ul className="about__values">
            {whyMe.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 70}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section container" id="stack" aria-labelledby="stack-h">
        <Reveal className="section-head">
          <p className="label">Tech stack</p>
          <h2 className="h2" id="stack-h">Tools I use</h2>
        </Reveal>
        <SkillExplorer />
      </section>

      <section className="section section--rule" id="experience" aria-labelledby="exp-h">
        <div className="container">
          <Reveal className="section-head">
            <p className="label">Experience</p>
            <h2 className="h2" id="exp-h">Where I’ve worked</h2>
          </Reveal>
          <Timeline items={experience.map((e) => ({ title: e.role, subtitle: e.company, period: e.period, points: e.points, tech: e.tech }))} />
        </div>
      </section>

      <section className="section container" id="education" aria-labelledby="edu-h">
        <Reveal className="section-head">
          <p className="label">Education</p>
          <h2 className="h2" id="edu-h">Education</h2>
        </Reveal>
        <Timeline items={education.map((e) => ({ title: e.degree, subtitle: e.institute, period: e.period, points: e.achievements }))} />
      </section>

      <section className="section section--rule" id="certifications" aria-labelledby="cert-h">
        <div className="container">
          <Reveal className="section-head">
            <p className="label">Certifications</p>
            <h2 className="h2" id="cert-h">Certifications</h2>
          </Reveal>
          <ul className="about__certs">
            {certificates.map((c) => (
              <Reveal as="li" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.issuer} · {c.year}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
