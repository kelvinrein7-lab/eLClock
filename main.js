const { app, BrowserWindow, Menu, Tray, ipcMain, screen } = require('electron');
const path = require('path');
const { Store } = require('./store');

const BASE_SIZE = {
  digital: { w: 340, h: 170 },
  analog: { w: 260, h: 260 }
};
const PADDING = 40;

let store;
let mainWindow;
let settingsWindow;
let tray;
let moveSaveTimeout;

function computeWindowSize(settings) {
  const base = BASE_SIZE[settings.clockType] || BASE_SIZE.digital;
  const scale = clamp(settings.size, 0.6, 2.0);
  return {
    width: Math.round(base.w * scale + PADDING),
    height: Math.round(base.h * scale + PADDING)
  };
}

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function createMainWindow() {
  const settings = store.all;
  const { width, height } = computeWindowSize(settings);

  const winOptions = {
    width,
    height,
    frame: false,
    transparent: true,
    alwaysOnTop: settings.alwaysOnTop,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    skipTaskbar: false,
    hasShadow: false,
    backgroundColor: '#00000000',
    icon: path.join(__dirname, 'assets', 'icon.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  };

  if (typeof settings.windowX === 'number' && typeof settings.windowY === 'number') {
    winOptions.x = settings.windowX;
    winOptions.y = settings.windowY;
  }

  mainWindow = new BrowserWindow(winOptions);
  mainWindow.setOpacity(clamp(settings.opacity, 0.2, 1.0));
  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));

  if (!winOptions.x) {
    const { width: sw, height: sh } = screen.getPrimaryDisplay().workAreaSize;
    mainWindow.setPosition(sw - width - 24, 24);
  }

  mainWindow.on('move', () => {
    clearTimeout(moveSaveTimeout);
    moveSaveTimeout = setTimeout(() => {
      if (!mainWindow || mainWindow.isDestroyed()) return;
      const [x, y] = mainWindow.getPosition();
      store.set({ windowX: x, windowY: y });
    }, 400);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function buildContextMenu() {
  const settings = store.all;
  return Menu.buildFromTemplate([
    { label: 'eL Clock', enabled: false },
    { type: 'separator' },
    {
      label: 'Digital',
      type: 'radio',
      checked: settings.clockType === 'digital',
      click: () => applySettings({ clockType: 'digital' })
    },
    {
      label: 'Analog',
      type: 'radio',
      checked: settings.clockType === 'analog',
      click: () => applySettings({ clockType: 'analog' })
    },
    { type: 'separator' },
    {
      label: 'Always on Top',
      type: 'checkbox',
      checked: settings.alwaysOnTop,
      click: (item) => applySettings({ alwaysOnTop: item.checked })
    },
    {
      label: 'Settings...',
      click: () => openSettingsWindow()
    },
    { type: 'separator' },
    { label: 'Quit eL Clock', click: () => app.quit() }
  ]);
}

function openSettingsWindow() {
  if (settingsWindow && !settingsWindow.isDestroyed()) {
    settingsWindow.focus();
    return;
  }

  const mainBounds = mainWindow ? mainWindow.getBounds() : null;
  settingsWindow = new BrowserWindow({
    width: 380,
    height: 620,
    x: mainBounds ? clamp(mainBounds.x - 396, 0, 100000) : undefined,
    y: mainBounds ? mainBounds.y : undefined,
    resizable: false,
    minimizable: false,
    maximizable: false,
    title: 'eL Clock - Settings',
    icon: path.join(__dirname, 'assets', 'icon.ico'),
    backgroundColor: '#14141c',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  settingsWindow.setMenuBarVisibility(false);
  settingsWindow.loadFile(path.join(__dirname, 'settings', 'settings.html'));

  settingsWindow.on('closed', () => {
    settingsWindow = null;
  });
}

function applySettings(partial) {
  const updated = store.set(partial);
  broadcastSettings(updated);

  if (mainWindow && !mainWindow.isDestroyed()) {
    if ('alwaysOnTop' in partial) mainWindow.setAlwaysOnTop(updated.alwaysOnTop);
    if ('opacity' in partial) mainWindow.setOpacity(clamp(updated.opacity, 0.2, 1.0));
    if ('clockType' in partial || 'size' in partial) {
      const { width, height } = computeWindowSize(updated);
      mainWindow.setSize(width, height);
    }
  }

  if (tray) tray.setContextMenu(buildContextMenu());

  return updated;
}

function broadcastSettings(settings) {
  for (const win of [mainWindow, settingsWindow]) {
    if (win && !win.isDestroyed()) {
      win.webContents.send('settings-updated', settings);
    }
  }
}

function createTray() {
  tray = new Tray(path.join(__dirname, 'assets', 'icon.ico'));
  tray.setToolTip('eL Clock - Colombo Time');
  tray.setContextMenu(buildContextMenu());
  tray.on('click', () => {
    if (!mainWindow) return;
    if (mainWindow.isVisible()) {
      mainWindow.hide();
    } else {
      mainWindow.show();
    }
  });
}

app.whenReady().then(() => {
  store = new Store();
  createMainWindow();
  createTray();

  mainWindow.webContents.on('context-menu', () => {
    buildContextMenu().popup({ window: mainWindow });
  });
});

app.on('window-all-closed', () => {
  // Keep running in tray; do not quit automatically.
});

ipcMain.handle('get-settings', () => store.all);

ipcMain.handle('update-settings', (_event, partial) => applySettings(partial));

ipcMain.handle('open-settings-window', () => openSettingsWindow());

ipcMain.handle('close-settings-window', () => {
  if (settingsWindow && !settingsWindow.isDestroyed()) settingsWindow.close();
});

ipcMain.handle('quit-app', () => app.quit());

ipcMain.on('move-window-by', (_event, { dx, dy }) => {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  const [x, y] = mainWindow.getPosition();
  mainWindow.setPosition(Math.round(x + dx), Math.round(y + dy));
});
