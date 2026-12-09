import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ReactFlow, ReactFlowProvider, Background, Controls, MiniMap, useNodesState, useEdgesState, useReactFlow, addEdge, MarkerType } from '@xyflow/react';
import { AnimatePresence, motion } from 'framer-motion';
import StudioNode from './components/StudioNode.jsx';
import Palette from './components/Palette.jsx';
import Inspector from './components/Inspector.jsx';
import EnginesModal from './components/EnginesModal.jsx';
import TemplatesModal from './components/TemplatesModal.jsx';
import Icon from './components/Icon.jsx';
import logo from './assets/logo.svg';
import { bridge } from './lib/bridge.js';
import { DEFAULT_ENGINES } from './lib/engines.js';
import { TEMPLATES } from './lib/templates.js';
import { order, gatherInputs, buildMessages, runSkill } from './lib/runner.js';

const nodeTypes = { studio: StudioNode };
const edgeDefaults = { type: 'smoothstep', markerEnd: { type: MarkerType.ArrowClosed, width: 18, height: 18, color: '#A78BFA' } };
const uid = () => Math.random().toString(36).slice(2, 9);
const withArrows = (edges) => edges.map((e) => ({ ...edgeDefaults, ...e, animated: false }));
const clean = (nodes) => nodes.map(({ id, type, position, data }) => ({ id, type, position, data: { ...data, status: undefined } }));

function Studio() {
  const [ready, setReady] = useState(false);
  const [flows, setFlows] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [engines, setEngines] = useState(DEFAULT_ENGINES);
  const [defaultEngine, setDefaultEngine] = useState(DEFAULT_ENGINES[0].id);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selected, setSelected] = useState(null);
  const [modal, setModal] = useState(null);
  const [running, setRunning] = useState(false);
  const [toast, setToast] = useState('');
  const abortRef = useRef(null);
  const { screenToFlowPosition, fitView } = useReactFlow();

  // ---------- load + autosave (local only) ----------
  useEffect(() => {
    bridge.load().then((d) => {
      if (d.engines?.length) setEngines(d.engines);
      if (d.defaultEngine) setDefaultEngine(d.defaultEngine);
      let fl = d.flows;
      if (!fl?.length) { const t = TEMPLATES[0]; fl = [{ id: uid(), name: t.name, ...t.build() }]; }
      setFlows(fl);
      const act = fl.find((f) => f.id === d.activeId) || fl[0];
      setActiveId(act.id); setNodes(act.nodes); setEdges(withArrows(act.edges));
      setReady(true);
      setTimeout(() => fitView({ padding: 0.25, duration: 600 }), 80);
    });
  }, []);

  const current = useMemo(() => flows.map((f) => (f.id === activeId ? { ...f, nodes: clean(nodes), edges } : f)), [flows, activeId, nodes, edges]);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => bridge.save({ flows: current, activeId, engines, defaultEngine }), 500);
    return () => clearTimeout(t);
  }, [current, engines, defaultEngine, ready]);

  const flash = (m) => { setToast(m); setTimeout(() => setToast(''), 2600); };

  // ---------- flows ----------
  const openFlow = (id) => {
    setFlows(current);
    const f = current.find((x) => x.id === id);
    setActiveId(id); setNodes(f.nodes); setEdges(withArrows(f.edges)); setSelected(null);
    setTimeout(() => fitView({ padding: 0.25, duration: 500 }), 50);
  };
  const addFromTemplate = (t) => {
    const f = { id: uid(), name: t.name, ...t.build() };
    setFlows([...current, f]); setActiveId(f.id); setNodes(f.nodes); setEdges(withArrows(f.edges)); setSelected(null); setModal(null);
    setTimeout(() => fitView({ padding: 0.25, duration: 600 }), 50);
  };
  const renameFlow = (name) => setFlows(current.map((f) => (f.id === activeId ? { ...f, name } : f)));
  const deleteFlow = () => {
    if (current.length < 2) return flash('Keep at least one flow');
    const rest = current.filter((f) => f.id !== activeId);
    setFlows(rest); setActiveId(rest[0].id); setNodes(rest[0].nodes); setEdges(withArrows(rest[0].edges)); setSelected(null);
  };

  // ---------- nodes ----------
  const patchNode = useCallback((id, patch) => setNodes((ns) => ns.map((n) => (n.id === id ? { ...n, data: { ...n.data, ...patch } } : n))), [setNodes]);
  const addNode = (item, position) => {
    const data = item.kind === 'skill' ? { kind: 'skill', cmd: item.cmd } : { kind: item.kind, title: item.label };
    const pos = position || screenToFlowPosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    const n = { id: uid(), type: 'studio', position: pos, data };
    setNodes((ns) => [...ns, n]); setSelected(n.id);
  };
  const onDrop = (e) => {
    e.preventDefault();
    const raw = e.dataTransfer.getData('application/hiremode');
    if (raw) addNode(JSON.parse(raw), screenToFlowPosition({ x: e.clientX - 110, y: e.clientY - 30 }));
  };
  const onConnect = useCallback((c) => setEdges((es) => addEdge({ ...c, ...edgeDefaults }, es)), [setEdges]);
  const deleteNode = (id) => { setNodes((ns) => ns.filter((n) => n.id !== id)); setEdges((es) => es.filter((e) => e.source !== id && e.target !== id)); setSelected(null); };

  // ---------- run ----------
  const engineFor = (n) => engines.find((e) => e.id === n.data.engineId) || engines.find((e) => e.id === defaultEngine) || engines[0];
  const run = async () => {
    if (running) { abortRef.current?.abort(); return; }
    let plan;
    try { plan = order(nodes, edges); } catch (e) { return flash(e.message); }
    if (!plan.some((n) => n.data.kind === 'skill')) return flash('Add at least one skill node first');
    const ctrl = new AbortController(); abortRef.current = ctrl;
    setRunning(true);
    setNodes((ns) => ns.map((n) => ({ ...n, data: { ...n.data, status: 'idle', error: undefined, ...(n.data.kind !== 'text' && n.data.kind !== 'file' ? { output: '' } : {}) } })));
    const results = {};
    try {
      for (const n of plan) {
        if (ctrl.signal.aborted) break;
        const { kind } = n.data;
        if (kind === 'text' || kind === 'file') { results[n.id] = n.data.text || ''; continue; }
        setEdges((es) => es.map((e) => ({ ...e, animated: e.target === n.id, className: e.target === n.id ? 'live' : e.className })));
        patchNode(n.id, { status: 'running' });
        const inputs = gatherInputs(n, nodes, edges, results);
        if (kind === 'output') {
          results[n.id] = edges.filter((e) => e.target === n.id).map((e) => results[e.source]).filter(Boolean).join('\n\n---\n\n');
          patchNode(n.id, { status: 'done', output: results[n.id] });
          setEdges((es) => es.map((e) => (e.target === n.id ? { ...e, animated: false, className: 'done' } : e)));
          continue;
        }
        const engine = engineFor(n);
        if (!engine) throw new Error('Add an engine first');
        try {
          results[n.id] = await runSkill({ node: n, engine, messages: buildMessages(n, inputs), signal: ctrl.signal, onDelta: (t) => patchNode(n.id, { output: t }) });
          patchNode(n.id, { status: 'done', output: results[n.id] });
        } catch (err) {
          patchNode(n.id, { status: 'error', error: ctrl.signal.aborted ? 'Stopped' : `${err.message}. Check the engine in Engines.` });
          throw err;
        }
        setEdges((es) => es.map((e) => (e.target === n.id ? { ...e, animated: false, className: 'done' } : e)));
      }
      if (!ctrl.signal.aborted) flash('Flow done ✓ click a node to see its result');
    } catch (e) {
      if (!ctrl.signal.aborted) flash('Flow stopped: ' + e.message);
    } finally {
      setRunning(false);
      setEdges((es) => es.map((e) => ({ ...e, animated: false })));
    }
  };

  const selNode = nodes.find((n) => n.id === selected);
  const activeFlow = current.find((f) => f.id === activeId);
  const defEngine = engines.find((e) => e.id === defaultEngine);

  return (
    <div className={`app ${bridge && window.hm?.platform === 'darwin' ? 'mac' : ''}`}>
      <header className="topbar">
        <div className="brand"><img src={logo} alt="" /><span>HireMode <em>Studio</em></span></div>
        <div className="flow-switch">
          <span className="flow-pick"><Icon name="ChevronDown" size={15} /><select value={activeId || ''} onChange={(e) => openFlow(e.target.value)}>
            {current.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
          </select></span>
          <input className="flow-name" value={activeFlow?.name || ''} onChange={(e) => renameFlow(e.target.value)} />
          <button className="icon-btn" title="New flow" onClick={() => setModal('templates')}><Icon name="Plus" /></button>
          <button className="icon-btn" title="Delete flow" onClick={deleteFlow}><Icon name="Trash2" /></button>
        </div>
        <div className="actions">
          <button className="btn ghost" onClick={() => setModal('templates')}><Icon name="LayoutTemplate" /> Templates</button>
          <button className="btn ghost" onClick={() => setModal('engines')}>
            <span className={`dot ${defEngine?.local ? 'local' : 'cloud'}`} /> {defEngine ? defEngine.name : 'Engines'}
          </button>
          <motion.button className={`btn run ${running ? 'stop' : ''}`} onClick={run} whileTap={{ scale: 0.96 }}>
            <Icon name={running ? 'Square' : 'Play'} /> {running ? 'Stop' : 'Run'}
          </motion.button>
        </div>
      </header>

      <div className="body">
        <Palette onAdd={(i) => addNode(i)} />
        <main className="canvas" onDrop={onDrop} onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; }}>
          <ReactFlow
            nodes={nodes} edges={edges} nodeTypes={nodeTypes}
            onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect}
            onNodeClick={(_, n) => setSelected(n.id)} onPaneClick={() => setSelected(null)}
            defaultEdgeOptions={edgeDefaults} colorMode="dark" fitView minZoom={0.3} maxZoom={1.8}
            proOptions={{ hideAttribution: true }} deleteKeyCode={['Delete', 'Backspace']}
          >
            <Background variant="dots" gap={22} size={1.6} color="#2E2650" />
            <MiniMap pannable zoomable nodeColor={(n) => (n.data.kind === 'skill' ? '#A78BFA' : n.data.kind === 'output' ? '#FDBA74' : '#D9F99D')} maskColor="rgba(14,11,26,.7)" />
            <Controls showInteractive={false} />
          </ReactFlow>
          {!nodes.length && (
            <div className="empty"><h2>⚡ empty canvas</h2><p>drag nodes from the left, or pick a template</p>
              <button className="btn primary" onClick={() => setModal('templates')}>Browse templates</button></div>
          )}
        </main>
        <AnimatePresence>
          {selNode && <Inspector key={selNode.id} node={selNode} engines={engines} onChange={patchNode} onDelete={deleteNode} onClose={() => setSelected(null)} />}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {modal === 'templates' && <TemplatesModal onPick={addFromTemplate} onClose={() => setModal(null)} />}
        {modal === 'engines' && <EnginesModal engines={engines} defaultId={defaultEngine} onChange={setEngines} onDefault={setDefaultEngine} onClose={() => setModal(null)} />}
        {toast && <motion.div className="toast" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}>{toast}</motion.div>}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return <ReactFlowProvider><Studio /></ReactFlowProvider>;
}
