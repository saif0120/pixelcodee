// Presentation helpers derived from existing project data. Nothing here adds
// claims: categories and labels come from each project's own tags/tech/links.
export const isWorkflow = (p) => p.tech.includes('Claude (AI)');
export const isPrivate = (p) => !p.demo && !p.github;
export const isDevelopment = (p) => p.stage === 'development';
export const privacyLabel = (p) => {
  if (isWorkflow(p)) return 'AI-assisted workflow';
  return isDevelopment(p) ? 'Development project' : 'Private internal tool';
};

export const typeLabel = (p) => {
  if (isWorkflow(p)) return 'AI-assisted workflow';
  if (isDevelopment(p)) return 'E-commerce development project';
  if (isPrivate(p)) return 'Private internal web app';
  if (p.tags.includes('E-Commerce')) return 'Online store';
  return 'Website';
};

export const FILTERS = [
  { id: 'all', label: 'All', test: () => true },
  {
    id: 'websites',
    label: 'Websites',
    test: (p) => p.tags.includes('Business Website') || (p.tags.includes('WordPress') && !p.tags.includes('E-Commerce')),
  },
  { id: 'commerce', label: 'E-Commerce', test: (p) => p.tags.includes('E-Commerce') },
  { id: 'apps', label: 'Web Apps', test: (p) => p.tags.includes('Web App') || p.tags.includes('Full Stack') },
  { id: 'ai', label: 'AI Workflows', test: isWorkflow },
];

// "React.js" and "React" are the same technology; same for "JavaScript (ES6+)".
export const techKey = (name) =>
  name.toLowerCase().replace(/\s*\(es6\+\)/, '').replace(/\.js$/, '').trim();

export const usesTech = (p, name) => p.tech.some((t) => techKey(t) === techKey(name));
