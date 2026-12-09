import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import NodeIcon from './NodeIcon.jsx';
import Icon from './Icon.jsx';
import { findItem } from '../lib/catalog.js';

// Square node, icon in the middle, label underneath.
function StudioNode({ data, selected }) {
  const item = findItem(data) || {};
  const side = data.kind === 'skill' ? item.side : data.kind;
  const isInput = data.kind === 'text' || data.kind === 'file';
  const filled = isInput ? !!(data.text && data.text.trim()) : !!data.output;
  return (
    <div className={`nwrap ${selected ? 'sel' : ''}`}>
      <div className={`node s-${side} st-${data.status || 'idle'} ${isInput ? 'is-input' : ''} ${data.kind === 'output' ? 'is-output' : ''}`}>
        {!isInput && <Handle type="target" position={Position.Left} />}
        <NodeIcon name={item.icon} size={34} />
        {data.status === 'done' && <span className="badge ok"><Icon name="Check" size={11} /></span>}
        {data.status === 'error' && <span className="badge err"><Icon name="X" size={11} /></span>}
        {data.status === 'running' && <span className="spin" />}
        {isInput && <span className={`fill ${filled ? 'on' : ''}`} title={filled ? 'Has content' : 'Empty: click to add'} />}
        {data.kind !== 'output' && <Handle type="source" position={Position.Right} />}
      </div>
      <div className="nlabel">
        <b>{data.title || item.label}</b>
        <small>{data.kind === 'skill' ? `/${item.cmd}` : isInput ? (filled ? 'ready' : 'empty') : 'result'}</small>
      </div>
    </div>
  );
}
export default memo(StudioNode);
