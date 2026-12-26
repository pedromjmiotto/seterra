# Modo clicar

`src/game/ClickGame.tsx` (tela), `clickMode.ts` (regras), `pontos.ts`, `JogoTela.css`.

- Mostra um nome; a pessoa toca o lugar. Após 3 erros (`ERROS_PARA_REVELAR`), o lugar é revelado e ela precisa tocá-lo.
- 10 pontos por acerto; com fronteiras visíveis, metade.
- Toque duplo aproxima e desfaz o erro do primeiro toque.
- Quizzes de cidades usam o mesmo jogo, com pontos no lugar de regiões.
- O placar muda de tamanho para caber: confira com `ferramentas/placar.mjs`. O cartão do fim, com `resultado.mjs`.
- "10 melhores resultados" (tela do modo): mais acerto primeiro, depois menos tempo. Entra partida com lugar revelado e, no Digitar, desistência com pelo menos um acerto. A contagem regressiva tem a sua lista, também com o tempo esgotado; 0% não entra. O recorde de tempo, limite da contagem regressiva, continua só com partida completa sem revelados.

Caminho: Modo treino > Mapas > Europa > Europa · continente inteiro > Clicar > Jogar.

## Pausa (Clicar e Digitar)
- `MenuPausa.tsx` (botão ☰ e caixa) e `usePausa.ts` (relógio parado, sair do app, voltar do Android). Com o quiz terminado, o botão vira a seta de voltar.
- `game/guardada.ts` guarda a partida em `peterra:partida` ao sair do app; se o Android o encerrar, ele reabre nela, em pausa. Vale uma vez e se apaga ao sair do quiz ou terminar.
- Ajustes mudados na pausa valem na hora: o `GeoMap` vigia `data-realista` e `data-mapa-escuro`.
- Se a placa de vídeo se perder e não voltar em 0,7 s, com o app aberto ou na volta a ele, o `GeoMap` troca o canvas (`recuperarRef`, `telaNova`), até 3 vezes; sair do app e voltar zera a conta.
