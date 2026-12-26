# Rodadas 521 a 540

### Rodada 521 — Botões de zoom e mini-mapa saem de cima dos estados

- **O que mudou:** nos quizzes de estados e cidades de um país (Clicar), os botões de zoom vão para a esquerda quando cobrem estados na direita (Peru, Laos, Paraguai), e o mini-mapa ganhou um terceiro canto, embaixo da régua (Moçambique, Somália). No fim do quiz, os botões voltam para a direita.
- **Medido:** os 193 países, em dois celulares, contando quem tem um estado 20% ou mais escondido ao abrir. Em 360 x 740, de 3 para 1; em 320 x 568, de 21 para 4 (lista em `docs/pendencias/fazer.md`).
- **Quantos trocam de lado:** poucos; em 360 x 740, os botões mudam em 10 países.
- **Fluidez** (celular 4 vezes mais lento, 5 aberturas de cada): igual à de antes, Brasil de 33 a 36 ms (era 32 a 36) e Peru de 26 a 29 depois da primeira (era 22 a 32).
- **Arquivos:** `src/components/{MiniMapa.tsx,MiniMapa.css,GeoMap.css,miniMapaDesce.test.tsx}`, `src/game/JogoTela.css`, `ferramentas/tapado.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`, com um teste novo; fotos em 320, 360 e 1366 px. Os quizzes de cidades usam a mesma regra, mas não foram medidos. Não testado num celular de verdade.
- **Commit:** "Botões de zoom e mini-mapa saem de cima dos estados".
