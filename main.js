// Desktop shell for MolSketch and StickerLab: opens the web app (app/index.html) in its own window.
// Each build copies one app (apps/molsketch or apps/stickerlab) into app/.
const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1500, height: 950, minWidth: 900, minHeight: 600,
    title: app.getName(),
    icon: path.join(__dirname, 'build', 'icon.png'),
    backgroundColor: '#ffffff',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false }
  });
  const fs = require('fs');
  const built = path.join(__dirname, 'app', 'index.html');          // inside a packaged build
  const dev = path.join(__dirname, 'apps', process.env.APP || 'molsketch', 'index.html'); // npm start
  win.loadFile(fs.existsSync(built) ? built : dev);
  // Links to PubChem, ChemSpider, the NMR Suite etc. open in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (/^https?:/.test(url)) { e.preventDefault(); shell.openExternal(url); } });
  // Downloads (PNG, SVG, MOL, CDXML, project files) get a normal "Save as" dialog
  win.webContents.session.on('will-download', item => item.setSaveDialogOptions({ title: 'Save from ' + app.getName() }));
}

Menu.setApplicationMenu(Menu.buildFromTemplate([
  ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []),
  { role: 'fileMenu' }, { role: 'editMenu' },
  { label: 'View', submenu: [{ role: 'reload' }, { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { type: 'separator' }, { role: 'togglefullscreen' }, { role: 'toggleDevTools' }] },
  { role: 'windowMenu' }
]));

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
