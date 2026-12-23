// One source for page titles and descriptions. The app uses it at runtime and
// vite.config.js uses it to write a static HTML head for every route.
import { projects } from './projects';
import { legalPages } from './legal';

export const SITE_URL = 'https://pixelcodee.netlify.app';

const clip = (text, max = 158) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—-]+$/, '').trim()}…`;
};

const page = (path, title, description) => ({ path, title, description });

export const seo = {
  '/': page('/', 'Saif Ali — Freelance Web Developer | PixelCodee',
    'Business websites, online stores and web apps built directly with you by Saif Ali, an independent full stack web developer. Landing pages from ₹3,999.'),
  '/projects': page('/projects', 'Projects and Case Studies | PixelCodee',
    'Client websites, a private web app and AI-assisted workflows by Saif Ali, each with a case study covering the problem, solution and technology.'),
  '/for-clients': page('/for-clients', 'Web Development Services and Pricing | PixelCodee',
    'Landing pages, portfolio, WordPress and business websites, redesigns and maintenance. Starting prices in rupees; final quote depends on your requirements.'),
  '/about': page('/about', 'About Saif Ali, Web Developer | PixelCodee',
    'About Saif Ali, an independent full stack web developer: how I work, tech stack, experience, education and certifications.'),
  '/for-recruiters': page('/for-recruiters', 'For Hiring Managers — Saif Ali | PixelCodee',
    'Summary, technical skills, experience, projects and resume for Saif Ali, a full stack web developer working with React, Node.js, MongoDB and WordPress.'),
  '/resources': page('/resources', 'Resume, GitHub and Learning Roadmap | PixelCodee',
    'Saif Ali’s resume, GitHub and LinkedIn profiles, and the learning roadmap.'),
  '/contact': page('/contact', 'Contact — Get a Website Quote | PixelCodee',
    'Tell Saif Ali about your website or web app by form, WhatsApp, email or phone and get a free assessment and quote.'),
};

export const projectSeo = (p) => page(`/projects/${p.id}`, `${p.title} | PixelCodee`, clip(p.blurb));

export const legalSeo = (slug) =>
  page(`/legal/${slug}`, `${legalPages[slug].title} | PixelCodee`, `${legalPages[slug].title} for PixelCodee — Saif Ali, independent web developer.`);

// Every address the site publishes. /services is an alias of /for-clients.
export const allRoutes = [
  ...Object.values(seo),
  { ...seo['/for-clients'], file: '/services' },
  ...projects.map(projectSeo),
  ...Object.keys(legalPages).map(legalSeo),
];
