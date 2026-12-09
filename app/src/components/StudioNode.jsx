import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import Icon from './Icon.jsx';
import { findItem } from '../lib/catalog.js';

const plain = (t) => String(t).replace(/```[a-z]*\n?/g, '').replace(/[#*_`>|]/g, '').replace(/\n{2,}/g, '\n').trim();
const STATUS = { idle: '', running: 'running', done: 'done ✓', error: 'error' };

function StudioNode({ data, selected }) {
  const item = findItem(data) || {};
  const side = data.kind === 'skill' ? item.side : data.kind;
  const preview = data.kind === 'text' ? data.text : data.kind === 'file' ? data.fileName || 'No file yet' : data.output;
  return (
    <div className={`node node-${side} ${selected ? 'sel' : ''} st-${data.status || 'idle'}`}>
      {data.kind !== 'text' && data.kind !== 'file' && <Handle type="target" position={Position.Left} />}
      <div className="node-head">
        <span className="node-icon"><Icon name={item.icon} size={15} /></span>
        <div className="node-titles">
          <b>{data.title || item.label}</b>
          <small>{data.kind === 'skill' ? `/${item.cmd}` : data.kind === 'output' ? 'result' : `${data.kind} input`}</small>
        </div>
        {data.status && data.status !== 'idle' && <span className={`pill pill-${data.status}`}>{STATUS[data.status]}</span>}
      </div>
      {preview ? <div className="node-preview">{plain(preview).slice(0, 160)}</div> : null}
      {data.status === 'running' && <div className="node-bar"><i /></div>}
      {data.kind !== 'output' && <Handle type="source" position={Position.Right} />}
    </div>
  );
}
export default memo(StudioNode);
