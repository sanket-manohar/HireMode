import { motion } from 'framer-motion';
import Icon from './Icon.jsx';
export default function Modal({ title, onClose, children, wide }) {
  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <motion.div className={`modal ${wide ? 'wide' : ''}`} initial={{ y: 24, scale: 0.97, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 16, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }} onMouseDown={(e) => e.stopPropagation()}>
        <header><h3>{title}</h3><button className="icon-btn" onClick={onClose}><Icon name="X" /></button></header>
        {children}
      </motion.div>
    </motion.div>
  );
}
