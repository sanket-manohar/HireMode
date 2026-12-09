import { useState } from 'react';
import Icon from './Icon.jsx';
import NodeIcon from './NodeIcon.jsx';
import { CATALOG } from '../lib/catalog.js';

const TABS = [['all', 'All'], ['seeker', 'Job seeker'], ['recruiter', 'Recruiter']];
const GROUPS = [
  ['inputs', 'Inputs', 'Start here: paste or load'],
  ['seeker', 'Job seeker', 'Get hired faster'],
  ['recruiter', 'Recruiter', 'Hire the right person'],
  ['outputs', 'Results', 'Collect, copy, save'],
];

export default function Palette({ onAdd }) {
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('all');
  const [closed, setClosed] = useState({});
  const match = (i) => !q || (i.label + ' ' + (i.cmd || '') + ' ' + i.hint).toLowerCase().includes(q.toLowerCase());
  const show = (key) => tab === 'all' || key === tab || key === 'inputs' || key === 'outputs';
  return (
    <aside className="palette paper">
      <div className="pal-top">
        <div className="search"><Icon name="Search" size={14} /><input placeholder="Search nodes…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="seg">{TABS.map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</div>
      </div>
      <div className="pal-list">
        {GROUPS.filter(([k]) => show(k)).map(([key, title, sub]) => {
          const items = CATALOG[key].filter(match);
          if (!items.length) return null;
          const open = !closed[key] || q;
          return (
            <section key={key} className={`group g-${key}`}>
              <button className="group-head" onClick={() => setClosed({ ...closed, [key]: !closed[key] })}>
                <span className={`swatch s-${key}`} />
                <span className="gh-text"><b>{title}</b><small>{sub}</small></span>
                <span className="count">{items.length}</span>
                <Icon name={open ? 'ChevronDown' : 'ChevronRight'} size={14} />
              </button>
              {open && items.map((item) => (
                <div key={item.kind + (item.cmd || '')} className={`chip s-${item.side || item.kind}`} draggable title={item.hint}
                  onDragStart={(e) => { e.dataTransfer.setData('application/hiremode', JSON.stringify(item)); e.dataTransfer.effectAllowed = 'move'; }}
                  onClick={() => onAdd(item)}>
                  <span className="chip-icon"><NodeIcon name={item.icon} size={20} /></span>
                  <span className="chip-body"><b>{item.label}</b><small>{item.hint}</small></span>
                  <Icon name="GripVertical" size={14} className="grip" />
                </div>
              ))}
            </section>
          );
        })}
      </div>
      <p className="tip"><Icon name="MousePointerClick" size={13} /> Drag onto the canvas or click to add. Link the dot on the right of one node to the left of another.</p>
    </aside>
  );
}
