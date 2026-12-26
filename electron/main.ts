// Processo principal do Electron: abre o app offline, a partir dos arquivos locais.
import { app, BrowserWindow, Menu, screen, session, shell } from 'electron'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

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
  // Em notebook de 768 px de altura, os 800 passavam da tela e a parte de baixo do quiz ficava escondida.
  const { width, height } = screen.getPrimaryDisplay().workAreaSize
  const janela = new BrowserWindow({
    width: Math.min(1280, width),
    height: Math.min(800, height),
    // Cabe em metade de uma tela pequena: o app funciona a partir de 320 px.
    minWidth: 480,
    minHeight: 480,
    title: 'PeTerra',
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
    // Só as telas do jogo: um arquivo solto em cima da janela abria no lugar dele, sem jeito de voltar.
    if (url.startsWith(pathToFileURL(PASTA_APP).href)) return
    evento.preventDefault()
    if (EXTERNO.test(url)) void shell.openExternal(url)
  })
  void janela.loadFile(path.join(PASTA_APP, 'index.html'))
}

// Dois cliques seguidos no ícone abriam dois jogos gravando no mesmo progresso: o segundo só traz o primeiro para a frente.
if (!app.requestSingleInstanceLock()) app.exit()
app.on('second-instance', () => {
  const [janela] = BrowserWindow.getAllWindows()
  if (janela?.isMinimized()) janela.restore()
  janela?.focus()
})

app.whenReady().then(() => {
  bloquearRedesExternas()
  Menu.setApplicationMenu(Menu.buildFromTemplate([{ role: 'editMenu' }, { role: 'viewMenu' }]))
  criarJanela()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) criarJanela()
  })
})

app.on('window-all-closed', () => app.quit())
