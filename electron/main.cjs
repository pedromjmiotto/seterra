// Processo principal do Electron: abre o app offline a partir da pasta dist.
const { app, BrowserWindow } = require('electron')
const path = require('node:path')

function criarJanela() {
  const janela = new BrowserWindow({
    width: 1100,
    height: 800,
    title: 'Seterra',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true },
  })
  janela.loadFile(path.join(__dirname, '..', 'dist', 'index.html'))
}

app.whenReady().then(() => {
  criarJanela()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) criarJanela()
  })
})

app.on('window-all-closed', () => app.quit())
