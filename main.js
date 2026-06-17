const { app, BrowserWindow } = require('electron');
const path = require('path');
const osUtils = require('os-utils');
const os = require('os');

if (require('electron-squirrel-startup')) {
  app.quit();
}

let mainWindow;
let monitorTimer;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 400,
    title: 'CPU Monitor',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  mainWindow.webContents.on('devtools-opened', () => {
    mainWindow.webContents.closeDevTools();
  });

  console.log('Platform:', process.platform);
  console.log('Architecture:', process.arch);
  console.log('CPU model:', os.cpus()[0]?.model || 'Unknown');
  console.log('CPU cores:', os.cpus().length);
  console.log('OS type:', os.type());
  console.log('OS release:', os.release());

  monitorTimer = setInterval(() => {
    osUtils.cpuUsage((usage) => {
      const cpuPercent = usage * 100;
      const freeMemPercent = osUtils.freememPercentage() * 100;
      const totalMemGb = osUtils.totalmem() / 1024;

      console.log('CPU Usage (%):', cpuPercent.toFixed(2));
      console.log('Mem Usage (%):', freeMemPercent.toFixed(2));
      console.log('Total Mem (GB):', totalMemGb.toFixed(0));
      console.log('Platform:', process.platform);

      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.webContents.send('cpu', cpuPercent);
        mainWindow.webContents.send('mem', freeMemPercent);
        mainWindow.webContents.send('total-mem', totalMemGb);
      }
    });
  }, 1000);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (monitorTimer) {
    clearInterval(monitorTimer);
  }
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
