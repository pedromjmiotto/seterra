# Modo Digitar

`src/game/TypeGame.tsx` (tela), `typeMode.ts` (regras), `normalizar.ts` (acentos e maiúsculas), `src/data/aliases.ts` (outros nomes aceitos).

- Exige o nome completo; acento e maiúscula não importam.
- O último acerto aparece no mapa, menos em "Sem pistas".
- Com o teclado do celular aberto, os botões de zoom somem (cobriam países inteiros).
- O país abre abaixo dos botões e acima da caixa de escrever.
- É o modo com mais problema de espaço. Confira com `ferramentas/teclado.mjs`, em 440 px de altura ou menos.
- Letra, resposta e teclado já foram medidos e são rápidos (`digitacao.mjs`).

- Com o teclado aberto (até 520 px de altura), a caixa e os dois botões ficam numa linha só, para sobrar mapa. A pinça funciona (rodada 389).

- O fim de jogo é o mesmo quadro do Clicar (porcentagem, tempo, encontrados e pontos), também para quem desiste (rodada 496).
