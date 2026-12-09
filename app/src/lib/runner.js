import { CORE_RULES, findItem } from './catalog.js';
import { bridge, onEngineEvent } from './bridge.js';
import { demoStream } from './engines.js';

// Order nodes so every node runs after the nodes that feed it.
export function order(nodes, edges) {
  const indeg = new Map(nodes.map((n) => [n.id, 0]));
  edges.forEach((e) => indeg.set(e.target, (indeg.get(e.target) || 0) + 1));
  const q = nodes.filter((n) => !indeg.get(n.id)).sort((a, b) => a.position.y - b.position.y);
  const out = [];
  while (q.length) {
    const n = q.shift(); out.push(n);
    edges.filter((e) => e.source === n.id).forEach((e) => {
      indeg.set(e.target, indeg.get(e.target) - 1);
      if (indeg.get(e.target) === 0) q.push(nodes.find((x) => x.id === e.target));
    });
  }
  if (out.length !== nodes.length) throw new Error('Your flow has a loop. Remove one link and try again.');
  return out;
}

const label = (n) => n.data.title || findItem(n.data)?.label || n.data.kind;

export function gatherInputs(node, nodes, edges, results) {
  return edges
    .filter((e) => e.target === node.id)
    .map((e) => nodes.find((n) => n.id === e.source))
    .filter(Boolean)
    .map((src) => `### ${label(src)}\n${results[src.id] ?? ''}`)
    .join('\n\n');
}

export function buildMessages(node, inputs) {
  const item = findItem(node.data);
  const system = `${CORE_RULES}\n\n---\n\n${item.rules}\n\nYou are running inside a visual flow. Give the full result now. Do not ask questions; if something is missing, state your assumption in one line and continue.`;
  const user = [`Command: ${item.cmd}`, node.data.extra ? `Extra instructions: ${node.data.extra}` : '', inputs ? `Inputs:\n\n${inputs}` : 'No inputs connected.'].filter(Boolean).join('\n\n');
  return [{ role: 'system', content: system }, { role: 'user', content: user }];
}

// Runs one skill node and streams text to onDelta. Returns the full text.
export async function runSkill({ node, engine, messages, onDelta, signal }) {
  if (engine.type === 'demo') {
    let full = '';
    for await (const c of demoStream(node.data.cmd)) { if (signal?.aborted) throw new Error('Stopped'); full += c; onDelta(full); }
    return full;
  }
  const runId = crypto.randomUUID();
  let full = '';
  const off = onEngineEvent((m) => { if (m.runId === runId && m.type === 'delta') { full += m.payload; onDelta(full); } });
  const abort = () => bridge.stop(runId);
  signal?.addEventListener('abort', abort);
  try { return await bridge.run(runId, engine, messages); }
  finally { off(); signal?.removeEventListener('abort', abort); }
}
