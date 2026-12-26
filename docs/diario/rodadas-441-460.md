# Diário: rodadas 441 a 460

### Rodada 441 — Menos lixo na memória, menos travadas

- **O que mudou:** mexer no mapa e abrir telas travam menos num celular lento. Quatro causas, todas nossas:
  - O desenho criava listas por país e por quadro só para saber o que está na tela. Era 87% da memória pedida durante os gestos, e a limpeza do navegador parava o mapa.
  - O cálculo dos contornos criava listas para cada ponto das fronteiras.
  - Com o mapa parado, o acerto das formas invisíveis refazia o estilo das 797 (41 ms). Agora só as ilhas aumentadas mudam.
  - Ligar a placa de vídeo e medir a tela aconteciam na mesma pausa. Agora são duas, menores.
- **Medição da memória:** nos gestos, Europa 24,6 → 2,2 MB e África 28,7 → 3,0 MB; ao abrir a Europa, 36 → 18,6 MB.
- **Medição dos quadros perdidos (8x mais lento, mais de 25 ms, cerca de 630 quadros):** África no Digitar 1 (112 ms) → 0; Canadá 0; América do Norte 0; mundo, no meio da rodada, 5 (até 108 ms) → 2 e 0 em duas vezes. Américas ainda perde 2 (75 ms), pela limpeza de memória que vem da abertura.
- **Pausa na primeira abertura (4x mais lento):** Domínio Europa 119 → 73 ms (média de 4), Europa Meridional no estudo cerca de 71 → 53 ms. Com a placa já ligada antes, não há diferença.
- **Os 2 ou 3 quadros da Europa não são do jogo:** aparecem no mesmo instante com o processador na velocidade normal, com menos de 1 ms de trabalho na página e na placa. Ao que tudo indica, é o relógio do navegador de teste.
- **Robô:** `PERDIDOS=1` no `quadros.mjs` diz o que acontecia em cada quadro perdido.
- **Arquivos:** `src/components/mapaGl.ts`, `GeoMap.tsx`, `mapaGeometria.ts`, `ferramentas/quadros.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; mesmas respostas da versão antiga na Europa, no Caribe, no mundo e na América do Norte com "Mapa realista", e no Domínio Europa no computador. Não testado num celular de verdade.
- **Commit:** "Menos lixo na memória ao mexer e ao abrir mapas".

### Rodada 442 — Américas sem quadro perdido, e o toque na Rússia

- **O que mudou:**
  - Projetar as fronteiras não cria mais um par de números por ponto, e as listas já nascem do tamanho certo. O desenho é o mesmo do D3, ponto a ponto (`semCorte.test.ts`).
  - O lugar do nome revelado era calculado na hora do toque, com a fronteira inteira, três vezes. Agora é calculado nas folgas e guardado.
- **Memória pedida do app aberto até 6 s de mapa:** mundo 75,5 → 50,6 MB; Américas 73,9 → 62,9 MB.
- **Quadros perdidos mexendo (8x mais lento, mais de 25 ms):** Américas 2 → 0, em duas vezes. Mundo de 0 a 2, com o maior em 32 ms, igual à 441.
- **Quadros perdidos respondendo (4x mais lento, 16 toques):** Rússia 2 (59 ms) → 0; Caribe e Brasil 0. No mundo, na França e na Noruega sobra 1 (26 a 63 ms): é a limpeza de memória do navegador, uma vez por mapa.
- **Já tentado:** no mundo, o navegador reorganiza as formas invisíveis a cada quadro (até 10 ms, 8x mais lento). Tirar delas o aumento das ilhas não ajuda. Só escondê-las resolve, mas o leitor de tela deixaria de achá-las. Desfeito.
- **Arquivos:** `src/components/mapaGeometria.ts`, `GeoMap.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`; mesmas respostas e fotos da versão antiga na Rússia, na Alemanha com zoom e nas Américas; 86 nomes revelados iguais na Rússia, na Indonésia e na Noruega, com o mesmo sorteio. Não testado num celular de verdade.
- **Commit:** "Américas e Rússia sem quadro perdido".

### Rodada 443 — Menos memória parada

- **O que mudou:**
  - "Mais quizzes" só entra na memória quando a pessoa chega ao Modo treino ou à Busca. Antes vinha sempre, e era um terço de tudo o que o jogo guardava.
  - O app levava a lista de países da fonte inteira (1,4 MB, com nomes em dezenas de línguas) para usar sete campos. Agora leva `paisesFonte.json`, com 44 KB, gerado por script.
  - O centro e as caixas dos países são calculados sem criar números na memória a cada ponto.
- **Medição da memória na Europa:** o que fica, 29,1 → 18,6 MB; o que é pedido até 6 s de mapa, 138,9 → 105,5 MB. A tela "Mais quizzes" ficou 0,6 MB menor para baixar.
- **Limpeza do navegador (8x mais lento, contra a 441, uma medida de cada):** Indonésia 132 → 85 ms; capitais do Brasil 147 → 118 ms. Ainda custa 1 quadro perdido por mapa.
- **"Mais quizzes" continua abrindo na hora:** 17 ms (4x mais lento), mesmo tocando 0,3 s depois de entrar no Modo treino.
- **Medidos pela primeira vez com o mapa novo (8x):** Ásia com rios 0 perdidos; mapa realista na América do Norte 0 e no mundo 1; OPEP 2; estudo 3.
- **Quadros "sem motivo":** nos 14 conferidos no Domínio Ásia e na Europa, 13 aconteceram com o mapa parado, no limite do zoom. Nada muda na tela, e o navegador pula o quadro: não se vê.
- **Arquivos:** `src/App.tsx`, `src/components/mapaGeometria.ts`, `src/extras/Extras.tsx`, `src/data/paisesFonte.json`, `scripts/dados/build-paises-fonte.mjs`, testes, `DATA_SOURCES.md`, docs.
- **Verificação:** todas as etapas do `npm run check`; dois testes novos (arquivo enxuto igual à fonte, centro igual ao do D3); mesmas respostas da 441 na Europa, África, Ásia e Indonésia; sete jogos de "Mais quizzes" abertos e respondidos. Não testado num celular de verdade.
- **Commit:** "Menos memória parada".

### Rodada 444 — O mundo leve a cada quadro

- **O que mudou:**
  - No celular, as formas invisíveis do mapa somem enquanto o dedo mexe e voltam meio segundo depois, para o leitor de tela e o teclado. Elas custavam até 10 ms por quadro no mundo. É a saída que faltou na 442.
  - Sem mouse e com a placa de vídeo, fica só uma das quatro cópias do mundo: 792 formas viram 198. O toque usa a malha, que tem todas as cópias.
  - Nos mapas dentro de uma página (OPEP, estudo), o primeiro movimento trocava a regra de toque e refazia o estilo de 305 formas. Agora espera o dedo sair.
- **Medição (8x mais lento):** organizar as camadas no mundo, em 8 gestos, 548 → 55 ms no total, e o maior 10 → 2 ms. Quadros mostrados no mundo: 540 e 624 antes, 631 a 637 depois (o antes variou muito; o ganho certo é o das camadas). Perdidos: OPEP 2 → 0; mundo 0, 1 e 1, só pela limpeza de memória (68 a 135 ms, uma vez).
- **Sem mudança:** abrir o mundo (maior quadro de 60 a 96 ms, 4x mais lento, antes e depois).
- **Deixado como está:** a pinça na figura parada das perguntas amplia a página inteira. É a ampliação do navegador, útil para quem enxerga pouco.
- **Arquivos:** `src/components/GeoMap.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`; mesmas respostas da 443 no mundo, na Oceania, na Europa e na Alemanha com zoom; 125 nomes revelados iguais no mundo e no Caribe; rolagem da página no estudo conferida com e sem zoom. Não testado num celular de verdade, nem com leitor de tela ligado.
- **Defeito criado aqui e corrigido na 445:** no celular, os países do quiz sumiam do mapa do mundo e dos continentes. As medidas de quadros do mundo desta rodada foram feitas com o mapa assim; valem as da 445.
- **Commit:** "Mundo leve a cada quadro".

### Rodada 445 — Países de volta ao mapa e metade dos objetos na memória

- **Defeito da 444 corrigido (nunca publicado):** no celular, os países do quiz não eram pintados no mundo e nos continentes, desde a abertura. A placa lia a cor da última cópia do mundo, uma das três que a 444 tirou. Passou porque a comparação só olhava as respostas; agora `iguais.mjs` compara também as cores da foto.
- **O que mais mudou:** nada na tela. O jogo guarda bem menos coisa, e a limpeza de memória do navegador, que é a última causa de quadro perdido, tem menos a percorrer.
  - Os dados vão para o app como texto, e não como código (`json` no `vite.config.ts`): em código, o navegador guardava uma segunda cópia deles.
  - Rios, lagos, ilhas e relevo do "Mais quizzes" só viram objeto quando um quiz usa (`formasEmTexto` e `comForma`).
  - O contorno dos países e o do mini-mapa nascem num texto só. Somados pedaço a pedaço, ficavam em centenas de milhares de partes.
  - Os pontos de fronteira ficam numa lista de números, e não um objeto por ponto.
- **Medição (capitais do Brasil, vindo do Modo treino):** 2,71 → 1,33 milhão de objetos na memória.
- **Quadros (8x mais lento, uma medida de cada):** limpeza nas capitais do Brasil 148 → 76 ms (numa medida anterior da 444, 167). América do Norte sem quadro perdido nas duas; Indonésia 3 → 0; capitais do Brasil 2 e 2; mundo, já com os países pintados e contra a 443: 1 e 2 → 0 e 0, e 553 e 561 → 640 e 638 quadros mostrados; Ásia 0 → 2 (duas limpezas de 65 ms). A limpeza cai em momento diferente a cada vez: o número de quadros perdidos varia sozinho, o de objetos não.
- **Custo:** o arquivo principal cresceu 4% (2,60 → 2,71 MB) e o "Mais quizzes" 2%, antes de comprimir. Abrir o mundo igual (cerca de 60 a 70 ms o maior quadro, 4x mais lento); abrir "Lagos" de cerca de 50 para 60 ms.
- **Descoberto:** `charCodeAt(0)` não junta os pedaços de um texto no navegador atual; `join` junta.
- **Arquivos:** `vite.config.ts`, `src/data/geo.ts`, `src/data/comForma.test.ts`, `src/components/mapaGeometria.ts`, `src/components/MiniMapa.tsx`, `src/components/GeoMap.tsx`, `src/extras/Extras.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`; texto e desenho iguais aos da 444 em 4 perguntas de cada um de 11 quizzes de lugares (o das ilhas gregas não foi aberto pelo robô); mesmas respostas no mundo, Europa, Alemanha, Portugal e Indonésia; fotos e cores iguais às da 443 no mundo, Ásia, Oceania e Europa, e também arrastando. Não testado num celular de verdade.
- **Commit:** "Países de volta ao mapa e metade dos objetos na memória".

### Rodada 446 — App 15 MB menor e limpeza mais curta

- **O que mudou:** nada na tela.
  - As fontes das outras escritas (japonês, coreano, chinês, árabe...) vinham em 397 pedaços, sempre todos. O build leva só os 118 que têm alguma letra usada no app (`soLetrasUsadas`, no `vite.config.ts`).
  - Os mapas originais saem da memória depois de montados, e as tabelas de nomes em 20 idiomas são lidas linha por linha, quando preciso (`emTexto` e `src/data/emTexto.ts`).
- **Medição:** pasta do app 54 → 39 MB. Objetos na memória: mundo 1,00 → 0,62 milhão; capitais do Brasil 1,33 → 0,91 milhão.
- **Limpeza forçada com o mundo aberto (8x mais lento, mediana de 15):** 55 → 37 ms contra a 445. Bloqueando todas essas fontes ela cai para 26 ms: eram metade da pausa.
- **Correção do que a 445 dizia:** o número de objetos pesa menos do que parecia. Na limpeza forçada, 443, 445 e esta versão antes das fontes deram quase o mesmo (48 a 60 ms). As fontes pesam mais.
- **Quadros perdidos (8x, uma medida, contra a 445):** mundo 0 e 0; Ásia 1 e 2; capitais do Brasil 0 e 0; Indonésia 4 → 0. **Na Ásia a pausa continua** (65 → 68 ms) aos 10 s: ainda sem explicação.
- **Custo:** o arquivo principal, comprimido, 750 → 763 KB. O app aparece no mesmo tempo (cerca de 0,15 s, 4x mais lento), e o mundo abre igual.
- **Robôs novos:** `memoria.mjs` (de quem são os objetos) e `limpeza.mjs` (quanto dura a limpeza).
- **Arquivos:** `vite.config.ts`, `src/data/emTexto.ts` e teste, `src/data/geo.ts`, `nomesEstadosAmerica.ts`, `nomesPaises.ts`, `src/game/revisao.ts`, `src/dominio/DominioAmerica.tsx`, `src/components/mapaLeve.ts`, `GeoMap.tsx`, `src/extras/Extras.tsx`, `ferramentas/`, docs.
- **Verificação:** todas as etapas do `npm run check`. 432 textos com letras de fora do alfabeto latino, fotografados: imagens idênticas às da 445. Contra a 443, mesmas respostas e cores em 12 telas, mais mundo e Ásia no realista, no escuro com daltonismo e no computador; busca igual em alemão e português. 62 telas sem texto cortado. Não testado num celular de verdade.
- **Commit:** "App 15 MB menor e limpeza mais curta".

### Rodada 447 — Quase metade do lixo na abertura dos mapas

- **O que mudou:** nada na tela. O lugar de cada nome no mapa era calculado pelo D3 (a biblioteca de mapas), que cria um objeto por ponto da fronteira. Agora usa a conta direta que o contorno já usava, e a área de cada ilha é guardada em vez de refeita.
- **Medição (memória pedida do app aberto até 4 s de mapa):** mundo 162 → 94 MB. Na Ásia, 96 MB agora; não medi o antes.
- **Quadros perdidos na Ásia (8x mais lento, duas medidas de cada):** 0 e 0 nas duas versões. Na 446 ela tinha perdido 2.
- **Não provado:** que a pausa de limpeza ficou mais curta. Ela é rara e muda de hora a cada vez: em cinco aberturas do mundo com cada versão, quase nunca apareceu.
- **Robô novo:** `lixo.mjs` (quem pede memória na abertura).
- **Arquivos:** `src/components/mapaGeometria.ts` (`areaNaEsfera`, `semCorte`, `meioDaArea`), `GeoMap.tsx`, `semCorte.test.ts`, `ferramentas/lixo.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; o teste compara a área de cada parte com a do D3. Contra a 446: 170 nomes revelados nos mesmos lugares (mundo, Rússia e Indonésia) e mesmas respostas em 6 mapas; no mundo, só o vermelho do erro ainda aceso na foto mudou. Não testado num celular de verdade.
- **Commit:** "Quase metade do lixo na abertura dos mapas".

### Rodada 448 — O que o usuário apontou nas fotos

- **Opções bloqueadas:** sem o Modo complexo, "Estados", "Modo domínio" e "Mais quizzes" sumiam. Agora aparecem em cinza, com cadeado; o toque explica e tem o botão "Ativar agora".
- **Mapas e Mundo:** eram duas telas quase iguais, uma dentro da outra. Agora há uma lista só (Mundo inteiro e cinco continentes), usada em "Começar" e em "Mapas". Cada continente abre as suas partes. "América do Norte e Central" e "América do Sul e Caribe" foram para dentro de Américas. Voltar leva à tela de onde se veio.
- **Bandeiras de estados:** de 4 para 32 países, com 418 bandeiras novas (2,2 MB), trazidas só ao escolher o país. Cada uma foi olhada; saíram as que trazem o próprio nome escrito e as repetidas.
- **Contador de FPS:** contava o tempo em que o app ficou em segundo plano, e o primeiro número ao voltar saía baixo (3 segundos fora davam perto de 16). Agora recomeça.
- **Tela inicial (8x mais lento):** no primeiro segundo 3 quadros, no segundo 40 a 42, depois 60. Não reproduzi 16 com ela parada: que a foto do usuário seja esse caso é hipótese.
- **Arquivos:** `src/App.tsx`, `src/components/MedidorFps.tsx` e teste, `Bloqueado.css`, `src/perguntas/Perguntas.css`, `src/extras/Extras.tsx`, `src/i18n/`, `src/data/bandeirasPaises/`, `scripts/dados/build-bandeiras-paises.mjs`, `ferramentas/empacotar-bandeiras.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos em 360 e 320 px, claro e escuro, em português e alemão. Não testado num celular de verdade.
- **Commit:** "Opções bloqueadas à vista, uma lista só de continentes e 28 países nas bandeiras".

### Rodada 449 — Tela inicial sem a parada de meio segundo depois de abrir

- **O que mudou:** a tela inicial trava menos ao abrir o app.
  - O preparo dos países do mundo rodava de uma vez só; agora solta a tela a cada 8 ms (`emFatias`, em `src/data/geo.ts`).
  - Os nomes dos estados em 20 idiomas (1,3 MB) saíram do arquivo principal: só a busca e as estatísticas usam, e eles vêm logo depois, numa folga.
- **Medição (8x mais lento, 3 vezes cada versão, contra a 448):** soma das pausas acima de 34 ms 368, 385 e 435 → 167, 184 e 217 ms. A parada de 117 a 134 ms, meio segundo depois de abrir, sumiu. Arquivo principal 3,09 → 1,90 MB.
- **Sobra:** cerca de 100 ms ao ler o código, atrás da tela de carregamento.
- **Robô novo:** `inicio.mjs` (pausas da abertura e de onde vêm).
- **Arquivos:** `src/data/geo.ts`, `src/App.tsx`, `ferramentas/inicio.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check` (508 testes). Não testado num celular de verdade.
- **Commit:** "Tela inicial sem a parada depois de abrir".

### Rodada 450 — Mapa-múndi de cantos retos, fronteiras iguais e relevo em tudo

- **Mapa-múndi de cantos retos** (projeção de Patterson, autorizado pelo usuário): em tela larga o mapa vai de borda a borda. A Groenlândia e outros territórios, que eram mar no "Mundo inteiro", aparecem em verde escuro.
- **Fronteiras da mesma grossura.** Eram seis causas:
  - No mundo, a Rússia, a Índia, a Ucrânia e o Marrocos usavam um desenho e os vizinhos outro: saíam duas linhas quase juntas. Agora todos vêm da mesma malha (`aplicarPontoDeVista`, em `geo.ts`; saiu `pontosDeVista.json`).
  - Países pequenos (Bélgica, Bósnia) tinham traço próprio, que engrossava ao aproximar.
  - O contorno das ilhotas saía também por dentro.
  - No realista, a linha dos vizinhos tinha 1,75 px; agora 0,5 px.
  - Em monitor comum, a costa saía mais clara que a fronteira entre dois países.
  - País respondido ganhava traço de 1,5 a 2 px. Agora isso só acontece no modo para daltônicos, onde o traço diz o resultado.
- **Mapa realista:** países pequenos e ilhas eram verde liso; agora todos têm relevo, e o ponto das ilhotas usa a cor do terreno.
- **Medição:** fronteiras desencontradas no mundo, na mesma régua: KZ-RU 125, CN-RU 68, MN-RU 67, IN-PK 50, RU-UA 36, EH-MR 31 e DZ-MA 29 graus; todas saíram da lista das maiores. Europa (8x mais lento, 2 vezes): 1 e 0 quadros perdidos, contra 2 e 2 da 449. Mundo: 3 a 5 contra 0 a 3; mudando o ponto do gesto, 1 e 4 contra 0 e 3. Nesses quadros, nada ocupa o processador nem a placa: causa ainda não achada.
- **Arquivos:** `src/components/` (`mapaGeometria.ts`, `GeoMap.tsx`, `GeoMap.css`, `mapaGl.ts`, `mapaLeve.ts`, `MiniMapa`), `src/data/geo.ts`, `src/extras/Extras.tsx`, `src/App.tsx`, `ferramentas/foto.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check` (510 testes; um novo exige a fronteira única em 11 pares); fotos do mundo, Europa, Ásia, Oceania, Brasil, Alemanha e EUA. Sem mar falso em 360, 768 e 1440 px. Não testado num celular de verdade.
- **Commit:** "Mapa-múndi de cantos retos, fronteiras iguais e relevo em todos os países".

### Rodada 451 — Quiz de estados sem frestas e com uma linha só na fronteira do país

- **Frestas claras:** entre os estados e o país vizinho (Alemanha, Saxônia, Baviera) aparecia o azul do mar. A fita que tapa esse vão só era desenhada de perto; agora é sempre.
- **Realista:** na fronteira do país havia duas linhas quase juntas, a do estado e a do vizinho, que vêm de fontes diferentes; de perto, a fita aparecia como uma linha preta grossa. Agora o relevo é pintado por camada (vizinhos, fita, estados), e sobra a linha do estado.
- **Medição (8x mais lento, normal e realista, contra a 449):** Alemanha 0 e 1 quadro perdido, contra 0 e 1. Brasil sozinho: 0.
- **Quadros perdidos:** a parada de 77 a 125 ms no Brasil era o navegador limpando a página anterior do robô. Os do mundo (33 ms) não têm nada rodando no processador nem na placa: o navegador pula um tempo de tela. Não achei o que o jogo possa mudar.
- **Arquivos:** `src/components/GeoMap.tsx`, `GeoMap.css`, `mapaGl.ts`, `mapaGeometria.ts`, `src/dominio/DominioAmerica.tsx`, `src/data/geo.ts`, docs.
- **Verificação:** todas as etapas do `npm run check` (510 testes); fotos de perto da Alemanha e da Bolívia no realista, e das duas, da Noruega e do mundo. Não testado num celular de verdade.
- **Commit:** "Quiz de estados sem frestas e com uma linha só na fronteira".

### Rodada 452 — Relevo nas ilhas dos quadros à parte

- **O que mudou:** no modo realista, as ilhas mostradas num quadro à parte (Havaí, Açores, Madeira, Canárias, Galápagos e as dos outros países com quadro) ficavam em verde liso. Agora têm o relevo do lugar delas.
- **Por quê:** o relevo era calculado só com a projeção do mapa, e cada quadro tem a sua (`lugarEm`, em `relevo.ts`). Sem a placa de vídeo, elas continuam sem relevo.
- **Conferido em foto, sem nada a corrigir:** Europa e África no tema escuro, mapa do domínio, modo estudo, Nomear no mapa, Desertos, União Europeia e cidades de um distrito de Portugal (normal e realista).
- **Medição (Estados Unidos, realista, 8x mais lento, 2 vezes):** 0 quadro perdido, como na 449.
- **Arquivos:** `src/components/relevo.ts`, `relevo.test.ts`, `GeoMap.tsx`, `GeoMap.css`, docs.
- **Verificação:** todas as etapas do `npm run check` (511 testes); fotos dos Estados Unidos, Portugal, Espanha e Equador. Os outros países com quadro não foram fotografados. Não testado num celular de verdade.
- **Commit:** "Relevo nas ilhas dos quadros à parte".

### Rodada 453 — Costa inteira em Fiji, Nova Zelândia e outros países de ilhas

- **Costa apagada:** com o mapa afastado, a ilha principal de Fiji tinha uma reta no lugar da costa, e a Nova Zelândia, Maurício e Palau ficavam cheios de pontas retas. A tolerância do contorno leve usa o tamanho do país em graus, e a linha de data (360°) e as ilhas dos quadros à parte entravam na conta. Agora não entram. Também melhora Seicheles, Kiribati, Portugal, Antígua e Barbuda, Equador, Rússia, Guiné Equatorial, Micronésia e Espanha.
- **Linha falsa:** a fonte corta a terra no meridiano de 180°, e a linha aparecia em Taveuni e outras 2 ilhas de Fiji, em Tchukotka e na ilha de Wrangel. `scripts/dados/linhaDeData.mjs` junta os pedaços, com os pontos da fonte; a área é a mesma. Aplicado aos 4 arquivos (FJ, KI, NZ, RU) sem rodar o script dos estados inteiro.
- **Medição (realista, 8x mais lento):** Nova Zelândia e Rússia com 0 quadro perdido, como na 449.
- **Arquivos:** `src/components/simplificar.ts`, `mapaGeometria.ts`, `src/dominio/DominioAmerica.tsx`, `src/data/estadosAmerica/`, `src/data/linhaDeData.test.ts`, `scripts/dados/`, docs.
- **Verificação:** todas as etapas do `npm run check` (512 testes); fotos de Fiji, Nova Zelândia, Maurício, Palau, Rússia e Oceania. Os outros países da lista não foram fotografados. Não testado num celular de verdade.
- **Commit:** "Costa inteira em Fiji, Nova Zelândia e outros países de ilhas".

### Rodada 454 — Itália e África do Sul deixam de ser mar nos mapas dos vizinhos

- **Como foi achado:** fotos do quiz de estados de todos os 193 países, no tamanho de celular, olhadas em folhas (`ferramentas/album.mjs` e `paginas.mjs`).
- **País inteiro virava mar:** a Itália nos mapas da Áustria, da Suíça e de San Marino, e a África do Sul nos de Essuatíni e do Lesoto. O defeito já está na versão do site. No país cortado pela borda da tela, o D3 escreve o buraco (San Marino) antes do contorno, e `malha.ts` supunha o contrário. Agora cada buraco vai para o contorno que o contém.
- **Buracos cor de mar:** Baikonur (Cazaquistão), Llívia (França), Nahwa (Omã), o Vaticano e um enclave na Armênia ganharam terra por baixo; a faixa ao lado de Jerusalém, na Cisjordânia, também.
- **Medição (8x mais lento):** África 0 quadro perdido, como na 449. Áustria, 4 vezes: 1, 1, 0 e 0 (26 a 29 ms), contra 0 nas quatro da 449.
- **Arquivos:** `src/components/malha.ts`, `malha.test.ts`, `src/dominio/DominioAmerica.tsx`, `ferramentas/album.mjs`, `ferramentas/paginas.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check` (513 testes); fotos dos cinco mapas da Itália e da África do Sul, da África do Sul, do Cazaquistão, da Palestina e do mundo. Llívia, Nahwa, o Vaticano e o enclave da Armênia não foram vistos de perto. Não testado num celular de verdade.
- **Commit:** "Itália e África do Sul deixam de ser mar nos mapas dos vizinhos".

### Rodada 455 — Mapa realista sem manchas escuras nem riscos no pé da tela

- **Como foi achado:** fotos do quiz de estados dos 193 países no modo realista, em tela de celular.
- **Manchas:** em volta dos países pequenos sem litoral (Liechtenstein, Luxemburgo, Andorra, San Marino, Kosovo, Essuatíni) havia pedaços verde-escuros. A peça que tapa as frestas (rodada 451) era pintada duas vezes onde se sobrepõe. Agora cada ponto é pintado uma vez só (estêncil da placa de vídeo, `umaVez`).
- **Riscos:** na Espanha, no Cazaquistão, na Geórgia e em outros, o relevo acabava antes do pé da tela e a última linha era esticada. A imagem do relevo ficou mais alta.
- **Medição (realista, 8x mais lento):** Cazaquistão 1, 0 e 0 quadro perdido, contra 0 na 449. Áustria 1 em três medições, contra 0. Pelo rastro da Áustria no modo normal, é o primeiro quadro do toque (25 a 27 ms, contra 23 a 24; o limite é 25), com as mesmas tarefas longas nas duas versões.
- **Arquivos:** `src/components/mapaGl.ts`, `GeoMap.tsx`, `ferramentas/album.mjs`, `ferramentas/paginas.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check` (513 testes); fotos de Liechtenstein, San Marino, Luxemburgo, Espanha, Cazaquistão e Geórgia depois da correção. Não testado num celular de verdade.
- **Commit:** "Mapa realista sem manchas escuras nem riscos no pé da tela".

### Rodada 456 — Vizinhos dos países pequenos com a costa de verdade

- **O defeito:** no quiz de estados de países pequenos, os vizinhos vinham do mapa de menos detalhe. A Malásia, em volta de Singapura, era uma linha reta; o mesmo no Catar, em Brunei, no Timor-Leste e em Trinidad e Tobago.
- **O que mudou:** 34 países pequenos têm os vizinhos em 10m, com menos detalhe longe do país (715 KB no total, cada arquivo só carrega com o país dele). Fora ficam os que têm território disputado por perto, que seguem no mapa de sempre. A fita da fronteira ficou mais fina neles: em Brunei, passava da costa.
- **Regiões do mundo:** fotos dos 20 mapas de países (mundo, continentes e regiões) nos modos normal e realista, sem defeito novo. O fundo liso abaixo da Antártida nas Américas já existia (igual na 449) e vem da regra de mostrar todos os países inteiros.
- **Toque (nota da rodada 455):** repetido, a versão nova perdeu 0 quadro nas duas medições, e a 449 perdeu 0 e 11. A diferença anotada não se confirmou.
- **Medição (realista, 8x mais lento):** Timor-Leste, Bélgica e Belize sem quadro perdido.
- **Arquivos:** `scripts/dados/build-vizinhos-perto.mjs`, `src/data/vizinhosPerto/`, `src/data/vizinhosPerto.test.ts`, `src/dominio/DominioAmerica.tsx`, `ferramentas/album.mjs`, `DATA_SOURCES.md`, docs.
- **Verificação:** todas as etapas do `npm run check` (515 testes); fotos de 19 dos 34 países. Não testado num celular de verdade.
- **Commit:** "Vizinhos dos países pequenos com a costa de verdade".

### Rodada 457 — Costa de verdade em volta de mais 25 países

- **O que mudou:** os vizinhos detalhados da rodada 456 passaram de 34 para 59 países, até 6 graus de tamanho (antes, 4). Entraram Gâmbia, Guiné-Bissau, Guiné Equatorial, Eslovênia, Bósnia, Suíça, Albânia, Irlanda, Camboja, Emirados, Kuwait, Uruguai e outros. As fozes dos rios e as ilhas em volta aparecem com a forma certa.
- **Por que tinham ficado de fora:** bastava um país com território disputado aparecer longe, ao arrastar. Agora só fica de fora quem está perto de um deles (meio país de distância). Os disputados seguem com o desenho de sempre, e uma terra sem linha (`chao`) fica por baixo para a divisa não abrir fresta.
- **Peso:** 2,1 MB de dados; a pasta do app foi de 42,5 para 43,9 MB. Cada arquivo só carrega com o país dele.
- **Medição (realista, 8x mais lento):** Suíça, Camboja e Bósnia, 0 quadro perdido em duas medições cada, igual à 449.
- **Arquivos:** `scripts/dados/build-vizinhos-perto.mjs`, `src/data/vizinhosPerto/`, `src/dominio/DominioAmerica.tsx`, `ferramentas/album.mjs` (`SO=AD,LU` fotografa só esses), docs.
- **Verificação:** todas as etapas do `npm run check` (515 testes); fotos no realista de 58 dos 59 (Mônaco não está na lista de Estados) e de seis mapas arrastados para o lado. Não testado num celular de verdade.
- **Commit:** "Costa de verdade em volta de mais 25 países".

### Rodada 458 — Quiz de estados abre mais rápido e o mapinha não cobre mais o país

- **Como foi achado:** medindo o tempo de abrir contra a versão da rodada 449. As rodadas 451 a 457 tinham deixado a abertura uns 100 ms mais lenta (celular 6x mais lento): a fita das fronteiras passou a ser desenhada já ao abrir, e os vizinhos detalhados têm mais pontos.
- **Só o que se alcança:** o quiz de um país calculava o mundo inteiro. Agora ficam só os países a até quatro vezes o tamanho dele (`aoAlcance`), que é mais do que dá para arrastar.
- **Conta direta:** os mapas de país passaram a usar o atalho de projeção que o mundo e os continentes já tinham (`projetarDireto`), dentro da área desenhada.
- **Medição (abrir o quiz, três vezes cada, agora contra a 449):** Singapura 83 a 97 ms contra 274 a 345; Alemanha 224 a 247 contra 394 a 416; Brasil 364 a 437 contra 400 a 437, sem ganho claro.
- **Mapinha:** em Camarões, Benin e Burundi ele cobria a ponta do país. No toque, as formas do mapa não respondem ao dedo, e ele media "nada embaixo" (erro antigo e intermitente). Agora elas respondem só durante a medida, e o mapinha aparece já no canto certo.
- **Fluidez (realista, 8x mais lento):** Alemanha e Indonésia 0 perdido. Brasil 1, 0 e 1, contra 0, 0 e 1 na 449: fica anotado.
- **Arquivos:** `src/components/mapaGeometria.ts`, `MiniMapa.tsx`, `GeoMap.tsx`, `GeoMap.css`, `src/dominio/DominioAmerica.tsx`, testes, `ferramentas/abrir.mjs`, `ferramentas/comparar.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check` (519 testes); fotos dos 193 países no modo normal, comparadas com as de antes. As únicas diferenças sem relação com as rodadas 454 a 457 são os três mapinhas. Os mapas de cidades, que usam a mesma lista de vizinhos, não foram fotografados. Não testado num celular de verdade.
- **Commit:** "Quiz de estados abre mais rápido e o mapinha não cobre mais o país".

### Rodada 459 — Costa de verdade em volta de mais 29 países

- **Como foi achado:** fotos de 59 mapas de cidades do Canadá, Grécia, Holanda e Portugal, que faltavam desde a 458. Nenhum vizinho sumiu. Em distritos de fronteira (Viana do Castelo, Groninga, Egeu Setentrional), a costa do país ao lado saía em linhas retas.
- **O que mudou:** os vizinhos detalhados agora valem para países de até 10 graus (eram 6), com o mesmo detalhe dos pequenos: Alemanha, Áustria, Dinamarca, Tunísia, Quênia e outros. São 88 países (eram 59). Em Portugal e Holanda conta a parte maior, porque as ilhas ficam do outro lado do oceano. A distância mínima até territórios disputados caiu de metade para um quinto do país, e com isso entraram Portugal, Grécia, Croácia, Sérvia e Tchéquia. Os 59 arquivos antigos saíram idênticos.
- **Limite:** em Viana do Castelo ainda há um trecho reto na costa da Galiza.
- **Medição (celular 6x mais lento, abrir o quiz, contra a 458):** Alemanha 232 a 268 ms contra 220 a 255; Grécia 211 a 227 contra 208 a 219; Áustria e Senegal iguais. Abrir a tela do país ficou uns 5 a 20 ms mais lento.
- **Fluidez (realista, 8x mais lento):** Brasil 0 perdido em quatro medições, igual à 449: a dúvida da 458 não se confirmou. Alemanha 2, 0, 0 e 0; Grécia 1, 0, 0 e 0; Senegal 0.
- **Peso:** a pasta do app foi de 43 para 46 MB.
- **Conferido sem mudar nada:** a varredura de cidades em Portugal, Grécia, Holanda, Canadá, Espanha e Índia não achou cidade tampada nem fora da tela; o tema escuro em oito mapas está certo.
- **Arquivos:** `scripts/dados/build-vizinhos-perto.mjs`, `src/data/vizinhosPerto/`, `ferramentas/album.mjs`, `paginas.mjs`, `arrastar.mjs` (novo), docs.
- **Verificação:** todas as etapas do `npm run check` (519 testes); os 29 países novos fotografados no modo normal, oito deles também no realista e oito arrastados até a borda, sem fresta. Cidades fotografadas de novo só em Portugal, Grécia e Holanda. Não testado num celular de verdade.
- **Commit:** "Costa de verdade em volta de mais 29 países".

### Rodada 460 — Rússia sem travar ao aproximar, e um medidor de fluidez mais honesto (0.114.0)

- **O medidor era fácil demais:** `quadros.mjs` esperava a resposta de cada toque, e o mapa só andava em 1 de cada 4 quadros. Um dedo de verdade mexe em todos. Agora manda um toque por quadro (o mapa anda em 430 a 520 quadros de uns 710). Os "0 perdidos" das rodadas anteriores valem para um gesto mais leve que o real.
- **Mundo a 33 ms, explicado:** os quadros perdidos anotados desde a 450 caíam com o mapa parado no limite do zoom; sem nada mudando na tela, o navegador de teste espaça os quadros sozinho. O medidor agora conta esses à parte ("parado").
- **Travada de verdade achada e corrigida:** meio segundo depois de aproximar, o jogo trocava o contorno leve pelo detalhado também no desenho invisível, que no toque só serve ao leitor de tela. Na Rússia eram 44 a 52 ms de conta e 22 a 35 de layout, e uma vez 224 ms com o dedo no mapa. Agora ele fica no contorno leve quando a placa de vídeo desenha; se ela cair, o detalhado volta.
- **Medição (realista, 8x mais lento, 3 vezes cada):** a troca apareceu em 2 de 3 medições na 459 e em nenhuma agora.
- **O que sobrou:** uma limpeza de memória do navegador (20 a 40 ms) por volta de 1 vez em 10 s de movimento sem parar, no mundo, Ásia e Rússia: 0 a 2 quadros perdidos em uns 480.
- **APK e exe 0.114.0** gerados. APK: versionCode 161, certificado igual ao do site. Exe: abriu, jogou e a foto está certa.
- **Arquivos:** `src/components/GeoMap.tsx`, `ferramentas/quadros.mjs`, arquivos da versão, docs.
- **Verificação:** todas as etapas do `npm run check` (519 testes); os mesmos toques na Rússia e na Noruega aproximadas deram as mesmas respostas e cores nas duas versões. A queda da placa de vídeo não foi simulada. Não testado num celular de verdade.
- **Commit:** "Versão 0.114.0: Rússia sem travar ao aproximar e costas de verdade em volta de 88 países".
