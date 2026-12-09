const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('hm', {
  load: () => ipcRenderer.invoke('store:load'),
  save: (d) => ipcRenderer.invoke('store:save', d),
  saveFile: (name, content) => ipcRenderer.invoke('file:save', { name, content }),
  openFile: () => ipcRenderer.invoke('file:open'),
  models: (engine) => ipcRenderer.invoke('engine:models', engine),
  run: (runId, engine, messages) => ipcRenderer.invoke('engine:run', { runId, engine, messages }),
  stop: (runId) => ipcRenderer.invoke('engine:stop', runId),
  onEngineEvent: (cb) => {
    const fn = (_e, msg) => cb(msg);
    ipcRenderer.on('engine:event', fn);
    return () => ipcRenderer.removeListener('engine:event', fn);
  },
  platform: process.platform,
});
