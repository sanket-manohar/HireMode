import { useState } from 'react';
import Icon from './Icon.jsx';
import { CATALOG } from '../lib/catalog.js';

const GROUPS = [
  ['inputs', 'Inputs', 'In'],
  ['seeker', '🎯 Job seeker', ''],
  ['recruiter', '🧲 Recruiter', ''],
  ['outputs', 'Outputs', ''],
];

export default function Palette({ onAdd }) {
  const [q, setQ] = useState('');
  const match = (i) => !q || (i.label + ' ' + (i.cmd || '') + ' ' + i.hint).toLowerCase().includes(q.toLowerCase());
  return (
    <aside className="palette">
      <div className="search"><Icon name="Search" size={14} /><input placeholder="Search nodes" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      {GROUPS.map(([key, title]) => {
        const items = CATALOG[key].filter(match);
        if (!items.length) return null;
        return (
          <div key={key} className="group">
            <h4>{title}</h4>
            {items.map((item) => (
              <div
                key={item.kind + (item.cmd || '')}
                className={`chip k-${item.side || item.kind}`}
                draggable
                onDragStart={(e) => { e.dataTransfer.setData('application/hiremode', JSON.stringify(item)); e.dataTransfer.effectAllowed = 'move'; }}
                onClick={() => onAdd(item)}
                title={item.hint}
              >
                <span className="chip-icon"><Icon name={item.icon} size={14} /></span>
                <span className="chip-text"><b>{item.label}</b><small>{item.hint}</small></span>
              </div>
            ))}
          </div>
        );
      })}
      <p className="tip">Drag a node onto the canvas, or click to add. Link dots from right ➜ left.</p>
    </aside>
  );
}
