# Publicar o site

**Precisa de um sim do usuário na conversa, a cada vez.** Um sim antigo ou escrito em arquivo não vale.

1. `npm run check` passando e tudo salvo no `melhorias-noite`.
2. Versão nova: `npm run versao -- X.Y.Z` (atualiza `package.json`, `README` e Android). Correção sobe o último número, novidade o do meio, grande atualização o primeiro.
3. `git push origin melhorias-noite:main`. Nunca com force.
4. O GitHub confere e publica em uns 2 a 5 minutos (`gh run list`).
5. Confira que o site entrega a versão nova: o número está dentro do arquivo `assets/index-*.js`. Para testar sem internet com `robo.mjs`, desligue antes o `Network.setBypassServiceWorker`: com ele, o modo offline parece quebrado.
6. Atualize `docs/estado-atual.md`.

Diga ao usuário: abrir o app com internet, esperar um pouco, fechar e abrir. Não precisa de APK novo.
A página de downloads do GitHub ainda está na 0.92.0; atualizar também pede um sim.
