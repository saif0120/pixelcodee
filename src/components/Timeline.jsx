import Reveal from './Reveal';
import './Timeline.css';

/**
 * Dated list. `items` = [{ title, subtitle, meta, period, points, tech }]
 */
export default function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <Reveal as="li" className="timeline__item" key={`${item.title}-${item.period}`}>
          <p className="timeline__period">{item.period}</p>
          <div className="timeline__body">
            <h3 className="timeline__title">{item.title}</h3>
            <p className="timeline__subtitle">
              {item.subtitle}
              {item.meta && <span> · {item.meta}</span>}
            </p>

            {item.points?.length > 0 && (
              <ul className="timeline__points">
                {item.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            )}

            {item.tech?.length > 0 && (
              <ul className="tags" aria-label="Technology">
                {item.tech.map((t) => <li key={t} className="tag">{t}</li>)}
              </ul>
            )}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
