import { useState } from 'react';
import Modal from './Modal.jsx';
import Icon from './Icon.jsx';
import { PRESETS, newEngine } from '../lib/engines.js';
import { bridge } from '../lib/bridge.js';

export default function EnginesModal({ engines, defaultId, onChange, onDefault, onClose }) {
  const [sel, setSel] = useState(engines.find((e) => e.id === defaultId)?.id || engines[0]?.id);
  const [models, setModels] = useState([]);
  const [status, setStatus] = useState('');
  const cur = engines.find((e) => e.id === sel);
  const update = (patch) => onChange(engines.map((e) => (e.id === sel ? { ...e, ...patch } : e)));
  const add = (p) => { const e = newEngine(p); onChange([...engines, e]); setSel(e.id); setModels([]); setStatus(''); };
  const remove = () => { const rest = engines.filter((e) => e.id !== sel); onChange(rest); setSel(rest[0]?.id); };
  const test = async () => {
    setStatus('checking…');
    try { const m = await bridge.models(cur); setModels(m); setStatus(`connected ✓ ${m.length} models found`); }
    catch (e) { setStatus(`can't reach it: ${e.message}`); }
  };

  return (
    <Modal title="Engines" onClose={onClose} wide>
      <div className="engines">
        <div className="engine-list">
          {engines.map((e) => (
            <button key={e.id} className={`engine-item ${e.id === sel ? 'on' : ''}`} onClick={() => { setSel(e.id); setModels([]); setStatus(''); }}>
              <span className={`dot ${e.local ? 'local' : 'cloud'}`} />
              <span><b>{e.name}</b><small>{e.model || 'no model set'}</small></span>
              {e.id === defaultId && <span className="tag tag-any">default</span>}
            </button>
          ))}
          <h4>Add engine</h4>
          <div className="preset-grid">
            {PRESETS.map((p) => <button key={p.type} className="preset" onClick={() => add(p)}><span className={`dot ${p.local ? 'local' : 'cloud'}`} /> {p.name}</button>)}
          </div>
        </div>

        {cur ? (
          <div className="engine-form">
            <p className="note">{cur.local ? 'Runs on this computer. Nothing leaves your machine.' : 'Sends the flow inputs to this service using your own key.'}<br />{cur.note}</p>
            <label className="field">Name<input value={cur.name} onChange={(e) => update({ name: e.target.value })} /></label>
            {cur.type !== 'demo' && (
              <>
                <label className="field">Server URL<input value={cur.baseUrl} onChange={(e) => update({ baseUrl: e.target.value })} /></label>
                {!cur.local && <label className="field">API key<input type="password" value={cur.apiKey} placeholder="stored encrypted on this computer" onChange={(e) => update({ apiKey: e.target.value })} /></label>}
                <label className="field">Model
                  <input list="models" value={cur.model} onChange={(e) => update({ model: e.target.value })} />
                  <datalist id="models">{models.map((m) => <option key={m} value={m} />)}</datalist>
                </label>
                <div className="row"><button className="btn" onClick={test}><Icon name="Plug" /> Test connection</button><span className="muted">{status}</span></div>
              </>
            )}
            <div className="row end">
              <button className="btn ghost" onClick={remove}><Icon name="Trash2" /> Remove</button>
              <button className="btn primary" onClick={() => onDefault(cur.id)} disabled={cur.id === defaultId}><Icon name="Star" /> Use as default</button>
            </div>
          </div>
        ) : <p className="muted">Add an engine to get started.</p>}
      </div>
    </Modal>
  );
}
