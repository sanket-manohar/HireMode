import { motion } from 'framer-motion';
import Modal from './Modal.jsx';
import { TEMPLATES } from '../lib/templates.js';

export default function TemplatesModal({ onPick, onClose }) {
  return (
    <Modal title="Start a flow" onClose={onClose} wide>
      <div className="tpl-grid">
        {TEMPLATES.map((t, i) => (
          <motion.button key={t.name} className={`tpl tpl-${t.side}`} onClick={() => onPick(t)}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} whileHover={{ y: -4 }}>
            <span className="tpl-emoji">{t.emoji}</span>
            <b>{t.name}</b>
            <small>{t.blurb}</small>
            <span className={`tag tag-${t.side}`}>{t.side === 'seeker' ? 'job seeker' : t.side === 'recruiter' ? 'recruiter' : 'anything'}</span>
          </motion.button>
        ))}
      </div>
    </Modal>
  );
}
