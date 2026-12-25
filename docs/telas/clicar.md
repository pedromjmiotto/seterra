# Modo clicar

`src/game/ClickGame.tsx` (tela), `clickMode.ts` (regras), `pontos.ts`, `JogoTela.css`.

- Mostra um nome; a pessoa toca o lugar. Após 3 erros (`ERROS_PARA_REVELAR`), o lugar é revelado e ela precisa tocá-lo.
- 10 pontos por acerto; com fronteiras visíveis, metade.
- Toque duplo aproxima e desfaz o erro do primeiro toque.
- Quizzes de cidades usam o mesmo jogo, com pontos no lugar de regiões.
- O placar muda de tamanho para caber: confira com `ferramentas/placar.mjs`. O cartão do fim, com `resultado.mjs`.

Caminho: Começar > Europa > Europa · continente inteiro > Clicar > Jogar.
