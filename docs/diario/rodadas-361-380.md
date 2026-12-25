# Diário: rodadas 361 a 380

### Rodada 361 — Cartão de resultado cabe em celular pequeno

- **O que mudou:** saiu do cartão de fim de jogo a frase "Nenhum erro.", que repetia o "Erros: 0" de cima. Em tela com menos de 360 de largura, os botões ficaram um pouco mais estreitos e cabem lado a lado.
- **Por quê:** em celular pequeno (320 × 568), o botão "Compartilhar" aparecia cortado. O mapa também ganhou espaço, porque o cartão ficou mais baixo.
- **Medição:** América do Sul e Tailândia em quatro telas (320 × 568, 360 × 640, 412 × 915 e 740 × 360): nenhum botão cortado. Com erros na partida (América do Sul), os três botões também aparecem inteiros; a lista de erros continua rolando dentro do cartão.
- **Arquivos:** `src/game/ClickGame.tsx`, `src/game/ClickGame.css`, `src/telas.test.tsx` e a frase apagada nos arquivos de idioma em `src/i18n/`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade; os outros idiomas não foram fotografados.
- **Commit:** "Cartão de resultado cabe em celular pequeno".

### Rodada 362 — Respostas cabem nos botões em celular pequeno

- **O que mudou:**
  - "República semipresidencialista" não vaza mais do botão: quebra em "semi-presidencialista". Qualquer outra palavra maior que o botão também quebra em vez de vazar.
  - Em celular baixo (até 600 de altura), o mapa da pergunta ficou um pouco menor, e o botão "Próxima" aparece inteiro.
  - O "✓" e o "✗" ficam sempre junto da palavra. Com mouse, em janela estreita, ficavam sozinhos na linha de cima.
- **Como foi achado:** um robô abriu 70 quizzes de "Mais quizzes" em tela de 320 × 568, respondeu a uma pergunta em cada e procurou texto cortado, botões sobrepostos e botões fora da tela. Os menus (em português, alemão e polonês) não tinham defeito.
- **Verificação:** depois da correção, 52 dos 70 quizzes foram abertos de novo, e em nenhum o "Próxima" saiu da tela. Sete deles, em 320 × 568 e 360 × 600, foram refeitos com o ajuste final do mapa, sem mar falso dos lados. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Arquivos:** `src/perguntas/Perguntas.css`, `src/perguntas/Perguntas.tsx`, `src/extras/Extras.tsx`, `src/i18n/pt.ts`, `src/i18n/es.ts`.
- **Commit:** "Respostas cabem nos botões em celular pequeno".

### Rodada 363 — Palavras inteiras na letra grande e fluidez dos quizzes medida

- **O que mudou:**
  - Com letra grande e fonte para dislexia juntas, as respostas das perguntas com mapa usam uma letra um pouco menor. Nomes como "Champlain" partiam no meio.
  - Desfeita uma parte da rodada 362: o "✓" e o "✗" colados na palavra faziam nomes compridos ("Cordilheira", "Montserrat") partirem. Quando a palavra ocupa o botão todo, a marca volta a ficar na linha de cima.
- **Textos conferidos por robô (uma pergunta por quiz):** os 18 quizzes que faltavam em 320 × 568; 29 em alemão; 29 com letra grande; 29 com letra grande e fonte para dislexia. Também 56 telas de menus, estudo, bandeiras e capitais com letra grande. Só a última combinação de letra tinha defeito.
- **Fluidez (processador 6 vezes mais lento, 51 dos 70 quizzes):** a resposta aparece em até 50 ms. A abertura mais lenta foi "Países com fronteira com a Rússia", com 0,7 s. A demora de 2 a 3 segundos contada pelo usuário não apareceu.
- **Arquivos:** `src/perguntas/Perguntas.css`, `src/perguntas/Perguntas.tsx`, `src/extras/Extras.tsx`.
- **Verificação:** depois do ajuste final, 14 quizzes foram refeitos com a letra grande e larga, sem palavra partida. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Palavras inteiras nas respostas com letra grande".

### Rodada 364 — Mapinhas das perguntas sem mar falso

- **O que mudou:**
  - Em "Nomear no mapa", a Rússia aparecia minúscula, com o mundo inteiro no meio do quadro e 32% dele de mar que não existe. Agora ela enche o quadro. Canadá e Estados Unidos também abrem um pouco maiores.
  - Em "Ilhas do Pacífico", o mapa das ilhas Chatham, de Páscoa e Rapa Iti para no polo Sul. Nas Chatham, 22% do quadro era mar falso.
  - Oceanos e a Cordilheira dos Andes têm um tamanho mínimo, para o mundo cobrir o quadro. O Atlântico e o Pacífico perdem uma ponta no norte.
- **Como foi achado:** uma conta em cada mapa vê se algum ponto do quadro fica fora do planeta. Na primeira medição, de 889 mapas, 6 dos que caem no quiz tinham sobra.
- **O teste agora é permanente:** cobre todos os países, ilhas do Pacífico, do Caribe e da Grécia, lagos, cordilheiras, penínsulas, golfos, montanhas, desertos, mares, oceanos e rios.
- **Ainda sobra:** em celular baixo, onde o quadro fica mais largo, os oceanos podem mostrar um pouco de mar falso nos cantos. O mapa final do Oceano Antártico não foi fotografado.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/pertoDoQuadro.test.ts`.
- **Verificação:** fotos de antes e depois e 10 perguntas do quiz de verdade. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Mapinhas das perguntas sem mar falso".

### Rodada 365 — Oceanos sem mar falso também em celular baixo

- **O que mudou:** em celular baixo, o mapa dos oceanos Atlântico, Pacífico, Índico e Antártico fica um pouco mais estreito, sem os lados que mostravam mar que não existe. Os mares pequenos continuam na largura toda.
- **Por quê:** era a sobra anotada na rodada 364.
- **Conferido sem mudar nada:** os mapas de 10 regiões do modo estudo, em celular e computador. Os países aparecem inteiros. Só a Rússia, na Europa Oriental em celular em pé, passa da borda direita, como já era combinado.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** fotos do Atlântico, do Pacífico e do Antártico em 360 x 600 e tamanho do quadro medido em mais 4 telas. O Índico só teve o tamanho medido. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Oceanos sem mar falso em celular baixo".

### Rodada 366 — Placar inteiro à vista com a fonte para dislexia

- **O que mudou:** nos quizzes de clicar, no celular, o placar do topo (acertos, erros e tempo) não fica mais debaixo do botão de voltar nem encosta na borda direita. Com a fonte para dislexia, a letra do placar acompanha a largura da tela e fica menor do que antes.
- **Por quê:** o placar não quebra linha. Com letra larga ele vazava pelos dois lados. No pior caso medido (letra grande e fonte para dislexia, tela de 360), isso acontecia em 16 dos 19 idiomas, inclusive português.
- **Conferido sem mudar nada:** com letra grande e fonte para dislexia, Europa, África, Ásia, Oceania e América do Sul abrem com os países à vista. Só a Rússia passa da borda, como já era combinado.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** placar no pior caso (198/198, 28 erros, 12:34) medido em 19 idiomas, 4 combinações de letra e 3 larguras de tela. Em 360 e 390 não sobrou defeito. Em 320, o indonésio com letra grande ainda passa 1 px da borda. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Placar inteiro com a fonte para dislexia".

### Rodada 367 — Resultado, ajustes e régua com a fonte para dislexia

- **O que mudou:**
  - Cartão de resultado: em tela pequena, com a fonte para dislexia, "Jogar de novo" e "Compartilhar" aparecem inteiros. Os textos e botões do cartão ficam menores do que antes.
  - Ajustes: "Dificuldade" não quebra mais no meio da palavra. Se faltar espaço, quem ocupa duas linhas é o valor ao lado ("Com fronteiras").
  - Régua do mapa: "2000 km" cabe na barra com a fonte para dislexia.
- **Por quê:** com letra grande e fonte para dislexia, um ou os dois botões do resultado ficavam cortados em 3 das 4 telas medidas, e os ajustes partiam palavras em 7 dos 19 idiomas.
- **Arquivos:** `src/game/ClickGame.css`, `src/index.css`, `src/components/GeoMap.css`.
- **Verificação:** América do Sul jogada até o fim, sem erros, com o cartão medido em 320 x 568, 360 x 640, 412 x 915 e 740 x 360. Ajustes medidos em 19 idiomas, em 360 de largura. O cartão só foi visto em português e sem erros na partida. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Resultado e ajustes cabem com a fonte para dislexia".

### Rodada 368 — Ilhas certas no mapa realista, e fluidez medida com cada opção

- **O que mudou:** no mapa realista, as Filipinas apareciam como um traço verde grosso com buracos, e Samoa aparecia azul, com o relevo do mar por dentro. Agora as ilhas de traço grosso e os países ampliados ficam de cor única, sem relevo. Os outros países continuam com o relevo.
- **Fluidez medida:** no quiz do mundo inteiro, com o processador 6 vezes mais lento, o arrasto ficou em 60 quadros por segundo nas 4 combinações testadas: mapa comum, realista, com rios, e realista com rios e sem fronteiras. O pior quadro levou 34 ms. O travamento de 2 a 3 segundos relatado não apareceu.
- **Ainda sobra:** no mapa realista, Trinidad e Tobago fica quase da cor do mar no quiz do Caribe.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/GeoMap.css`.
- **Verificação:** fotos do mapa realista no mundo inteiro, na Europa, na Oceania e no Caribe. Não vi os mapas de estados com ele. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Ilhas certas no mapa realista".

### Rodada 369 — Mapa realista liso, com relevo sem quadradinhos

- **O que mudou, só no mapa realista:**
  - O relevo dos países pequenos (Grécia) não aparece mais em quadradinhos: cada ponto mistura os 4 pontos vizinhos da imagem.
  - Trinidad e Tobago e os outros países miúdos ficam de cor única. Antes, Trinidad quase sumia no mar.
  - O relevo demora menos para ser calculado: na Grécia, de 3,4 para 2,6 segundos, e no mundo inteiro, de cerca de 5 para 4 ou 5 segundos (varia muito), com o processador 6 vezes mais lento.
  - A maior pausa durante o carregamento da imagem caiu de cerca de 400 para 215 ms, no mundo inteiro.
- **Ainda sobra:** quando o relevo entra na tela há uma pausa única de uns 400 ms, com o processador 6 vezes mais lento. Antes foi de 519 ms na única medição feita. Fora ela e a do carregamento, o arrasto fica em 60 quadros por segundo.
- **Um palpite errado:** achei que o tempo ia quase todo em converter pontos da tela em coordenadas. Converter 64 vezes menos quase não mudou o total; o que mais pesava era ler as cores da imagem.
- **Arquivos:** `src/components/relevo.ts`, `src/components/relevo.test.ts`, `src/components/GeoMap.tsx`, `src/components/GeoMap.css`.
- **Verificação:** fotos do mundo inteiro, Europa, África, Caribe e dos estados do Brasil, Grécia, Japão e Indonésia, em parte no tema escuro. As fotos do Caribe, África, Brasil e Indonésia são de antes da mudança no cálculo. Todas as etapas do `npm run check` passaram (463 testes, 1 novo). Não testei no exe nem num celular de verdade.
- **Commit:** "Relevo do mapa realista liso e mais rápido".

### Rodada 370 — Versão 0.109.7

- **O que mudou:** número da versão, para o APK e o exe com as melhorias das rodadas 361 a 369.
- **Por quê:** o APK e o exe saem a cada 10 rodadas.
- **Arquivos:** `package.json`, `package-lock.json`, `README.md`, `android/app/build.gradle` (versionCode 145).
- **Verificação:** todas as etapas do `npm run check` passaram (463 testes). O APK abre o site, que continua na 0.109.5 até ser publicado.
- **Commit:** "Versão 0.109.7".

### Rodada 371 — Conferência do resultado com erros e dos mapas em tablet

- **O que mudou:** nada no app. Foi uma rodada de conferência, e nenhum defeito para corrigir apareceu.
- **Resultado com erros:** no quiz da América do Sul, em tela de 360 × 640, os três botões do cartão cabem nos 19 idiomas, com a letra comum e com letra grande mais fonte para dislexia.
- **Tablet (768 × 1024 e 1024 × 768):** Europa (Clicar e Digitar), África, Ásia e América do Sul abrem com todos os países na tela, menos a Rússia, que passa da borda na Europa como combinado. Os estados de Canadá, Chile, Suécia, Grécia, Japão, Indonésia, Tailândia e Dinamarca também aparecem todos. A Oceania só foi medida em pé. O mundo enche a altura da tela e o resto aparece arrastando para o lado.
- **Tentativa desfeita:** numa foto, a nota de disputa cobria parte do nome "Venezuela" no fim do jogo. A correção mexia no nome da resposta revelada, que não estava na tela em nenhum dos 24 finais de jogo medidos na versão antiga. Pelo código, o nome da foto deve ser o do erro, que some sozinho. A mudança foi retirada.
- **Arquivos:** só este diário e `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (463 testes). Nada foi testado num tablet de verdade.
- **Commit:** "Conferência do resultado e dos mapas em tablet".

### Rodada 372 — No modo Digitar, o país abre abaixo dos botões

- **O que mudou:** no celular em pé, os quizzes de estados e de cidades do modo Digitar abrem com o país abaixo dos botões de zoom e do mini-mapa.
- **Por quê:** o cálculo da área livre ignorava os botões, que ficam no alto da tela nesse modo. O norte da Suécia, da Noruega (Svalbard), da Finlândia e da Tailândia abria embaixo deles.
- **Medida:** em oito países (Suécia, Noruega, Finlândia, Grécia, Japão, Canadá, Tailândia e Dinamarca), quatro tinham região sob os botões em 360 × 740 e todos em 360 × 560. Agora nenhum tem.
- **O preço:** o país abre menor quando é a altura que manda. A Suécia ocupa cerca de 25% menos área em 360 × 740 e 35% menos em 360 × 560. Dá para aproximar.
- **Também conferido:** França, Portugal, Chile, Vietnã e cidades da Califórnia abrem fora dos botões; nas Filipinas, só uma ilhota do norte encosta neles. A tela depois de Desistir continua certa.
- **Placar:** o espaço mínimo entre os itens passou de 8 para 6 pixels em telas de até 420 de largura. O indonésio com letra grande passava 1 pixel em 320; agora os 19 idiomas cabem em 320, 360 e 390, com as quatro combinações de letra.
- **O que falta:** no tablet em pé, a pontinha nordeste de Hokkaido (Japão) ainda fica sob os botões.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/game/JogoTela.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (463 testes). Nada foi testado num celular de verdade.
- **Commit:** "País abre abaixo dos botões no modo Digitar".

### Rodada 373 — O mapa do modo Digitar termina onde a caixa começa

- **O que mudou:** no celular, o mapa do modo Digitar não entra mais por baixo da caixa de escrever.
- **Por quê:** a caixa tem de 175 a 179 pixels de altura, e o mapa só reservava 155. Em celulares baixos, a moldura da Madeira (Portugal), dois quadros de ilhas da Nova Zelândia e o sul dos Estados Unidos abriam cortados.
- **Medida:** em 360 × 740 e 360 × 560, com letra grande e fonte para dislexia, o mapa acaba no mesmo ponto em que a caixa começa, e Portugal, Estados Unidos e Nova Zelândia aparecem inteiros.
- **Mar falso:** fotos de Europa, Mundo e América do Sul no modo Digitar, ao abrir e depois de arrastar para os dois lados, não mostram mar além dos polos.
- **Também conferido, sem defeito:** em dez países no modo Clicar (celular e tablet em pé) e nos continentes, América Central e Caribe nos dois modos (celular), nada abre com mais de 25% coberto por botões, pergunta ou mini-mapa. O medidor não enxerga lugares menores que 4 pixels.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (463 testes). Nada foi testado num celular de verdade.
- **Commit:** "Mapa do modo Digitar não entra sob a caixa".

### Rodada 374 — Com o teclado aberto, os botões de zoom não cobrem mais o mapa

- **O que mudou:** no modo Digitar, com o teclado do celular aberto, os botões de zoom saem da tela. Quando o teclado fecha, eles voltam. Com ele aberto, a pinça continua aproximando o mapa.
- **Por quê:** com o teclado sobra pouco mapa, e os botões cobriam lugares inteiros: Flórida, Luisiana e parte de Geórgia, Alabama e Mississippi em 360 × 440, e quase toda a América do Sul, no mapa-múndi, em 360 × 340.
- **Onde vale:** só em tela de toque com até 600 pixels de largura e 520 de altura. No computador os botões continuam.
- **Medida:** em Suécia, Grécia, Portugal, Estados Unidos, Europa, Mundo e Caribe, nos dois tamanhos, nenhum lugar abre com mais de 25% coberto, e os botões voltam ao fechar o teclado.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (463 testes). O teclado foi imitado encolhendo a tela; a pinça não foi testada de novo nesta rodada, e nada foi testado num celular de verdade.
- **Commit:** "Botões de zoom saem com o teclado aberto".

### Rodada 375 — Modo domínio responde na hora; versão 0.109.8

- **O que mudou:** ao tocar em "Domínio Europa" ou "Domínio América", o título aparece na hora, e o mapa e a lista entram em seguida. Ao escolher "Mundo inteiro", o mapa é medido em pedaços pequenos, nos intervalos livres.
- **Por quê:** o mapa era calculado antes de a tela responder, e o toque parecia não ter valido. No mundo, o cálculo inteiro prendia a tela enquanto a pessoa escolhia o modo.
- **Medida (celular simulado, 6 vezes mais lento):** o domínio responde em 31 a 65 ms, contra 600 a 673; o mapa e a lista ainda levam cerca de meio segundo para aparecer. No mundo, a maior pausa caiu de 382 a 513 ms para 199 a 227, em quatro medidas de cada lado.
- **Já estava bom:** no modo Digitar, cada letra leva 9 ms e cada resposta certa no mundo, cerca de 90 ms.
- **O desenho não mudou:** as medidas de Mundo, Ásia, Oceania e Domínio Europa são iguais às de antes.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/GeoMap.tsx`, `src/components/adiantarMapa.test.tsx`, `src/dominio/DominioAmerica.tsx` e os arquivos com o número da versão.
- **Verificação:** todas as etapas do `npm run check` passaram (464 testes, um novo). Nada foi testado num celular de verdade.
- **Publicação:** autorizada pelo usuário em 2026-12-25. O APK e o exe continuam na 0.109.7.
- **Commit:** "Versão 0.109.8: domínio responde na hora".

### Rodada 376 — Memória do projeto em arquivos pequenos

- **O que mudou:** nada para quem joga. O projeto ganhou um índice, um arquivo curto de estado atual e um arquivo por assunto (telas, mapas, dados, testes, publicação, ciclos, pendências). O diário, de 425 mil caracteres, foi dividido de 20 em 20 rodadas, e o progresso antigo foi para `docs/historico/`. As decisões do usuário, que estavam só na memória do Claude, entraram no projeto.
- **Robôs guardados:** os scripts que fotografam e medem saíram da pasta temporária para `ferramentas/`, com uma base comum e um comando curto.
- **Dois defeitos achados:** o `.gitignore` escondia `scripts/release/` do git, e `npm run versao` falhava por citar um arquivo apagado. Os dois foram corrigidos.
- **Por quê:** pedido do usuário em 2026-12-25, para uma conversa nova continuar o trabalho gastando menos.
- **Antes, na mesma rodada:** no Modo estudo, duas tentativas de deixar a abertura mais rápida não deram ganho e foram desfeitas; os 22 mapas foram fotografados em tamanho de celular.
- **Arquivos:** `docs/`, `ferramentas/`, `CLAUDE.md`, `PROGRESS.md`, `.gitignore`, `scripts/release/`.
- **Verificação:** diário e progresso juntados são iguais aos originais, letra por letra. Arquivos, funções e links citados foram conferidos por programa. Os nove robôs de tela rodaram; o que abre o exe não foi rodado de novo. `npm run versao` foi testado numa cópia. Todas as etapas do `npm run check` passaram.
- **Commit:** "Memória do projeto em arquivos pequenos".

### Rodada 377 — Fiji abre inteiro e maior; nomes de ilhas sem corte

- **O que mudou em Fiji:** no quiz de estados, Rotuma ganhou um quadro próprio, como as ilhas distantes de outros países, e o resto do país abre maior.
- **Por quê:** no celular, Rotuma, uma das cinco divisões, abria inteira atrás do botão de voltar. A primeira tentativa, descer o mapa, só a levou para trás da régua, e foi desfeita.
- **O que mudou no Modo estudo:** na Oceania, nome de ilha na borda do mapa aparece inteiro, ou some quando a ilha está fora da tela. Nomes vizinhos não se cobrem mais ("Buru" e "Ceram", na Austrália); o escondido volta ao aproximar.
- **Conferência de todos os países:** um robô novo (`varredura.mjs`) abriu o quiz de estados de todos os países, em 360 × 740, nos modos Clicar e Digitar. No site antigo ele acusa Fiji; agora, a única divisão com mais de 25% coberta é Maputo (Moçambique), com 29% sob o mini-mapa. Fora da tela sobram Bornholm (Dinamarca) e parte de uma divisão do Bahrein.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/rotulos.ts`, os testes dos dois, `src/components/enquadrarPais.test.ts`, `ferramentas/varredura.mjs` e `docs/`.
- **Verificação:** todas as etapas do `npm run check` passaram. Fotos de Fiji em celular, tablet e computador. Nada foi testado num celular de verdade.
- **Commit:** "Fiji abre inteiro e nomes de ilhas sem corte".

### Rodada 378 — Mapas de estados inteiros também no celular pequeno

- **O que mudou:**
  - Países com ilhas em quadros (Nova Zelândia, Palau, Portugal, Espanha, Estados Unidos e outros) agora abrem no espaço livre da tela, desviando da barra e dos botões, como os demais.
  - Em tela baixa, o país pode abrir um pouco menor para nenhuma parte ficar escondida.
  - O mini-mapa some quando cobriria uma região inteira nos dois cantos, e passou a enxergar regiões pequenas.
  - Ao abrir o quiz, a régua some se cobre o meio de uma região. Ela volta ao aproximar.
- **Por quê:** em 320 × 568, duas divisões da Nova Zelândia, uma de Palau e uma da Austrália abriam totalmente ou quase cobertas; nas Bahamas e em Granada, uma ilha ficava sob a régua ou o mini-mapa. No Congo, Ponta Negra ficava sob o mini-mapa também no tablet.
- **Medida:** quiz de estados de todos os países em 320 × 568, 768 × 1024 e 1366 × 768 (Clicar) e em 360 × 740, 320 × 568 e 768 × 1024 (Digitar). Nenhuma divisão abre com mais da metade coberta, fora Coyah (Guiné), com 52% sob os botões em 320 × 568, e uma das ilhas de San Andrés (Colômbia), sob a régua; a outra aparece.
- **O que sobra:** em 320 × 568, cerca de dez países têm uma divisão com 25% a 52% sob um botão ou o mini-mapa.
- **Também conferido:** cidades da Califórnia, Alasca, Açores e Creta; Nova Zelândia, Peru e Fiji depois de arrastar.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/MiniMapa.tsx`, `src/components/mapaGeometria.ts`, `ferramentas/varredura.mjs` e `docs/`.
- **Verificação:** todas as etapas do `npm run check` passaram (466 testes). Nada foi testado num celular de verdade.
- **Commit:** "Mapas de estados inteiros no celular pequeno".

### Rodada 379 — Arrastar não perde mais o país de vista

- **O que mudou:** nos quizzes de estados e de cidades, o meio da tela fica sempre sobre o país ou estado do quiz. Antes, arrastar levava o mapa para longe e a tela ficava só com mar.
- **Régua:** depois de arrastar, o mapa dos Estados Unidos chegava a marcar "2e-13 km"; agora a régua some quando a conta não vale. Ela também some ao abrir se cobre uma cidade.
- **Botão de voltar:** se cobre o meio de uma cidade ou região, o mapa desce uns poucos pixels (Atsikí, no Egeu Setentrional). A primeira tentativa, descer sempre, piorou Madagascar e outros em tela pequena e foi desfeita.
- **Medida:** cidades dos Estados Unidos (Clicar e Digitar), Canadá, Espanha, Portugal, Grécia e Indonésia, e de metade da Índia, em 320 × 568 e 360 × 740, quase todas também em 768 × 1024: nenhuma cidade abre coberta ou fora da tela. O quiz de estados de todos os países repete o resultado da rodada 378.
- **Mar falso:** Mundo e Europa, ao abrir e arrastando, continuam sem mar além dos polos.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts`, `src/components/mapaGeometria.test.ts`, `ferramentas/varredura.mjs` e `docs/`.
- **Verificação:** todas as etapas do `npm run check` passaram (467 testes, um novo). Nada foi testado num celular de verdade.
- **Commit:** "Arrastar não perde mais o país de vista".

### Rodada 380 — Versão 0.109.9, APK e exe

- **O que mudou:** a versão 0.109.9 junta as rodadas 377 a 379: Fiji inteiro, mapas de estados no celular pequeno, arraste que não perde o país e nomes de ilhas sem corte.
- **Tentativa desfeita:** calcular o mapa do Modo domínio aos poucos. A maior travada caía de cerca de 450 para 265 ms, mas o mapa levava de 0,1 a 0,4 s a mais para aparecer e o toque respondia mais tarde. Nas folgas do celular, em vez de fatias, demorava mais que o dobro.
- **Arquivos:** os que guardam o número da versão e `docs/`.
- **Verificação:** todas as etapas do `npm run check` passaram (467 testes). O APK tem a versão 0.109.9 (código 147) e a assinatura certa; o exe abriu e entrou num quiz. O APK não foi instalado num celular.
- **Publicação:** o site continua na 0.109.8. O APK é uma janela para o site: as melhorias só chegam ao celular quando o site for publicado.
- **Commit:** "Versão 0.109.9, APK e exe".
