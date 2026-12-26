# Diário: rodadas 461 a 480

### Rodada 461 — Sem o risco na emenda do mapa

- **O que mudou:** em tela larga, a América do Sul mostrava um risco vertical cortando a Rússia, a China e a Antártida (visto na foto do exe 0.114.0). É onde o mapa é cortado para se repetir. Nasceu na rodada 450, com o mapa de cantos retos; antes havia um vão no lugar. O corte era desenhado como se fosse fronteira; agora o traço pula esse trecho, e a área continua fechada.
- **Fica igual:** quem não tem placa de vídeo (WebGL2) usa o desenho antigo em SVG, que ainda mostra o risco.
- **Limpeza de memória, explicada:** só 7 MB são criados em uns 9 s de gesto. As limpezas grandes são do navegador, no horário dele: uma depois de abrir (20 ms) e outra uns 25 s depois (cerca de 90 ms, com o celular 8x mais lento); depois só pequenas, de até 15 ms. Diminuir o lixo do gesto não as evitaria, e nada foi mudado.
- **Fluidez de mapas nunca medidos com o medidor novo (realista, 8x mais lento):** estudo da Europa e da África, 1 perdido cada; cidades da Califórnia e de Ontário, 1 cada; Europa com rios e nomes locais, 0; digitar na Europa, 0. O mapa do resultado marcou 2 a 4, mas nenhuma tarefa do jogo passa de 10 ms: são quase todos o mapa parado no limite do zoom, que o navegador espaça sozinho.
- **Arquivos:** `src/components/malha.ts`, `malha.worker.ts`, `mapaGl.ts`, `GeoMap.tsx`, `malha.test.ts`, `ferramentas/lixo.mjs` (`GESTO=1`), docs.
- **Verificação:** todas as etapas do `npm run check` (520 testes, um novo); a emenda ampliada quatro vezes; os 20 mapas de região em 1264x655, com as fronteiras inteiras. Não testado num celular de verdade.
- **Commit:** "Sem o risco na emenda do mapa em tela larga".
