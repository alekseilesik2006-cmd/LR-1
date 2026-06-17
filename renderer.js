const { ipcRenderer } = require('electron');

ipcRenderer.on('cpu', (event, data) => {
  document.getElementById('cpu').innerHTML = Number(data).toFixed(2);
});

ipcRenderer.on('mem', (event, data) => {
  document.getElementById('mem').innerHTML = Number(data).toFixed(2);
});

ipcRenderer.on('total-mem', (event, data) => {
  document.getElementById('total-mem').innerHTML = Number(data).toFixed(0);
});
