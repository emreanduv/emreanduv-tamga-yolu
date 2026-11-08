// Tamga Yolu masaüstü kabuğu (Steam için Windows / Mac / Linux)
// Oyun dist/index.html'den tek dosya olarak gelir; klavye ve oyun kolu desteği oyunun içinde.
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function pencere() {
  const w = new BrowserWindow({
    width: 1280, height: 900, minWidth: 640, minHeight: 600,
    backgroundColor: '#120d08', title: 'Tamga Yolu', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true },
  });
  Menu.setApplicationMenu(null);
  w.loadFile(path.join(__dirname, 'oyun', 'index.html'));
  // F11 ya da Alt+Enter: tam ekran
  w.webContents.on('before-input-event', (e, g) => {
    if (g.type === 'keyDown' && (g.key === 'F11' || (g.alt && g.key === 'Enter'))) { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); }
  });
}
app.whenReady().then(pencere);
app.on('window-all-closed', () => app.quit());
