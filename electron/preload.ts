// Preload mínimo: a única ponte exposta ao site é a informação de que roda no Electron.
import { contextBridge } from 'electron'

contextBridge.exposeInMainWorld('seterra', { plataforma: 'electron' })
