const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('localAI', {
  isAvailable: true,
  generateRaw: (opts) => ipcRenderer.invoke('local-ai:generate-raw', opts || {})
});