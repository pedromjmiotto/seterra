# Site, Android e Windows

Um código só, três jeitos de abrir.

- **Site instalável:** https://pedromjmiotto.github.io/peterra/ (GitHub Pages). Funciona sem internet depois da primeira visita. Atualiza sozinho; pode ser preciso fechar e abrir. Configuração em `vite.config.ts`.
- **Android:** o APK (`com.seterra.app`, pasta `android/`) é só uma janela para o site. **Mudança no jogo chega ao celular publicando o site, não instalando outro APK.** APK novo só muda ícone, nome e casca.
- **Windows:** Electron (`electron/`), um exe portátil com o jogo dentro. Não se atualiza: precisa do arquivo novo. Pedidos à internet são bloqueados.

O app não pode depender de CDN nem de nada externo durante o jogo.
A assinatura do APK precisa bater com `public/.well-known/assetlinks.json`; se não bater, a barra do navegador aparece.
