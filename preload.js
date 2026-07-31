const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('elClock', {
  getSettings: () => ipcRenderer.invoke('get-settings'),
  updateSettings: (partial) => ipcRenderer.invoke('update-settings', partial),
  openSettings: () => ipcRenderer.invoke('open-settings-window'),
  moveWindowBy: (dx, dy) => ipcRenderer.send('move-window-by', { dx, dy }),
  closeSettings: () => ipcRenderer.invoke('close-settings-window'),
  quit: () => ipcRenderer.invoke('quit-app'),
  onSettingsUpdated: (callback) => {
    const listener = (_event, settings) => callback(settings);
    ipcRenderer.on('settings-updated', listener);
    return () => ipcRenderer.removeListener('settings-updated', listener);
  }
});
