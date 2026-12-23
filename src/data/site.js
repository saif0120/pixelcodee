import { projects } from './projects';

export const site = {
  name: 'Saif Ali',
  role: 'Full Stack Web Developer',
  taglines: ['Responsive', 'Fast', 'SEO Ready', 'Built for Performance'],
  location: 'India',
  email: 'saifali0atif@gmail.com',
  phone: '+91-9355653309',
  whatsapp: '919355653309',
  resumeUrl: '/resume.pdf',
  github: 'https://github.com/saif0120',
  linkedin: 'https://linkedin.com/in/saif-ali-7bb442239',
  bio: 'I build modern, responsive websites that help businesses grow — fast, SEO-ready, and built to perform. As an independent developer, you work with me directly from first call to final launch.',
};

// Pre-filled WhatsApp chat link
export const whatsappLink = (text = 'Hi Saif, I would like to discuss a website project.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const socials = [
  { name: 'GitHub', url: 'https://github.com/saif0120', icon: 'github' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/saif-ali-7bb442239', icon: 'linkedin' },
  { name: 'Email', url: 'mailto:saifali0atif@gmail.com', icon: 'mail' },
];

// Honest, non-inflated trust signals
export const trustLine = ['Responsive Design', 'Clean Code', 'Modern UI', 'Professional Support'];

export const stats = [
  { value: String(projects.length), label: 'Projects showcased' },
  { value: 'BCA', label: 'Exams completed · Result awaited' },
];

// Currently learning — clearly labelled as in-progress, never as expertise
export const currentLearning = {
  intro: "I'm actively expanding into the .NET ecosystem to broaden what I can build.",
  items: ['C#', '.NET', 'ASP.NET Core', 'SQL Server', 'Entity Framework Core', 'Basic LINQ'],
};

export const whyChooseMe = [
  { icon: 'message', title: 'You talk to me directly', text: 'No middleman. Clear updates from the person building your site.' },
  { icon: 'target', title: 'Built around your goal', text: 'Enquiries, orders or credibility: we agree what the site has to do, then build for that.' },
  { icon: 'phone', title: 'Designed for phones first', text: 'Layouts are planned for small screens, then scaled up to tablets and desktops.' },
  { icon: 'support', title: 'Support after launch', text: 'Help with fixes and questions after your website goes live, plus optional maintenance.' },
];
