import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import Button from '../components/Button';
import Shot from '../components/Shot';
import Picture from '../components/Picture';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import ChatMockup from '../components/ChatMockup';
import { projects } from '../data/projects';
import { services, pricingDisclaimer } from '../data/services';
import { whyChooseMe } from '../data/site';
import { useSEO } from '../hooks/useSEO';
import { seo } from '../data/seo';
import './Home.css';

const featured = projects.filter((p) => p.featured);
const byId = (id) => projects.find((p) => p.id === id);

const heroWork = [
  { id: 'aurcg-global', mod: 'main' },
  { id: 'satiate-kitchens', mod: 'back' },
  { id: 'skc-invoice-desk', mod: 'front' },
];

const steps = [
  { title: 'Tell me what you need', text: 'A free chat about your business and what the website has to do.' },
  { title: 'Get a written quote', text: 'Scope, price and timeline are agreed before any work starts.' },
  { title: 'Review as it is built', text: 'You approve the design direction and see progress along the way.' },
  { title: 'Launch with support', text: 'I put the site live, connect your domain and help with fixes afterwards.' },
];

export default function Home() {
  useSEO(seo['/']);

  return (
    <div className="home page">
      <section className="hero container">
        <div className="hero__copy">
          <p className="label enter">Saif Ali · Full stack web developer</p>
          <h1 className="display enter-move">
            Your website, built by the person you talk to.
          </h1>
          <p className="lead enter" style={{ '--d': '80ms' }}>
            I design and build business websites, online stores and internal web apps, and handle the launch myself.
          </p>
          <div className="actions enter" style={{ '--d': '140ms' }}>
            <Button to="/contact" icon={<FiArrowUpRight />}>Get a free quote</Button>
            <Button to="/projects" variant="secondary">See the work</Button>
          </div>
          <dl className="hero__facts enter" style={{ '--d': '220ms' }}>
            <div>
              <dt>Starting price</dt>
              <dd>Landing pages from ₹3,999</dd>
            </div>
            <div>
              <dt>Typical timeline</dt>
              <dd>1–3 weeks, depending on scope</dd>
            </div>
            <div>
              <dt>You deal with</dt>
              <dd>Me, on WhatsApp or email</dd>
            </div>
          </dl>
        </div>

        <ul className="hero__work" aria-label="Recent work">
          {heroWork.map(({ id, mod }, i) => {
            const p = byId(id);
            return (
              <li key={id} className={`hero__item hero__item--${mod} enter`} style={{ '--d': `${160 + i * 110}ms` }}>
                <Link to={`/projects/${id}`} aria-label={`${p.title}: case study`}>
                  <Shot
                    src={p.image}
                    alt=""
                    priority={mod === 'main'}
                    sizes={mod === 'main' ? '(max-width: 960px) 76vw, 520px' : '(max-width: 960px) 64vw, 400px'}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section section--rule" aria-labelledby="work-h">
        <div className="container">
          <Reveal className="section-head section-head--split">
            <div>
              <p className="label">Selected work</p>
              <h2 className="h2" id="work-h">Real projects, with the reasoning behind them</h2>
            </div>
            <Link to="/projects" className="link">
              All {projects.length} projects <FiArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
          <ul className="home__work">
            {featured.map((p, i) => (
              <Reveal as="li" key={p.id} delay={(i % 2) * 90}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--band" aria-labelledby="services-h">
        <div className="container home__services">
          <Reveal className="section-head">
            <p className="label">Services</p>
            <h2 className="h2" id="services-h">What I build, and where prices start</h2>
            <p className="lead">{pricingDisclaimer}</p>
            <Link to="/for-clients" className="link">
              See what each one includes <FiArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal as="ul" className="pricelist">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/contact?service=${s.id}`}>
                  <span>
                    <strong>{s.title}</strong>
                    <span className="pricelist__for">{s.best}</span>
                  </span>
                  <span className="pricelist__price">{s.price}</span>
                  <FiArrowUpRight aria-hidden="true" />
                  <span className="sr-only">Ask for a quote</span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section container home__how" aria-labelledby="how-h">
        <div>
          <Reveal className="section-head">
            <p className="label">How it works</p>
            <h2 className="h2" id="how-h">From first message to a live site</h2>
          </Reveal>
          <ol className="steps">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 70}>
                <span className="steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
        <ChatMockup />
      </section>

      <section className="section section--rule" aria-labelledby="me-h">
        <div className="container home__me">
          <Reveal className="home__photo">
            <Picture src="/profile.jpg" webp="/profile.webp" alt="Saif Ali" width="583" height="800" />
          </Reveal>
          <Reveal className="home__intro">
            <p className="label">Who you work with</p>
            <h2 className="h2" id="me-h">Hi, I’m Saif.</h2>
            <p className="lead">
              I’m a full stack web developer working with React, Node.js, MongoDB and WordPress. You deal with me
              from the first message to launch, so nothing gets lost between a salesperson and a developer.
            </p>
            <ul className="home__reasons">
              {whyChooseMe.map((w) => (
                <li key={w.title}>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </li>
              ))}
            </ul>
            <div className="home__links">
              <Link to="/about" className="link">More about me <FiArrowRight aria-hidden="true" /></Link>
              <Link to="/for-recruiters" className="link">Hiring? Skills and resume <FiArrowRight aria-hidden="true" /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
