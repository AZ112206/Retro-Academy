import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('localAI', {
  isAvailable: true,
  generateRaw: (opts) => ipcRenderer.invoke('local-ai:generate-raw', opts || {})
});