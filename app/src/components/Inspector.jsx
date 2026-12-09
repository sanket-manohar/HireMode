import { motion } from 'framer-motion';
import Icon from './Icon.jsx';
import Markdown from './Markdown.jsx';
import { findItem } from '../lib/catalog.js';
import { bridge } from '../lib/bridge.js';

export default function Inspector({ node, engines, onChange, onClose, onDelete }) {
  const item = findItem(node.data) || {};
  const d = node.data;
  const set = (patch) => onChange(node.id, patch);
  const copy = () => navigator.clipboard.writeText(d.output || '');
  const save = () => bridge.saveFile(`${(d.title || item.label).replace(/\W+/g, '-').toLowerCase()}.md`, d.output || '');
  const load = async () => { const f = await bridge.openFile(); if (f) set({ fileName: f.name, text: f.content }); };

  return (
    <motion.aside className="inspector" initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
      <header>
        <span className={`node-icon big node-${item.side || d.kind}`}><Icon name={item.icon} size={18} /></span>
        <input className="title-input" value={d.title ?? item.label} onChange={(e) => set({ title: e.target.value })} />
        <button className="icon-btn" onClick={() => onDelete(node.id)} title="Delete node"><Icon name="Trash2" /></button>
        <button className="icon-btn" onClick={onClose} title="Close"><Icon name="X" /></button>
      </header>
      <p className="muted">{item.hint}</p>

      {d.kind === 'text' && (
        <label className="field">Content
          <textarea rows={14} value={d.text || ''} placeholder="Paste here…" onChange={(e) => set({ text: e.target.value })} />
        </label>
      )}

      {d.kind === 'file' && (
        <div className="field">
          <button className="btn" onClick={load}><Icon name="FolderOpen" /> {d.fileName ? 'Change file' : 'Choose file'}</button>
          {d.fileName && <p className="muted">Loaded {d.fileName} · {(d.text || '').length} characters</p>}
        </div>
      )}

      {d.kind === 'skill' && (
        <>
          <label className="field">Extra instructions <span className="muted">(optional)</span>
            <textarea rows={3} value={d.extra || ''} placeholder="e.g. I'm a fresher in Pune, keep it to 1 page" onChange={(e) => set({ extra: e.target.value })} />
          </label>
          <label className="field">Engine
            <select value={d.engineId || ''} onChange={(e) => set({ engineId: e.target.value || undefined })}>
              <option value="">Default engine</option>
              {engines.map((en) => <option key={en.id} value={en.id}>{en.name}{en.model ? ` · ${en.model}` : ''}</option>)}
            </select>
          </label>
        </>
      )}

      {(d.kind === 'skill' || d.kind === 'output') && (
        <div className="result">
          <div className="result-head">
            <h4>Result</h4>
            {d.output && <><button className="icon-btn" onClick={copy} title="Copy"><Icon name="Copy" /></button><button className="icon-btn" onClick={save} title="Save as file"><Icon name="Download" /></button></>}
          </div>
          {d.error && <div className="error">{d.error}</div>}
          {d.output ? <Markdown text={d.output} /> : <p className="muted">Hit <b>Run</b> to see the result here.</p>}
        </div>
      )}
    </motion.aside>
  );
}
