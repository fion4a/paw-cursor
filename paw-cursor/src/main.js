'use strict';
// Cat Cursor — aplikasi desktop Windows.
// Kucing mengikuti kursor di seluruh layar (overlay transparan tembus klik),
// panel kontrol terpisah untuk ON/OFF + Keluar, ikon tray, shortcut global.
// Tanpa jaringan: tidak ada kode download, tidak ada URL eksternal.
const { app, BrowserWindow, Tray, Menu, globalShortcut, ipcMain, screen, nativeImage, session } = require('electron');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

const state = { on: true, skin: 0, size: 112 };
let controlWin = null;
let overlayWin = null;
let tray = null;
let cursorTimer = null;
let quitting = false;
let shortcutStatus = '';
let mouseHelper = null;
let mouseStatus = '';

function settingsPath() {
  return path.join(app.getPath('userData'), 'settings.json');
}

function loadSettings() {
  try {
    const raw = JSON.parse(fs.readFileSync(settingsPath(), 'utf8'));
    if (typeof raw.on === 'boolean') state.on = raw.on;
    if (Number.isInteger(raw.skin) && raw.skin >= 0 && raw.skin < 8) state.skin = raw.skin;
    if (Number.isFinite(raw.size)) state.size = Math.min(160, Math.max(72, Math.round(raw.size)));
  } catch (_) { /* belum ada settings: pakai default */ }
}

function saveSettings() {
  try {
    fs.mkdirSync(path.dirname(settingsPath()), { recursive: true });
    fs.writeFileSync(settingsPath(), JSON.stringify(state), 'utf8');
  } catch (_) { /* settings gagal disimpan tidak boleh bikin aplikasi error */ }
}

// Gabungan semua monitor, supaya kucing bisa jalan lintas layar.
function virtualBounds() {
  const displays = screen.getAllDisplays();
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const d of displays) {
    minX = Math.min(minX, d.bounds.x);
    minY = Math.min(minY, d.bounds.y);
    maxX = Math.max(maxX, d.bounds.x + d.bounds.width);
    maxY = Math.max(maxY, d.bounds.y + d.bounds.height);
  }
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

function sendState() {
  const payload = { ...state, shortcutStatus, mouseStatus };
  if (controlWin && !controlWin.isDestroyed()) controlWin.webContents.send('state', payload);
  if (overlayWin && !overlayWin.isDestroyed()) {
    const b = virtualBounds();
    overlayWin.webContents.send('config', { ...payload, originX: b.x, originY: b.y });
  }
  if (tray) {
    tray.setToolTip(state.on ? 'Cat Cursor: ON (klik kanan untuk menu)' : 'Cat Cursor: OFF (klik kanan untuk menu)');
    tray.setContextMenu(Menu.buildFromTemplate([
      { label: state.on ? 'Matikan kucing (OFF)' : 'Nyalakan kucing (ON)', click: () => setOn(!state.on) },
      { label: 'Tampilkan panel', click: showControl },
      { type: 'separator' },
      { label: 'Keluar', click: quitApp },
    ]));
  }
}


// Helper mouse Windows: melaporkan klik kiri/kanan/tengah + scroll global,
// karena overlay tembus klik tidak menerima event itu dari Electron.
// Kode sumbernya terbuka di mouse-helper.c (Raw Input, tanpa keyboard hook).
function onMouseLine(line) {
  const action = String(line).trim();
  if (!['left', 'right', 'middle', 'scroll'].includes(action)) return;
  if (overlayWin && !overlayWin.isDestroyed()) {
    overlayWin.webContents.send('mouse-action', action);
  }
}

function startMouseHelper() {
  if (process.platform !== 'win32' || mouseHelper) return;
  const exe = path.join(__dirname, 'mouse-helper.exe');
  try {
    mouseHelper = spawn(exe, [], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] });
  } catch (_) {
    mouseHelper = null;
    mouseStatus = 'Klik/scroll global tidak aktif di perangkat ini.';
    return;
  }
  let buf = '';
  mouseHelper.stdout.on('data', (chunk) => {
    buf += chunk.toString('utf8');
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      onMouseLine(buf.slice(0, i));
      buf = buf.slice(i + 1);
    }
  });
  mouseHelper.on('error', () => {
    mouseHelper = null;
    mouseStatus = 'Klik/scroll global tidak aktif di perangkat ini.';
    sendState();
  });
  mouseHelper.on('exit', () => { mouseHelper = null; });
}

function stopMouseHelper() {
  if (!mouseHelper) return;
  const h = mouseHelper;
  mouseHelper = null;
  try { h.stdin.end(); } catch (_) {}
  try { h.kill(); } catch (_) {}
}

function setOn(on) {
  state.on = !!on;
  saveSettings();
  if (overlayWin && !overlayWin.isDestroyed()) {
    if (state.on) overlayWin.showInactive();
    else overlayWin.hide();
  }
  startCursorPolling();
  if (state.on) startMouseHelper(); else stopMouseHelper();
  sendState();
}

function startCursorPolling() {
  if (cursorTimer) { clearInterval(cursorTimer); cursorTimer = null; }
  if (!state.on) return;
  let lastX = null, lastY = null;
  cursorTimer = setInterval(() => {
    if (!overlayWin || overlayWin.isDestroyed()) return;
    const p = screen.getCursorScreenPoint();
    if (p.x === lastX && p.y === lastY) return;
    lastX = p.x; lastY = p.y;
    overlayWin.webContents.send('cursor', p);
  }, 16);
}

function createOverlay() {
  const b = virtualBounds();
  overlayWin = new BrowserWindow({
    x: b.x, y: b.y, width: b.width, height: b.height,
    transparent: true,
    frame: false,
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    skipTaskbar: true,
    focusable: false,
    hasShadow: false,
    alwaysOnTop: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  // Tembus klik total: semua klik lewat ke aplikasi di bawahnya.
  overlayWin.setIgnoreMouseEvents(true);
  overlayWin.setAlwaysOnTop(true, 'screen-saver');
  overlayWin.loadFile(path.join(__dirname, 'overlay.html'));
  overlayWin.webContents.on('did-finish-load', () => {
    sendState();
    if (state.on) { overlayWin.showInactive(); startMouseHelper(); }
    startCursorPolling();
  });
  overlayWin.on('closed', () => { overlayWin = null; });
}

function refitOverlay() {
  if (!overlayWin || overlayWin.isDestroyed()) return;
  const b = virtualBounds();
  overlayWin.setBounds(b);
  sendState();
}

function showControl() {
  if (!controlWin || controlWin.isDestroyed()) { createControl(); return; }
  if (controlWin.isMinimized()) controlWin.restore();
  controlWin.show();
  controlWin.focus();
}

function createControl() {
  controlWin = new BrowserWindow({
    width: 420,
    height: 780,
    minWidth: 380,
    minHeight: 560,
    title: 'Cat Cursor',
    autoHideMenuBar: true,
    backgroundColor: '#F6F4EF',
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  controlWin.loadFile(path.join(__dirname, 'control.html'));
  controlWin.webContents.on('did-finish-load', sendState);
  // Tombol X panel = keluar aplikasi sepenuhnya. Jelas, tidak nyangkut.
  controlWin.on('close', () => { if (!quitting) quitApp(); });
  controlWin.on('closed', () => { controlWin = null; });
}

function createTray() {
  try {
    const img = nativeImage.createFromPath(path.join(__dirname, 'icon.png'));
    if (img.isEmpty()) return;
    tray = new Tray(img.resize({ width: 32, height: 32 }));
    tray.on('click', () => {
      if (controlWin && controlWin.isVisible()) controlWin.hide();
      else showControl();
    });
  } catch (_) { tray = null; }
}

function quitApp() {
  quitting = true;
  stopMouseHelper();
  if (cursorTimer) clearInterval(cursorTimer);
  try { globalShortcut.unregisterAll(); } catch (_) {}
  app.quit();
}

function registerShortcuts() {
  const okToggle = globalShortcut.register('Control+Alt+Shift+C', () => setOn(!state.on));
  const okQuit = globalShortcut.register('Control+Alt+Shift+Q', quitApp);
  if (!okToggle || !okQuit) {
    shortcutStatus = 'Shortcut global dipakai aplikasi lain; pakai tombol di panel / tray.';
  }
}

function start() {
  if (!app.requestSingleInstanceLock()) { app.quit(); return; }
  app.on('second-instance', showControl);

  app.whenReady().then(() => {
    // Tolak semua izin web (kamera/mikrofon/notifikasi dll): tidak dibutuhkan.
    session.defaultSession.setPermissionRequestHandler((_wc, _perm, cb) => cb(false));
    loadSettings();
    createOverlay();
    createControl();
    createTray();
    registerShortcuts();
    sendState();
    screen.on('display-added', refitOverlay);
    screen.on('display-removed', refitOverlay);
    screen.on('display-metrics-changed', refitOverlay);
  });

  ipcMain.on('set-on', (_e, on) => setOn(on));
  ipcMain.on('set-skin', (_e, skin) => {
    if (Number.isInteger(skin) && skin >= 0 && skin < 8) {
      state.skin = skin; saveSettings(); sendState();
    }
  });
  ipcMain.on('set-size', (_e, size) => {
    if (Number.isFinite(size)) {
      state.size = Math.min(160, Math.max(72, Math.round(size)));
      saveSettings(); sendState();
    }
  });
  ipcMain.on('hide-panel', () => { if (controlWin) controlWin.hide(); });
  ipcMain.on('quit', quitApp);

  app.on('window-all-closed', quitApp);
  app.on('will-quit', () => { try { globalShortcut.unregisterAll(); } catch (_) {} });
}

start();

module.exports = { state, setOn, quitApp, virtualBounds, onMouseLine };
