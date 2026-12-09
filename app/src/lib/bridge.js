// Talks to the desktop shell. Falls back to the browser for `npm run web`.
const desk = typeof window !== 'undefined' ? window.hm : null;
export const isDesktop = !!desk;

const listeners = new Set();
if (desk) desk.onEngineEvent((m) => listeners.forEach((l) => l(m)));
const emit = (m) => listeners.forEach((l) => l(m));
export const onEngineEvent = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

const webRuns = new Map();

export const bridge = {
  load: async () => (desk ? desk.load() : JSON.parse(localStorage.getItem('hiremode') || '{}')),
  save: async (d) => (desk ? desk.save(d) : localStorage.setItem('hiremode', JSON.stringify(d))),
  saveFile: async (name, content) => {
    if (desk) return desk.saveFile(name, content);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type: 'text/plain' }));
    a.download = name; a.click();
    return true;
  },
  openFile: async () => {
    if (desk) return desk.openFile();
    return new Promise((resolve) => {
      const i = document.createElement('input');
      i.type = 'file'; i.accept = '.txt,.md,.csv,.json';
      i.onchange = async () => { const f = i.files[0]; resolve(f ? { name: f.name, content: await f.text() } : null); };
      i.click();
    });
  },
  models: async (engine) => {
    if (desk) return desk.models(engine);
    const r = await fetch(engine.baseUrl.replace(/\/$/, '') + '/models', { headers: engine.apiKey ? { Authorization: `Bearer ${engine.apiKey}` } : {} });
    const j = await r.json();
    return (j.data || []).map((m) => m.id);
  },
  run: async (runId, engine, messages) => {
    if (desk) return desk.run(runId, engine, messages);
    // Browser preview: same streaming protocol, no desktop shell.
    const ctrl = new AbortController(); webRuns.set(runId, ctrl);
    try {
      const res = await fetch(engine.baseUrl.replace(/\/$/, '') + '/chat/completions', {
        method: 'POST', signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json', ...(engine.apiKey ? { Authorization: `Bearer ${engine.apiKey}` } : {}) },
        body: JSON.stringify({ model: engine.model, messages, stream: true }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const reader = res.body.getReader(); const dec = new TextDecoder(); let buf = '', full = '';
      for (;;) {
        const { value, done } = await reader.read(); if (done) break;
        buf += dec.decode(value, { stream: true }); const lines = buf.split('\n'); buf = lines.pop();
        for (const l of lines) {
          const t = l.trim(); if (!t.startsWith('data:') || t.includes('[DONE]')) continue;
          try { const d = JSON.parse(t.slice(5)).choices?.[0]?.delta?.content || ''; if (d) { full += d; emit({ runId, type: 'delta', payload: d }); } } catch {}
        }
      }
      emit({ runId, type: 'done', payload: full }); return full;
    } catch (e) { emit({ runId, type: 'error', payload: String(e.message || e) }); throw e; }
    finally { webRuns.delete(runId); }
  },
  stop: async (runId) => (desk ? desk.stop(runId) : webRuns.get(runId)?.abort()),
};
