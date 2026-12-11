// Processo principal do Electron: abre o app offline, a partir dos arquivos locais.
import { app, BrowserWindow, Menu, session, shell } from 'electron'
import path from 'node:path'

const PASTA_APP = path.join(__dirname, 'app')
const EXTERNO = /^https?:/

// Só arquivos locais podem ser carregados; nada vem da internet.
function bloquearRedesExternas() {
  session.defaultSession.webRequest.onBeforeRequest((detalhes, responder) => {
    const local = detalhes.url.startsWith('file:') || detalhes.url.startsWith('devtools:')
    responder({ cancel: !local })
  })
}

function criarJanela() {
  const janela = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    title: 'Seterra',
    icon: path.join(PASTA_APP, 'icon-512.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })
  // Links externos abrem no navegador do sistema, nunca dentro do app.
  janela.webContents.setWindowOpenHandler(({ url }) => {
    if (EXTERNO.test(url)) void shell.openExternal(url)
    return { action: 'deny' }
  })
  janela.webContents.on('will-navigate', (evento, url) => {
    if (url.startsWith('file:')) return
    evento.preventDefault()
    if (EXTERNO.test(url)) void shell.openExternal(url)
  })
  void janela.loadFile(path.join(PASTA_APP, 'index.html'))
}

app.whenReady().then(() => {
  bloquearRedesExternas()
  Menu.setApplicationMenu(Menu.buildFromTemplate([{ role: 'editMenu' }, { role: 'viewMenu' }]))
  criarJanela()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) criarJanela()
  })
})

app.on('window-all-closed', () => app.quit())
