import { socials } from '../data/site';
import { socialIcons } from '../utils/icons';
import './SocialLinks.css';

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`social-links ${className}`}>
      {socials.map((s) => {
        const Icon = socialIcons[s.icon];
        const external = s.url.startsWith('http');
        return (
          <li key={s.name}>
            <a href={s.url} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} aria-label={s.name}>
              <Icon aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
