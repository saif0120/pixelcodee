import { Link } from 'react-router-dom';
import './Button.css';

/**
 * `to` renders a router link, `href` an anchor (external links open in a new tab),
 * otherwise a <button>. variant: 'primary' | 'secondary'
 */
export default function Button({ children, variant = 'primary', to, href, type = 'button', className = '', icon, ...rest }) {
  const classes = `btn btn--${variant} ${className}`.trim();
  const content = (
    <>
      <span className="btn__label">{children}</span>
      {icon && <span className="btn__icon arrow" aria-hidden="true">{icon}</span>}
    </>
  );

  if (to) {
    return <Link to={to} className={classes} {...rest}>{content}</Link>;
  }
  if (href) {
    const external = href.startsWith('http');
    return (
      <a href={href} className={classes} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} {...rest}>
        {content}
      </a>
    );
  }
  return <button type={type} className={classes} {...rest}>{content}</button>;
}
