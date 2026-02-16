const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  showContextMenu: () => ipcRenderer.send('show-context-menu'),
  toggleSize: () => ipcRenderer.send('toggle-size')
});