import { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from './Icon.jsx';
import NodeIcon from './NodeIcon.jsx';
import Markdown from './Markdown.jsx';
import { findItem } from '../lib/catalog.js';
import { bridge } from '../lib/bridge.js';

export default function Inspector({ node, engines, onChange, onClose, onDelete }) {
  const item = findItem(node.data) || {};
  const d = node.data;
  const side = d.kind === 'skill' ? item.side : d.kind;
  const hasResult = d.kind === 'skill' || d.kind === 'output';
  const [tab, setTab] = useState(d.output ? 'result' : 'setup');
  const set = (patch) => onChange(node.id, patch);
  const copy = () => navigator.clipboard.writeText(d.output || '');
  const save = () => bridge.saveFile(`${(d.title || item.label).replace(/\W+/g, '-').toLowerCase()}.md`, d.output || '');
  const load = async () => { const f = await bridge.openFile(); if (f) set({ fileName: f.name, text: f.content }); };
  const showResult = hasResult && (tab === 'result' || d.kind === 'output');

  return (
    <motion.aside className="inspector paper" initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
      <header className="ins-head">
        <span className={`ins-icon s-${side}`}><NodeIcon name={item.icon} size={24} /></span>
        <div className="ins-titles">
          <input className="title-input" value={d.title ?? item.label} onChange={(e) => set({ title: e.target.value })} />
          <small>{d.kind === 'skill' ? `/${item.cmd} · ${item.hint}` : item.hint}</small>
        </div>
        <button className="icon-btn" onClick={() => onDelete(node.id)} title="Delete node"><Icon name="Trash2" /></button>
        <button className="icon-btn" onClick={onClose} title="Close"><Icon name="X" /></button>
      </header>

      {d.kind === 'skill' && (
        <div className="tabs">
          <button className={tab === 'setup' ? 'on' : ''} onClick={() => setTab('setup')}><Icon name="SlidersHorizontal" size={14} /> Setup</button>
          <button className={tab === 'result' ? 'on' : ''} onClick={() => setTab('result')}><Icon name="Sparkle" size={14} /> Result {d.output ? <i className="dot-mini" /> : null}</button>
        </div>
      )}

      <div className="ins-body">
        {d.kind === 'text' && (
          <label className="field">Content
            <textarea rows={16} value={d.text || ''} placeholder="Paste here…" onChange={(e) => set({ text: e.target.value })} />
            <span className="hint">{(d.text || '').length} characters</span>
          </label>
        )}

        {d.kind === 'file' && (
          <div className="field">
            <button className="btn" onClick={load}><Icon name="FolderOpen" /> {d.fileName ? 'Change file' : 'Choose file'}</button>
            {d.fileName && <span className="hint">Loaded {d.fileName} · {(d.text || '').length} characters</span>}
          </div>
        )}

        {d.kind === 'skill' && tab === 'setup' && (
          <>
            <label className="field">Extra instructions <span className="hint">optional</span>
              <textarea rows={4} value={d.extra || ''} placeholder="e.g. I'm a fresher in Pune, keep it to 1 page" onChange={(e) => set({ extra: e.target.value })} />
            </label>
            <label className="field">Engine
              <select value={d.engineId || ''} onChange={(e) => set({ engineId: e.target.value || undefined })}>
                <option value="">Default engine</option>
                {engines.map((en) => <option key={en.id} value={en.id}>{en.name}{en.model ? ` · ${en.model}` : ''}</option>)}
              </select>
            </label>
            <div className="card-note"><Icon name="Info" size={14} /> This node follows the HireMode <b>/{item.cmd}</b> playbook and uses everything linked into it.</div>
          </>
        )}

        {showResult && (
          <div className="result">
            <div className="result-head">
              <span className={`status-chip st-${d.status || 'idle'}`}>{d.status === 'done' ? 'Done' : d.status === 'running' ? 'Running…' : d.status === 'error' ? 'Error' : 'Not run yet'}</span>
              <span className="grow" />
              {d.output && <><button className="icon-btn" onClick={copy} title="Copy"><Icon name="Copy" /></button><button className="icon-btn" onClick={save} title="Save as file"><Icon name="Download" /></button></>}
            </div>
            {d.error && <div className="error">{d.error}</div>}
            {d.output ? <Markdown text={d.output} /> : <p className="hint">Hit <b>Run</b> to see the result here.</p>}
          </div>
        )}
      </div>
    </motion.aside>
  );
}
