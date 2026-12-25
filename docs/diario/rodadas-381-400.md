# Diário: rodadas 381 a 400

### Rodada 381 — Botões fora do mapa nos quizzes de membros e fronteiras

- **O que mudou:** no celular em pé, os botões de zoom de "Membros da União Europeia", "Países com fronteira com…" e parecidos ficam embaixo do mapa. Em 320 × 568 eles cobriam Malta e Chipre inteiros. O mapa encolhe um pouco quando o título tem três linhas, para os botões não passarem da borda.
- **Também:** o número do atalho de teclado nas respostas some em janela com menos de 480 px; o espaço dele partia "Mediterrâneo" no meio.
- **Arquivos:** `src/perguntas/Perguntas.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (467 testes). Medidos os quizzes de países por região e os de membros e fronteiras em 320, 360 e 768 de largura; fotos em 320, 360 e 1366. Não testado num celular de verdade.
- **Commit:** "Botões de zoom fora do mapa nos quizzes de membros".
