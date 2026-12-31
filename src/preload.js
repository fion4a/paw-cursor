'use strict';
// Jembatan aman panel/overlay <-> proses utama. Hanya fungsi ini yang dibuka.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('catAPI', {
  setOn: (on) => ipcRenderer.send('set-on', !!on),
  setSkin: (skin) => ipcRenderer.send('set-skin', skin),
  setSize: (size) => ipcRenderer.send('set-size', size),
  hidePanel: () => ipcRenderer.send('hide-panel'),
  quit: () => ipcRenderer.send('quit'),
  onState: (cb) => ipcRenderer.on('state', (_e, s) => cb(s)),
  onConfig: (cb) => ipcRenderer.on('config', (_e, s) => cb(s)),
  onCursor: (cb) => ipcRenderer.on('cursor', (_e, p) => cb(p)),
  onMouseAction: (cb) => ipcRenderer.on('mouse-action', (_e, a) => cb(a)),
});
