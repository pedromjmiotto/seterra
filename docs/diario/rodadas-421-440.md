# Diário: rodadas 421 a 440

### Rodada 421 — A lentidão do celular reproduzida, e os rios com o mesmo defeito

- **O que mudou:** com "Rios e lagos no mapa" ligado, aproximar e arrastar pesa bem menos. Os 116 rios eram um desenho único; agora é um por rio.
- **Por quê:** o usuário pediu a correção da lentidão em todos os quizzes (2026-12-25).
- **Lentidão reproduzida:** o robô novo `placa.mjs` mede a placa de vídeo, que é quem pinta no celular. Versão do site contra a nova, sem os rios (soma e maior tarefa, em ms):

| Gesto | Américas, site | Américas, nova | África, site | África, nova |
|---|---|---|---|---|
| Aproximar já perto | 383, maior 69 | 19, maior 8 | 477, maior 88 | 30, maior 9 |
| Arrastar | 378, maior 54 | 19, maior 3 | 520, maior 114 | 21, maior 4 |
| Afastar | 447, maior 71 | 29, maior 5 | 941, maior 124 | 76, maior 12 |

- **Rios com mapa realista:** aproximar já perto, 136 → 24 nas Américas, 160 → 24 no mundo e 161 → 67 na Noruega.
- **Também medidos, sem defeito:** estados de EUA, Brasil, Canadá, Indonésia, Rússia e Noruega, domínio, estudo e quiz com tudo respondido. O Canadá é o mais pesado (maior tarefa de uns 35 ms), pelo litoral recortado.
- **Arquivos:** `src/components/GeoMap.tsx`, `ferramentas/placa.mjs`.
- **Verificação:** todas as etapas do `npm run check` (490 testes); fotos com rios nas Américas e no Brasil. Não testado num celular de verdade. Entrou depois do APK e do exe da 0.111.0.
- **Commit:** "Lentidão reproduzida e rios em desenhos separados".

### Rodada 422 — Nenhum outro mapa pesado para a placa de vídeo

- **O que mudou:** nada no app. O robô `placa.mjs` ganhou `SO`, para medir só alguns gestos.
- **Medição (maior tarefa ao arrastar e ao afastar, a partir da abertura):** estados de 18 países, entre eles os de contorno mais recortado: 17 ms na China, 13 no Canadá e na Rússia, 10 ou menos nos outros. Capitais do Brasil e dos EUA, um grupo de estados, cidades e o Digitar (Europa, mundo e Brasil): 14 ou menos. Para comparar, a África na versão do site chegava a 114.
- **Ainda existe:** no mapa-múndi, a primeira aproximação faz uma pausa única de uns 60 ms (celular 6 vezes mais lento), na troca pelo contorno detalhado. Pequena demais para justificar mais código.
- **Verificação:** build e lint. Os testes não foram repetidos, porque o app é o mesmo da rodada 421.
- **Commit:** "Varredura da placa de vídeo nos outros mapas".

### Rodada 423 — Mapas do Modo estudo conferidos

- **O que mudou:** nada no app.
- **Correção da rodada 421:** lá o estudo foi dado como medido, mas o caminho parava na lista de sub-regiões, que não tem mapa. O quadro perdido visto ali era o navegador começando a rolar a página, sem código do app envolvido.
- **Medição do mapa de verdade (placa de vídeo, maior tarefa por gesto):** Europa Meridional 12 ms, Europa Oriental 21 ms. Sem defeito.
- **Enquadramento:** fotos das 22 sub-regiões em 360 × 740; nenhum país da sub-região cortado.
- **Domínio:** da lista até a tela, a maior pausa foi de 207 ms na Ásia, 121 na África, 111 na Europa e 86 na Oceania. A pendência foi atualizada.
- **Verificação:** só documentos mudaram, então o `npm run check` não foi repetido; o app é o mesmo da rodada 421.
- **Commit:** "Mapas do Modo estudo conferidos".

### Rodada 424 — Desafio diário abre mais rápido

- **O que mudou:** a tela do Desafio diário aparece em cerca de 0,10 s depois do toque; antes, de 0,13 a 0,16 s (celular 6 vezes mais lento, 4 aberturas depois e 4 antes).
- **Por quê:** a primeira data por extenso faz o navegador carregar os nomes do idioma, uns 60 ms. Agora isso acontece com o app parado na tela inicial. As datas seguintes custam 1 ms.
- **Tentativa desfeita:** reaproveitar um formatador para os sete dias da semana não mudou nada, porque só o primeiro é caro.
- **Também medido:** Ajustes, Buscar, Ajuda, Mais quizzes, Bandeiras, Capitais e Modo estudo respondem em até 0,18 s; nas 79 perguntas respondidas pelo robô `passeio.mjs`, nenhuma resposta passou de 0,15 s.
- **Arquivos:** `src/App.tsx`.
- **Verificação:** todas as etapas do `npm run check` (490 testes) e foto da tela. Não testado num celular de verdade.
- **Commit:** "Desafio diário abre mais rápido".

### Rodada 425 — Nome revelado fora da régua e da borda

- **O que mudou:** o nome que aparece no país (resposta ou erro) não fica mais embaixo da régua de km nem dos botões de zoom, e mantém 4 px da borda da tela. Antes, com letra grande, "França" ficava escondido pela régua.
- **Por quê:** achado nas fotos da comparação abaixo; o defeito já existia na versão do site.
- **Versão do site contra a nova, pixel a pixel (antes desta correção):** abrir, aproximar e tocar, na Europa com 12 opções de aparência, na Oceania com 5 e na Noruega com 4. Diferença de até 0,23% ao abrir e 0,03% ou menos depois. O país respondido foi comparado na Europa (8 opções) e na Noruega. As mudanças das rodadas 417 a 421 não quebraram a aparência.
- **Enquadramento:** seis mapas inteiros e 12 sub-regiões, em Clicar e Digitar, em 320 × 568 e 768 × 1024 (os inteiros também em 1366 × 768): nenhum país escondido além dos combinados (Rússia na borda da Europa, mapa-múndi de polo a polo).
- **Arquivos:** `src/components/rotulos.ts`, `src/components/rotulos.test.ts`.
- **Verificação:** todas as etapas do `npm run check` (491 testes, um novo) e fotos com letra normal e grande. O desvio dos botões de zoom só foi conferido no teste. Não testado num celular de verdade.
- **Commit:** "Nome revelado fora da régua e da borda".

### Rodada 426 — Nomes do mapa sempre à vista

- **O que mudou, com o mapa aproximado:**
  - O nome de um país na parte de baixo da tela não fica mais atrás da pergunta. O código tomava a caixa do desenho (656 px) pela tela inteira (740 px) e ignorava esses nomes.
  - O nome não fica mais embaixo do mini-mapa nem do botão de voltar. Na costa nordeste dos Estados Unidos, oito estados perdiam o nome.
  - Tocou na ponta visível de um país com o meio fora da tela: o nome aparece na parte que se vê. Antes, não aparecia.
- **Por quê:** a rodada 425 achou um nome tampado por acaso; o robô novo `nomes.mjs` procurou os outros.
- **Medição:** em cinco mapas aproximados, com letra normal e grande, os nomes tampados que sobraram são quase todos de países que saíram da tela quando o mapa andou até a resposta. Botoșani apareceu uma vez sob o mini-mapa e não se repetiu em 8 partidas seguintes na Romênia.
- **Custo:** a busca da parte visível leva cerca de 18 ms (celular 6 vezes mais lento), só com o dedo solto e o país errado fora da tela.
- **Arquivos:** `src/components/rotulos.ts`, `src/components/GeoMap.tsx`, `src/components/rotulos.test.ts`, `ferramentas/nomes.mjs`.
- **Verificação:** todas as etapas do `npm run check` (492 testes, um novo) e fotos de cinco mapas. Não testado num celular de verdade.
- **Commit:** "Nomes do mapa sempre à vista".

### Rodada 427 — Nomes de cidades fora da régua, e desvio de tudo de uma vez

- **O que mudou:**
  - Nos quizzes de cidades, o nome não entra mais embaixo da régua, dos botões ou do mini-mapa. No Texas, Fort Worth, Frisco, Plano e outras ficavam sob a régua.
  - O desvio agora olha todos os obstáculos juntos, incluindo o outro nome que está na tela. Na rodada 426, a régua e o botão de voltar jogavam o nome um para o outro.
- **Medição, com o robô `nomes.mjs`:** Estados Unidos, África e Américas em 320 × 568, 740 × 360, 768 × 1024 e 1366 × 768 (antes desta mudança, já sem defeito); depois da mudança, Texas em 8 partidas, Estados Unidos em 2, e Romênia, África e Europa. Só restaram nomes de lugares que saíram da tela com o mapa.
- **Fluidez das cidades (placa de vídeo, maior tarefa):** Texas 12 ms, Califórnia 5, Havaí 3, Nova Iorque 25. Sem defeito.
- **Arquivos:** `src/components/rotulos.ts`, `src/components/rotulos.test.ts`, `ferramentas/nomes.mjs`.
- **Verificação:** todas as etapas do `npm run check` (494 testes, dois novos) e fotos. Não testado num celular de verdade.
- **Commit:** "Nomes de cidades fora da régua".

### Rodada 428 — Mapa das perguntas maior no celular em pé

- **O que mudou:** nas perguntas com mapa de "Mais quizzes" ("Que rio é esse?", "Qual é o país marcado?" e outras), o mapa cresce para usar o espaço que sobrava embaixo. Em 360 × 740 passa de 246 para 300 px de altura; em 412 × 915, de 285 para 388, quase quadrado. O lugar em destaque cresce junto.
- **Por quê:** um quarto da tela ou mais ficava vazio, com o mapa pequeno em cima.
- **O que se perde:** as laterais do fundo. Dos 773 lugares e países, só a Rússia perde uma ponta, a leste, e só com o mapa quadrado. A Antártida já ocupava o quadro todo. O Oceano Pacífico não usa a regra nova.
- **Conferido sem defeito:** nomes do mapa depois da rodada 427 em 320 × 568, 740 × 360, 768 × 1024 e 1366 × 768 (Estados Unidos e Texas); fim do quiz no Digitar (Europa, Oceania e Brasil); fluidez de doze quizzes de "Mais quizzes" (maior tarefa da placa de vídeo: 35 ms, em Oceanos).
- **Arquivos:** `src/perguntas/Perguntas.css`, `src/extras/referencia.test.ts`, `docs/telas/perguntas.md`.
- **Verificação:** todas as etapas do `npm run check` (495 testes, um novo) e fotos em 360 × 740, 390 × 844, 412 × 915, 360 × 680 e 320 × 568, com letra normal e grande nas telas altas: o botão "Próxima" coube em todas. Não testado num celular de verdade.
- **Commit:** "Mapa das perguntas maior no celular".

### Rodada 429 — Modo domínio abre mais rápido, e mapa maior no tablet

- **O que mudou:**
  - Os mapas dos continentes do Modo domínio começam a ser preparados uma tela antes, na aba dos países. Quem abria logo pegava uma travada.
  - No tablet em pé, o mapa das perguntas passa a ter a largura dos botões: de 512 × 375 para 640 × 469 em 768 × 1024.
- **Medição (maior travada ao abrir, celular 6 vezes mais lento, 0,7 s em cada tela):** Américas 54–65 → 62–76 ms; Europa 90–182 → 53–66; África 145–182 → 50–74; Ásia 273 → 76–86, com uma de quatro em 170; Oceania até 77 (sem medida de antes). Com 0,25 s em cada tela, as Américas caem de 112–152 para 56–78, e Europa, África e Ásia seguem perto de 0,2 s.
- **Tentado e desfeito:** preparar a Ásia primeiro. Ela melhorava, mas as Américas subiam para cerca de 310 ms.
- **Sem efeito colateral:** tocar num continente na aba dos países pinta em 20–47 ms; antes, 22–44.
- **Arquivos:** `src/App.tsx`, `src/perguntas/Perguntas.css`, `docs/telas/`, `docs/pendencias/fazer.md`.
- **Verificação:** todas as etapas do `npm run check` (495 testes) e fotos em 768 × 1024 e 820 × 1180. Não testado num aparelho de verdade.
- **Commit:** "Modo domínio abre mais rápido".

### Rodada 430 — Versão 0.111.1, APK e exe

- **O que mudou:** a versão 0.111.1 junta as rodadas 421 a 429: rios leves, nomes fora da régua e dos botões, mapa das perguntas maior, Desafio diário e Modo domínio mais rápidos. Nenhuma mudança nova no jogo.
- **Conferido antes de empacotar:** fluidez de Américas, África, Europa, Oceania e Noruega (maior tarefa da placa de vídeo: 20 ms); mar falso em Américas, África e Domínio Ásia, 360 × 740 e 768 × 1024, sem defeito; `sobras.mjs` em três telas, com mais de 1.300 jogadas e nenhum texto coberto ou cortado.
- **Arquivos:** `package.json`, `package-lock.json`, `android/app/build.gradle`, `README.md`, `docs/`.
- **Verificação:** todas as etapas do `npm run check` (495 testes). O APK tem a versão 0.111.1 (código 155) e a assinatura certa; o exe abriu e entrou num quiz. O APK não foi instalado num celular, e ele abre o site: as melhorias só chegam ao Android depois de publicar.
- **Commit:** "Versão 0.111.1, APK e exe".

### Rodada 431 — Perguntas com mapa no computador e na tela deitada

- **O que mudou:**
  - Em tela baixa e deitada (celular deitado no navegador, janela baixa no computador), as respostas ficam ao lado do mapa. Antes ficavam embaixo dele, fora da tela: o "Próxima" terminava em 680 px numa tela de 360 ou de 600; agora termina em 360.
  - No computador e no tablet deitado, o mapa das perguntas cresceu: de 420 × 308 para 502 × 368 em 1366 × 768, e de 540 × 396 para 640 × 469 em 1920 × 1080. A mesma conta substitui a regra de tablet da rodada 429.
- **Limite conhecido:** em 640 × 320, ou com letra grande em 740 × 360, ainda é preciso rolar um pouco para ver o "Próxima" inteiro.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Perguntas.css`, `docs/telas/perguntas.md`.
- **Verificação:** todas as etapas do `npm run check` (495 testes); medidas em nove telas, com letra normal e grande, e fotos; `sobras.mjs` em 740 × 360 e 1366 × 768. Não testado num aparelho de verdade. Entrou depois do APK e do exe da 0.111.1.
- **Commit:** "Perguntas com mapa cabem na tela deitada".

### Rodada 432 — A resposta revelada aparece inteira

- **O que mudou:** depois de três erros, o jogo mostra a resposta. Com o mapa aproximado, ela podia aparecer só por uma ponta (Estados Unidos, 15%) ou maior que a tela (Svalbard). Agora o mapa afasta e anda até ela caber inteira, e só o necessário.
- **Medição (`revelado.mjs`, 360 × 740, mapa aproximado três vezes; respostas com menos de 85% à vista):** Noruega 2 de 10 → 1 de 10; Estados Unidos 2 de 13 → 0 de 13; África 3 de 12 → 0 de 13; mundo 1 de 12 → 1 de 13; Europa 0 de 13 → 1 de 13. As que restam são por ilhas distantes, deixadas fora de propósito (Galápagos, Canárias, leste de Svalbard). Ásia e Américas, 0 de 19; Noruega e Canadá em 768 × 1024, 0 de 12.
- **Demora do toque, medida pela primeira vez (celular 6 vezes mais lento):** 24 a 64 ms em Américas, África, Noruega, Texas e Chile; até 136 no Canadá. O arraste começa em cerca de 60 ms. Picos de até 1 s apareceram ao tocar em outro lugar com a resposta piscando: ali nada muda na tela, e a medida espera a próxima piscada.
- **Tentado e desfeito:** adiar os contornos detalhados ao aproximar. O toque já respondia em 48 ms, e não mudou.
- **Correção:** a primeira versão do robô não via nenhuma revelação e dizia "nenhum cortado"; foi refeita antes destas medidas.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/rotulos.ts` e teste, `ferramentas/revelado.mjs`, `docs/mapas/regras.md`, `docs/testes/robos.md`.
- **Verificação:** todas as etapas do `npm run check` (496 testes, um novo) e fotos. Não testado num celular de verdade.
- **Commit:** "Resposta revelada aparece inteira".

### Rodada 433 — Toque e Digitar medidos com um robô de cada vez (sem mudança no jogo)

- **O que mudou:** nada no jogo.
- **Medição (celular 6 vezes mais lento, um robô por vez, tempo até a tela mostrar):** toque nos estados do Canadá, 11 a 81 ms; Indonésia, 11 a 31. Digitar a resposta: Europa, 17 a 66 ms; mundo, 26 a 92, com a Rússia no topo.
- **Correção da rodada 432:** o pico de 136 ms no Canadá, e um de 186 visto nesta, foram medidos com dois robôs ao mesmo tempo. Sozinha, a mesma versão deu até 81.
- **Tentado e desfeito:** guardar a maior parte de cada país para não refazer a conta. Ela leva 0,7 ms no pior país.
- **Resposta revelada (rodada 432) conferida em mais seis mapas:** Oceania, Rússia, Brasil, Fiji, China e Chile, 33 respostas. Duas com menos de 85% à vista, por ilhas distantes deixadas fora de propósito (Páscoa e oeste de Fiji).
- **Arquivos:** `docs/testes/robos.md`, `docs/estado-atual.md`.
- **Verificação:** todas as etapas do `npm run check` (496 testes).
- **Commit:** "Tempo do toque medido com um robô por vez".

### Rodada 434 — Ranking com a porcentagem de acerto

- **O que mudou:** a lista "Últimos 10 resultados" virou "10 melhores resultados". Cada linha começa com a porcentagem de acerto, a mesma do cartão do fim; mais acerto fica em cima, e o tempo só desempata. Vale nos 19 idiomas.
- **Por quê:** pedido do usuário: a porcentagem vale mais que o tempo.
- **Também mudou:** partida com lugar revelado agora entra no ranking (antes ficava de fora, pelo tempo), e desistir no Digitar entra se houve algum acerto. O limite da contagem regressiva não mudou. São guardados 10 por pessoa.
- **Resultados antigos:** não tinham porcentagem guardada; continuam na lista, só com o tempo, depois dos novos.
- **FPS baixo nos prints do usuário (Ásia Digitar, 10; Europa contagem regressiva, 6):** o celular usa a versão do site, 0.110.0, sem as rodadas 417 a 421. Maior tarefa da placa de vídeo em seis gestos, tema escuro (acima de 40 ms trava): Ásia 118 na 0.110.0 e 28 agora; Europa 136 e 16. No tema claro, Américas 109 e 12. Outros seis quizzes na versão nova: até 25, menos a Rússia, que marcou 41 ao afastar (a repetição com 13 não valeu: o mapa já estava afastado; ver a rodada 435).
- **Arquivos:** `src/game/usuarios.ts` e teste, `src/usuarios/Usuarios.tsx`, `src/App.tsx`, `src/i18n/*.ts`, docs.
- **Verificação:** todas as etapas do `npm run check` (497 testes); ranking e desistência vistos na tela em 360 × 740. Não testado num celular de verdade. Título traduzido pelo modelo, a revisar.
- **Commit:** "Ranking com a porcentagem de acerto".

### Rodada 435 — Contagem regressiva no ranking e estados mais leves ao afastar

- **Contagem regressiva:** a lista dela dizia "Ainda sem resultados" para sempre, porque o modo deixou de gravar na 0.67.0. Agora guarda porcentagem e tempo, mesmo quando o tempo acaba (0% não entra). Resultados de antes da 0.67.0 aparecem no fim, com o número de acertos, como eram.
- **Ranking:** com letra grande, o número da posição saía cortado na esquerda. Conferido em 320 × 568 com letra grande e fonte de dislexia, em alemão, e com nome de 29 letras.
- **Afastar o mapa de estados:** os vizinhos detalhados eram dois terços do trabalho da placa de vídeo. Com os dedos afastando, o contorno leve entra mais cedo; ao soltar perto, o detalhado volta (conferido).
- **Medição (maior tarefa ao afastar, em ms; acima de 40 trava):** Rússia com mapa realista e rios, 39 a 47 → 27; sem eles, 25 → 20. Canadá sem eles, 35 → 16; com eles, 18 a 26 → 18. Américas, mundo e Noruega, iguais. Quadros do processador, 6 vezes mais lento, iguais.
- **Correção:** a repetição da Rússia na rodada 434 não valia.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/App.tsx`, `src/game/usuarios.ts`, `src/usuarios/Usuarios.tsx` e `.css`, docs.
- **Verificação:** todas as etapas do `npm run check` (497 testes); partida de contagem regressiva jogada pelo robô (26,6% entrou na lista). Não testado num celular de verdade.
- **Commit:** "Contagem regressiva no ranking e estados mais leves ao afastar".

### Rodada 436 — Sem pausa ao soltar os dedos nos estados

- **O que mudou:** depois de aproximar o mapa de estados da Rússia ou do Canadá, o jogo parava um instante ao soltar os dedos. O texto dos contornos detalhados era juntado nessa hora; agora fica pronto antes, nas folgas (`preparar`, no `GeoMap`).
- **Medição (maior pausa em cinco pinças, celular 6 vezes mais lento, duas vezes):** Rússia 110 e 130 → 54 e 50 ms; Canadá 53 e 56 → nenhuma acima de 50. Noruega e Ásia já não tinham. Abrir: Canadá 192 e 190 → 166 e 168; Rússia, Noruega e Ásia, iguais ou pouco menos.
- **Gesto rápido, agora no `placa.mjs`:** puxões curtos e pinça sem parar em 11 mapas ainda não medidos assim (estudo, Caribe, estados de quatro países, três jogos extras, domínio). Maior tarefa da placa: 26 ms; trava acima de 40. O Domínio Europa ficou sem medir (acabou o tempo do robô).
- **Ainda aberto:** abrir os estados da Rússia e do Canadá tem uma trava de cerca de 0,1 s.
- **Arquivos:** `src/components/GeoMap.tsx`, `ferramentas/placa.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check` (497 testes) e fotos de Rússia e Canadá aproximados. Não testado num celular de verdade.
- **Commit:** "Sem pausa ao soltar os dedos nos estados".

### Rodada 437 — Fronteira EUA–Canadá sem fenda e estados abrindo mais rápido

- **Fenda corrigida:** no quiz de estados dos EUA aparecia uma faixa de mar entre os EUA e o Canadá, do Pacífico aos Grandes Lagos. A fonte guarda essa fronteira com poucos pontos, e o desenho ligava dois pontos distantes por um arco. Agora o trecho longo segue reto em latitude e longitude (`comPassosCurtos`), em todos os mapas. Fronteiras de outros países, como a do Egito, também ficam retas.
- **Abrir os estados (celular 6 vezes mais lento, duas vezes):** Rússia 193 e 198 → 85 e 108 ms, e as duas travas da abertura sumiram. Canadá 138 e 140 → 83 e 74 ms. EUA 65 → 55 e 59.
- **Como:** os tons dos vizinhos saem do contorno leve; os apelidos dos nomes só são calculados fora do modo Clicar, e com menos contas.
- **Cores:** nos 195 países e nos EUA, nenhum par de vizinhos ficou com o mesmo tom. Só o Canadá trocou de tons.
- **Ainda aberto:** o Canadá tem uma trava de 0,1 s logo depois de aparecer: é o contorno detalhado de Nunavut (38 mil pontos). Dividir por ilhas não resolveu.
- **Domínio Europa, que faltava medir:** maior tarefa da placa de vídeo, 20 ms (trava acima de 40).
- **Arquivos:** `src/components/mapaGeometria.ts`, `GeoMap.tsx`, `tons.ts`, `semCorte.test.ts`, `src/dominio/DominioAmerica.tsx`, `src/game/dominio.ts`, docs.
- **Verificação:** todas as etapas do `npm run check` (498 testes, um novo para a fronteira reta); fotos de EUA, Canadá, Egito, Líbia, África e mundo. Não testado num celular de verdade.
- **Commit:** "Fronteira EUA–Canadá sem fenda e estados abrindo mais rápido".

### Versão 0.112.0 — APK, exe e site

- **O que mudou:** a versão 0.112.0 junta as rodadas 417 a 437: mapas mais leves ao mexer rápido, ranking pela porcentagem de acerto, nome na língua local desligado de início e a fronteira EUA–Canadá sem fenda.
- **Por quê:** pedido do usuário em 2026-12-25 ("Lança a versão mais recente").
- **Commit:** "Versão 0.112.0".

### Rodada 438 — Somalilândia e norte do Chipre deixam de ser mar

- **Terra que faltava:** em todos os mapas do jogo, a Somalilândia e o norte do Chipre apareciam como mar, e havia um furo no Himalaia (Siachen). A fonte traz esses pedaços sem código de país, e o app os descartava. Agora entram na Somália, no Chipre e na Índia, de perto e de longe, e nos ícones da África e da Ásia. No quiz de estados da Somália, que não tem divisões ali na fonte, a Somalilândia aparece em verde escuro. A lista de países não mudou.
- **Fendas na fronteira dos estados:** aproximando o mapa, apareciam lascas de mar entre o país e os vizinhos, porque os dois têm detalhe diferente. Uma fita na fronteira de terra (`fitaDaFronteira`), por baixo de tudo, tapa o vão. No Marrocos ela inclui a fronteira do Saara Ocidental.
- **Medição (pontos de fenda, aproximado, sem e com a fita):** Croácia 1998 → 649, Guatemala 790 → 277, Portugal 450 → 159, Nigéria 1035 → 136, Alemanha 771 → 573. O resto conferido (Alemanha, Argentina) é baía e boca de rio.
- **Fluidez:** a primeira versão da fita pesava 20 a 30% a mais na Rússia. Ela saiu do contorno leve e da Rússia, onde não fechava nada.
- **Ainda aberto:** Ucrânia, cujo contorno vem de outra fonte e não casa com o dos vizinhos (887 pontos); e, em zoom médio, antes de o detalhe entrar, sobra um pouco de fenda.
- **Robô novo:** `ferramentas/fendas.mjs` conta as fendas e pinta onde estão.
- **Arquivos:** `src/components/mapaLeve.ts`, `mapaGeometria.ts`, `GeoMap.tsx`, `src/data/geo.ts`, `iconesContinentes.json`, `src/dominio/DominioAmerica.tsx`, dois testes, `scripts/dados/build-icones-continentes.mjs`, docs.
- **Verificação:** varredura de 193 países com o robô; fotos de Etiópia, Somália, Djibuti, Turquia, Índia e África; todas as etapas do `npm run check` (500 testes). Não testado num celular de verdade.
- **Commit:** "Somalilândia e norte do Chipre deixam de ser mar".

### Rodada 439 — O mapa desenhado pela placa de vídeo

- **Por quê:** o usuário mandou duas fotos com 16 e 35 FPS na América do Norte aproximada, e decidiu que o app só é lançado com 60 FPS constantes.
- **Causa:** o SVG repintava o mapa inteiro a cada zoom grande e a cada dedo solto. No computador de teste era uma tarefa de 11 a 16 ms; no celular, várias vezes mais.
- **O que mudou:** o mapa agora é desenhado em WebGL, por baixo do SVG, que ficou só com nomes, cidades, seta, foco e leitor de tela. Vale em todos os mapas que se movem (países, estados, capitais, Digitar, estudo, membros e fronteiras), com rios e com o "Mapa realista". As cores continuam vindo do CSS. Sem WebGL, ou se a placa falhar, volta o desenho antigo.
- **Toque:** a região debaixo do dedo é calculada na malha, e não perguntada ao navegador. As formas invisíveis do SVG se acertam meio segundo depois do gesto.
- **Medição (processador 4x mais lento, 10 s de gestos, cerca de 630 quadros):** maior tarefa da placa de 11 (América do Norte 12, realista 16) para 1 ms; soma na América do Norte de 349 para 79, no realista de 271 para 83. Quadros acima de 20 ms: América do Norte 4 → 1, mundo 12 → 2; nos outros, de 0 a 5.
- **Ainda aberto:** uma pausa de 20 a 70 ms, uma ou duas vezes, quando o navegador limpa a memória depois de abrir o mapa. Em 40 s de gestos continuaram 3 quadros lentos em cerca de 2.400. Abrir o mundo custa até 0,05 s a mais na maior pausa (6x mais lento).
- **Fora desta rodada:** nas perguntas com figura parada (Rios, Ilhas do Pacífico), a pinça amplia a página inteira, pelo navegador, e pula quadros.
- **Biblioteca nova:** `earcut` (ISC, sem dependências), que divide os países em triângulos. Conferida em 3.121 estados: a área bate em todos, menos num atol das Maldivas (0,9%).
- **Robôs novos:** `quadros.mjs` (fluidez), `iguais.mjs` (mesmos toques em dois builds) e `responder.mjs` (quadros ao responder).
- **Arquivos:** `src/components/mapaGl.ts`, `malha.ts`, `malha.worker.ts`, `malha.test.ts`, `GeoMap.tsx`, `GeoMap.css`, `nomeLocal.test.tsx`, robôs, docs.
- **Verificação:** respostas iguais às da versão antiga em 12 mapas (celular, computador com mouse, tema escuro, realista) e fotos lado a lado; perda e volta da placa de vídeo; todas as etapas do `npm run check` (502 testes). **Não testado num celular de verdade, nem no exe.**
- **Commit:** "Mapa desenhado pela placa de vídeo".

### Rodada 440 — Mapa sem quadro perdido em celular lento; versão 0.112.1

- **O que mudou:** mexer no mapa não perde mais quadros nem num celular 8 vezes mais lento que o computador de teste. Duas causas: o mapa perguntava o tamanho da tela a cada quadro, e reposicionava as 800 formas invisíveis junto com os nomes. Agora mede uma vez por gesto, e as formas ficam num grupo à parte, que se acerta depois.
- **Defeitos da rodada 439, corrigidos antes de publicar:** no celular aproximado, o nome de um lugar com o meio fora da tela ficava cortado na borda (Renânia-Palatinado). E o "Mapa realista" sem placa de vídeo recortava as ilhas aumentadas no tamanho errado.
- **Medição (8x mais lento, FPS na tela, 10 s de gestos, cerca de 630 quadros; perdido = mais de 25 ms):** mundo 11 → 0, América do Norte 1 → 0, Rússia 0, Américas e África 1, Canadá 2, Europa 3, Europa no Digitar 4. O maior foi 178 ms, no Digitar, uma vez.
- **Telas sem mapa (4x mais lento):** rolar "Mais quizzes", Ajustes, estudo, listas do domínio e Buscar não perde quadro. Abrir uma tela ainda tem uma pausa: nenhuma nos menus, 55 a 64 ms em Ajustes e Buscar, 65 a 130 ms no domínio e no estudo.
- **Correção de uma medida da 439:** abrir o mundo não ficou mais lento. Em 3 vezes, a maior pausa foi de 74 a 115 ms, contra 82 a 139 antes; na Rússia caiu de cerca de 100 para 50.
- **Já tentado:** não pôr o contorno detalhado nas formas invisíveis do celular. Nem os quadros nem a memória melhoraram. Desfeito.
- **Robôs:** `telas.mjs` (rolagem das telas sem mapa); `quadros.mjs` conta quadros perdidos e aceita `ESPERA`; `nomes.mjs` aceita `SEMENTE`.
- **Arquivos:** `src/components/GeoMap.tsx`, `mapaGl.ts`, `rotulos.ts`, `rotulos.test.ts`, robôs, docs, versão.
- **Verificação:** respostas iguais às da versão antiga em 9 mapas, com o mesmo sorteio; nomes tampados iguais no México e na Alemanha; todas as etapas do `npm run check`. APK com versão (código 157) e assinatura certas; o exe abriu e jogou com a placa de vídeo e o relevo. Não testado num celular de verdade. O APK abre o site: a melhoria só chega ao Android depois de publicar.
- **Commit:** "Versão 0.112.1, APK e exe".
