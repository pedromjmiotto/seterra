# Modo estudo

`src/estudo/Estudo.tsx`: 5 continentes, 22 regiões. Cada uma tem mapa, cartões dos países, ficha e desafio rápido.

- Revisão espaçada: `src/game/leitner.ts` (intervalos em `INTERVALOS_DIAS`). Cor do país: o pior entre país e capital.
- O mapa é quadrado de propósito: alto demais, prendia o dedo e escondia a ficha.
- `faixaDaRegiao` escolhe as latitudes pela maior parte de cada país.
- **Cartões (rodada 403):** com a letra para dislexia, um país por linha no celular em pé. Em meia tela, um nome comprido alargava a página, e a ficha saía da tela.
- **Ficha do país (rodada 402):** as partes da ficha não encolhem (`flex-shrink: 0`); a ficha rola. Antes, a bandeira cobria o nome e o texto. Conferidas as 198 fichas em 320x568, 360x640, 412x915 e 768x1024 (`fichas.mjs`). Bandeira sempre com contorno: sem ele, a faixa branca some.
- Conferido em 2026-12-25 em 360x740: os 22 mapas abrem com os países inteiros, menos a Rússia. Nome de ilha na borda entra inteiro; com o meio fora da tela, ou em cima de outro, some (`arrumarRotulos`).
- Velocidade: a tela responde em cerca de 0,1 s no celular simulado lento. Já foi tentado, sem ganho: adiar mais o mapa e montar só os cartões visíveis.
- **Ícones (rodada 412):** `src/components/IconeContinente.tsx` com `src/data/iconesContinentes.json`; na sub-região, só ela fica acesa.
- **Revisão do dia (rodada 412):** vem primeiro na lista quando há itens; separada em Bandeiras, Capitais e Cidades; 10 por vez (`POR_VEZ`), as mais atrasadas antes.
- **Contorno em todas as listas (rodada 414):** `iconeQuiz(id)` em `src/components/icones.ts` devolve o contorno para `cont:`, `sub:` e `grupo:`. Sub-região nova em `world.json`: rodar `scripts/dados/build-icones-continentes.mjs`.
