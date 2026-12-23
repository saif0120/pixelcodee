import './SectionTitle.css';

// Page header: label, h1, lead and optional actions.
export default function SectionTitle({ eyebrow, title, lead, children }) {
  return (
    <header className="page-head">
      {eyebrow && <p className="label enter">{eyebrow}</p>}
      <h1 className="h1 enter-move">{title}</h1>
      {lead && <p className="lead enter" style={{ '--d': '80ms' }}>{lead}</p>}
      {children && <div className="actions enter" style={{ '--d': '140ms' }}>{children}</div>}
    </header>
  );
}
