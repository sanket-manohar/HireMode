// HireMode Studio: desktop shell. Everything stays on this computer.
const { app, BrowserWindow, ipcMain, safeStorage, shell, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

const DATA_FILE = () => path.join(app.getPath('userData'), 'hiremode-data.json');
const running = new Map(); // runId -> AbortController

function readData() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE(), 'utf8')); } catch { return {}; }
}
function writeData(data) {
  fs.mkdirSync(path.dirname(DATA_FILE()), { recursive: true });
  fs.writeFileSync(DATA_FILE(), JSON.stringify(data, null, 2));
}

// Keys are encrypted with the OS keychain when available.
const seal = (s) => (s && safeStorage.isEncryptionAvailable() ? 'enc:' + safeStorage.encryptString(s).toString('base64') : s || '');
const unseal = (s) => (s && s.startsWith('enc:') ? safeStorage.decryptString(Buffer.from(s.slice(4), 'base64')) : s || '');

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1000, minHeight: 640,
    backgroundColor: '#0E0B1A',
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    autoHideMenuBar: true,
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  if (process.env.VITE_DEV) win.loadURL('http://localhost:5173');
  else win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
}

// ---- storage ----
ipcMain.handle('store:load', () => {
  const d = readData();
  if (d.engines) d.engines = d.engines.map((e) => ({ ...e, apiKey: unseal(e.apiKey) }));
  return d;
});
ipcMain.handle('store:save', (_e, d) => {
  const copy = { ...d };
  if (copy.engines) copy.engines = copy.engines.map((e) => ({ ...e, apiKey: seal(e.apiKey) }));
  writeData(copy);
  return true;
});

// ---- export a result ----
ipcMain.handle('file:save', async (_e, { name, content }) => {
  const { canceled, filePath } = await dialog.showSaveDialog({ defaultPath: name });
  if (canceled || !filePath) return false;
  fs.writeFileSync(filePath, content);
  return true;
});
ipcMain.handle('file:open', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({ properties: ['openFile'], filters: [{ name: 'Text', extensions: ['txt', 'md', 'csv', 'json'] }] });
  if (canceled || !filePaths[0]) return null;
  return { name: path.basename(filePaths[0]), content: fs.readFileSync(filePaths[0], 'utf8') };
});

// ---- engines (any OpenAI-compatible chat endpoint) ----
ipcMain.handle('engine:models', async (_e, engine) => {
  const res = await fetch(engine.baseUrl.replace(/\/$/, '') + '/models', { headers: authHeaders(engine) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const j = await res.json();
  return (j.data || j.models || []).map((m) => m.id || m.name).filter(Boolean);
});

ipcMain.handle('engine:run', async (event, { runId, engine, messages }) => {
  const ctrl = new AbortController();
  running.set(runId, ctrl);
  const send = (type, payload) => event.sender.send('engine:event', { runId, type, payload });
  try {
    const res = await fetch(engine.baseUrl.replace(/\/$/, '') + '/chat/completions', {
      method: 'POST',
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', ...authHeaders(engine) },
      body: JSON.stringify({ model: engine.model, messages, stream: true, temperature: 0.5 }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = '', full = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split('\n');
      buf = lines.pop();
      for (const line of lines) {
        const t = line.trim();
        if (!t.startsWith('data:')) continue;
        const data = t.slice(5).trim();
        if (data === '[DONE]') continue;
        try {
          const delta = JSON.parse(data).choices?.[0]?.delta?.content || '';
          if (delta) { full += delta; send('delta', delta); }
        } catch { /* partial line */ }
      }
    }
    send('done', full);
    return full;
  } catch (err) {
    send('error', String(err.message || err));
    throw err;
  } finally {
    running.delete(runId);
  }
});
ipcMain.handle('engine:stop', (_e, runId) => { running.get(runId)?.abort(); return true; });

function authHeaders(engine) {
  const key = engine.apiKey;
  if (!key) return {};
  return { Authorization: `Bearer ${key}`, 'x-api-key': key };
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
