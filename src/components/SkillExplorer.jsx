import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import { skills, skillCategories } from '../data/skills';
import { projects } from '../data/projects';
import { skillIcons } from '../utils/icons';
import { usesTech } from '../utils/projects';
import './SkillExplorer.css';

// Filterable tech stack. A skill that appears in a listed project links to it.
export default function SkillExplorer() {
  const [category, setCategory] = useState('All');
  const visible = skills.filter((s) => category === 'All' || s.category === category);

  return (
    <div className="skillx">
      <div className="chips" role="group" aria-label="Filter skills by category">
        {skillCategories.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      <ul className="skillx__grid" key={category}>
        {visible.map((s, i) => {
          const Icon = skillIcons[s.icon];
          const count = projects.filter((p) => usesTech(p, s.name)).length;
          const inner = (
            <>
              {Icon && <Icon aria-hidden="true" />}
              <span>{s.name}</span>
              {count > 0 && (
                <em>
                  {count} {count === 1 ? 'project' : 'projects'} <FiArrowUpRight aria-hidden="true" />
                </em>
              )}
            </>
          );
          return (
            <li key={s.name} className="enter" style={{ '--d': `${Math.min(i, 8) * 30}ms` }}>
              {count > 0 ? (
                <Link className="skillx__item skillx__item--link" to={`/projects?tech=${encodeURIComponent(s.name)}`}>{inner}</Link>
              ) : (
                <span className="skillx__item">{inner}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
