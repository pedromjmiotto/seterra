# Rodadas 521 a 540

### Rodada 521 — Botões de zoom e mini-mapa saem de cima dos estados

- **O que mudou:** nos quizzes de estados e cidades de um país (Clicar), os botões de zoom vão para a esquerda quando cobrem estados na direita (Peru, Laos, Paraguai), e o mini-mapa ganhou um terceiro canto, embaixo da régua (Moçambique, Somália). No fim do quiz, os botões voltam para a direita.
- **Medido:** os 193 países, em dois celulares, contando quem tem um estado 20% ou mais escondido ao abrir. Em 360 x 740, de 3 para 1; em 320 x 568, de 21 para 4 (lista em `docs/pendencias/fazer.md`).
- **Quantos trocam de lado:** poucos; em 360 x 740, os botões mudam em 10 países.
- **Fluidez** (celular 4 vezes mais lento, 5 aberturas de cada): igual à de antes, Brasil de 33 a 36 ms (era 32 a 36) e Peru de 26 a 29 depois da primeira (era 22 a 32).
- **Arquivos:** `src/components/{MiniMapa.tsx,MiniMapa.css,GeoMap.css,miniMapaDesce.test.tsx}`, `src/game/JogoTela.css`, `ferramentas/tapado.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`, com um teste novo; fotos em 320, 360 e 1366 px. Os quizzes de cidades usam a mesma regra, mas não foram medidos. Não testado num celular de verdade.
- **Commit:** "Botões de zoom e mini-mapa saem de cima dos estados".

### Rodada 522 — Quiz de cidades abre sem travar

- **O que mudou:** abrir o quiz de cidades parava a tela por 55 a 103 ms; agora para de 25 a 48 (celular 4 vezes mais lento; Portugal, Índia, China e Canadá, duas medidas de cada versão). Os contornos que vão para a placa de vídeo são feitos em fatias, e o destaque do país no mini-mapa entra depois que o quiz já está na tela.
- **Outros mapas:** Mundo, Europa, Brasil, Canadá, EUA e Peru abrem igual ou um pouco melhor, com o desenho idêntico ponto a ponto.
- **Durante o jogo de cidades:** arrastar, pinçar, errar e responder ficam em 18 a 21 ms, com um quadro isolado de 47 a 56 em duas das cinco medições.
- **Cidades escondidas:** medido um estado de cada um de 196 países, 8.628 cidades, em 360 x 740 e 320 x 568. Só uma abre com o botão de zoom em cima (Sinaloa, México, em 360 x 740).
- **Arquivos:** `src/components/{mapaGl.ts,MiniMapa.tsx}`, `ferramentas/{cidades,cidadefps}.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`. Não testado num celular de verdade.
- **Commit:** "Quiz de cidades abre sem travar".

### Rodada 523 — Listas de estados por continente abrem sem travar

- **O que mudou:** em Mapas > Estados e no Modo domínio, tocar num continente parava a tela por 146 a 210 ms na primeira vez. Agora para de 33 a 78 (celular 4 vezes mais lento, toque rápido, cinco continentes). O título aparece na hora, e o mapa entra quando está calculado; a lista demora uns 20 ms a mais.
- **Como:** a tela passou a usar o `ComMapaPronto`, que a lista de cidades já usava.
- **Varredura:** os 83 botões de "Mais quizzes" ficam em até 64 ms. Capitais, Bandeiras, Maiores cidades e a lista de Cidades ficam em até 41; o Modo estudo, em até 60.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`, `ferramentas/primeiro-toque.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos da Oceania e da Ásia em 360 px. Não testado num celular de verdade.
- **Commit:** "Listas de estados por continente abrem sem travar".
