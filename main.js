// Desktop shell for MolSketch (Compact) and MolSketch Chemistry Suite (Expanded).
// Each build copies a prepared folder (build-app/compact or build-app/suite) into app/.
// In the Suite, app/START HERE.html is the start page; each app lives in its own subfolder.
const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path'), fs = require('fs');

function startFile() {
  for (const base of [path.join(__dirname, 'app'), path.join(__dirname, 'build-app', 'suite')]) {
    for (const f of ['START HERE.html', path.join('molsketch', 'index.html')]) {
      const p = path.join(base, f); if (fs.existsSync(p)) return p;
    }
  }
  return path.join(__dirname, 'apps', 'molsketch', 'index.html');
}
let win;
function goHome() { if (win) win.loadFile(startFile()); }
function goBack() { if (!win) return; const h = win.webContents.navigationHistory; if (h && h.canGoBack()) h.goBack(); else goHome(); }

function createWindow() {
  win = new BrowserWindow({
    width: 1500, height: 950, minWidth: 900, minHeight: 600, title: app.getName(),
    icon: path.join(__dirname, 'build', 'icon.png'), backgroundColor: '#0b1020',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false }
  });
  win.loadFile(startFile());
  // web links (PubChem, ChemSpider, GitHub...) open in the normal browser; the apps open inside this window
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (/^https?:/.test(url)) { e.preventDefault(); shell.openExternal(url); } });
  win.webContents.session.on('will-download', item => item.setSaveDialogOptions({ title: 'Save from ' + app.getName() }));
}

const suite = fs.existsSync(path.join(__dirname, 'app', 'START HERE.html')) || !fs.existsSync(path.join(__dirname, 'app'));
Menu.setApplicationMenu(Menu.buildFromTemplate([
  ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []),
  { role: 'fileMenu' }, { role: 'editMenu' },
  ...(suite ? [{ label: 'Go', submenu: [
    { label: 'Start page (all apps)', accelerator: 'CmdOrCtrl+Shift+H', click: goHome },
    { label: 'Back', accelerator: 'Alt+Left', click: goBack }
  ] }] : []),
  { label: 'View', submenu: [{ role: 'reload' }, { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { type: 'separator' }, { role: 'togglefullscreen' }, { role: 'toggleDevTools' }] },
  { role: 'windowMenu' }
]));

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
