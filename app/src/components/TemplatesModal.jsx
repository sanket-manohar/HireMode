import { motion } from 'framer-motion';
import Modal from './Modal.jsx';
import NodeIcon from './NodeIcon.jsx';
import { TEMPLATES } from '../lib/templates.js';
import { findItem } from '../lib/catalog.js';

// Mini preview: the main path of the flow as small icon nodes.
function Art({ t }) {
  const { nodes } = t.build();
  const path = nodes.filter((n) => n.data.kind !== 'text').slice(0, 4);
  const first = nodes.find((n) => n.data.kind === 'text');
  const seq = first ? [first, ...path] : path;
  if (!seq.length) return <div className="tpl-art"><span className="mini" style={{ borderStyle: 'dashed' }}>+</span></div>;
  return (
    <div className="tpl-art">
      {seq.map((n, i) => {
        const it = findItem(n.data) || {};
        const side = n.data.kind === 'skill' ? it.side : n.data.kind;
        return (
          <span key={n.id} style={{ display: 'flex', alignItems: 'center' }}>
            {i > 0 && <span className="wire" />}
            <span className={`mini s-${side}`}><NodeIcon name={it.icon} size={18} /></span>
          </span>
        );
      })}
    </div>
  );
}

export default function TemplatesModal({ onPick, onClose }) {
  return (
    <Modal title="Start a flow" onClose={onClose} wide>
      <p className="modal-sub">Pick a ready-made flow. You can change everything after.</p>
      <div className="tpl-grid">
        {TEMPLATES.map((t, i) => (
          <motion.button key={t.name} className="tpl" onClick={() => onPick(t)}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.035 }}>
            <Art t={t} />
            <span className="tpl-text">
              <b>{t.name}</b>
              <small>{t.blurb}</small>
              <span className={`tag tag-${t.side}`}>{t.side === 'seeker' ? 'Job seeker' : t.side === 'recruiter' ? 'Recruiter' : 'Anything'}</span>
            </span>
          </motion.button>
        ))}
      </div>
    </Modal>
  );
}
