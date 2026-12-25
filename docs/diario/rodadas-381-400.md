# Diário: rodadas 381 a 400

### Rodada 381 — Botões fora do mapa nos quizzes de membros e fronteiras

- **O que mudou:** no celular em pé, os botões de zoom de "Membros da União Europeia", "Países com fronteira com…" e parecidos ficam embaixo do mapa. Em 320 × 568 eles cobriam Malta e Chipre inteiros. O mapa encolhe um pouco quando o título tem três linhas, para os botões não passarem da borda.
- **Também:** o número do atalho de teclado nas respostas some em janela com menos de 480 px; o espaço dele partia "Mediterrâneo" no meio.
- **Arquivos:** `src/perguntas/Perguntas.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (467 testes). Medidos os quizzes de países por região e os de membros e fronteiras em 320, 360 e 768 de largura; fotos em 320, 360 e 1366. Não testado num celular de verdade.
- **Commit:** "Botões de zoom fora do mapa nos quizzes de membros".

### Rodada 382 — "Nomear no mapa" mostra onde ficam as ilhas da Oceania

- **O que mudou:** Fiji, Samoa, Tonga, Palau, Nauru, Tuvalu, Vanuatu, Ilhas Marshall, Salomão e Micronésia apareciam quase só com mar em volta, sem nada para se orientar. O quadro abriu até aparecer a Austrália, a Nova Guiné ou a Nova Zelândia. A Nova Zelândia saía com uns 12 pixels, porque as ilhotas distantes entravam na conta; agora as duas ilhas grandes enchem o quadro.
- **Fluidez:** nos mapas abertos, os vizinhos usam o contorno leve que os outros mapinhas já usavam. No computador, o desenho da Rússia foi de 53 para 23 ms e o do Brasil, de 40 para 14 ms.
- **Medido e deixado como estava:** 636 lugares (rios, lagos, mares, montanhas, ilhas) e 239 países e territórios. Fora os oceanos, nenhum lugar sai do quadro. As ilhas do Caribe são pequenas, mas o círculo as marca e as ilhas maiores em volta orientam.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/pertoDoQuadro.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (468 testes, um novo). Desenhos comparados antes e depois. Não testado num celular de verdade.
- **Commit:** "Ilhas da Oceania com vizinhança no Nomear no mapa".
