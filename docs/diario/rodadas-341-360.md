# Diário: rodadas 341 a 360

### Rodada 341 — O nome da resposta revelada aparece na tela

- **Mapa-múndi:** depois de três erros o jogo mostra o país certo com o nome e, nos pequenos, uma seta. No celular o nome e a seta eram desenhados numa cópia do mundo que ficava fora da tela. Agora vão para a cópia que está no meio da tela.
- **Medida:** antes, 10 de 10 nomes revelados no mapa-múndi ficavam fora da tela. Depois, nenhum, e também nenhum em mais 20 respostas da África e da Oceania.
- **O mapa anda só o necessário:** quando a resposta estava na beirada (Cabo Verde), o mapa a levava para o meio e metade da África saía da tela. Agora anda só o que falta. Também conta que a pergunta cobre a parte de baixo do mapa.
- **Nome do erro:** quando caía em cima do nome certo, os dois ficavam ilegíveis. Agora fica logo abaixo.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/rotulos.ts`, `src/components/rotulos.test.ts`.
- **Verificação:** respostas reveladas de propósito em quatro mapas, com medida e fotos. Todas as etapas do `npm run check` passaram (452 testes). A mesma correção vale para os nomes das ilhas e "Minha posição" no Modo estudo, que não foram fotografados. Nada foi testado num celular de verdade.
- **Commit:** "Nome da resposta revelada sempre na tela; mapa anda só o necessário".

### Rodada 342 — O nome da resposta não fica mais atrás da barra de cima

- **O que mudou:** quando a resposta revelada estava no alto do mapa (Ilhas Três Reis, na Nova Zelândia), o nome ficava escondido atrás da barra com "Erros" e "Tempo". Agora o jogo desconta a barra de cima e a pergunta de baixo: o mapa desce o que falta, e o nome e a seta aparecem inteiros.
- **O que foi testado:** respostas reveladas de propósito nos estados de sete países (Estados Unidos, Chile, França, Indonésia, Japão, Noruega e Nova Zelândia), nas capitais dos Estados Unidos e nas cidades do Alabama. Nenhum outro nome ficou fora da tela.
- **Modo estudo:** os nomes das ilhas e "Minha posição", que faltava conferir da rodada 341, aparecem no lugar certo.
- **Arquivos:** `src/components/rotulos.ts`, `src/components/GeoMap.tsx`, `src/components/rotulos.test.ts`.
- **Verificação:** nas Ilhas Três Reis, o nome passou a ficar a 55 pixels do topo, abaixo da barra, que termina em 42. Todas as etapas do `npm run check` passaram (453 testes). Nada foi testado num celular de verdade.
- **Commit:** "Nome da resposta não fica atrás da barra de cima".

### Rodada 343 — Modo Digitar mostra onde fica o país que você acertou

- **O que mudou:** no modo Digitar, ao acertar um nome, o mapa mostra esse nome em cima do lugar e, nos pequenos, uma seta branca. Antes, ao escrever "Tuvalu" ou "Bahrein", só mudavam o contador e um pontinho. Se o lugar estiver fora da tela, o mapa anda até ele.
- **Onde não vale:** na dificuldade "Sem pistas", que não mostra nomes, e nas cidades, que já mostravam o próprio nome.
- **O que foi conferido e já estava bom:** Rota entre países, Vizinhos, membros da União Europeia e da OPEP e países com fronteira com a Rússia.
- **Arquivos:** `src/game/TypeGame.tsx`, `src/components/GeoMap.tsx`, `src/components/GeoMap.css`.
- **Verificação:** fotos com a tela na altura do teclado aberto, no Mundo inteiro, na Ásia Ocidental e na Noruega. Todas as etapas do `npm run check` passaram (453 testes). Nada foi testado num celular de verdade.
- **Commit:** "Modo digitar mostra onde fica o país acertado".

### Rodada 344 — Tocar num país não conta mais como o vizinho pequeno

- **O que mudou:** ao tocar dentro de um país, perto de um vizinho pequeno, o jogo podia entender o vizinho: Senegal virava Gâmbia, e Gabão virava Guiné Equatorial. Agora o país debaixo do dedo também vale. Se nenhum dos dois for o pedido, o erro só vai para o pequeno quando o toque foi bem perto dele.
- **Por quê:** a ajuda para acertar países minúsculos roubava toques certos dos países maiores.
- **Medição:** 14.600 toques dentro dos países maiores, em seis mapas (Mundo inteiro, Oceania, América Central, Europa, África e Ásia). Antes, 1.064 iam para o vizinho; agora, nenhum. Os países pequenos continuam tão fáceis de acertar quanto antes.
- **O que continua igual:** no Mundo inteiro sem aproximar, um toque a 5 pixels do meio de um país pequeno quase sempre cai em outro; ali é preciso dar zoom.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/GeoMap.tsx`, `src/components/mapaGeometria.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (454 testes, um novo). Os toques foram simulados numa tela de 360 pixels; nada foi testado num celular de verdade.
- **Commit:** "País debaixo do dedo vale mesmo perto de um vizinho pequeno".

### Rodada 345 — Ficou mais fácil acertar ilhas pequenas com o dedo

- **O que mudou:** o toque ao lado de um país pequeno agora vale até 16 pixels de distância na tela, como já era nas cidades. O ajuste "Marcador de país pequeno" continua mudando esse alcance.
- **Por quê:** o alcance era medido em unidades do desenho e encolhia no celular: 4 pixels no Mundo inteiro e 7 na Ásia. Tocar ao lado de uma ilha, no mar, muitas vezes não fazia nada.
- **Medição (toque a 9 pixels do meio, tela de 360):** o acerto foi de 55% para 83% na Oceania, de 9% para 59% na América Central, de 17% para 46% na Ásia, de 13% para 25% no Japão, de 73% para 77% na África e de 4% para 12% no Mundo inteiro.
- **O outro lado:** toques que antes eram ignorados agora sempre contam. No Mundo inteiro sem zoom, onde os países ficam colados, parte deles vira erro (de 79% para 88% a 9 pixels).
- **O que foi conferido e já estava bom:** nos estados de oito países, nenhum de 31.546 toques foi para o vizinho. O jogo respondeu ao toque em até 127 ms com o processador 6 vezes mais lento (Mundo inteiro e Europa).
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (454 testes). Os toques foram simulados; nada foi testado num celular de verdade.
- **Commit:** "Alcance do toque em país pequeno medido em pixels da tela".

### Rodada 346 — Aproximar com toque duplo não marca mais erro

- **O que mudou:** no quiz de clicar, o toque duplo que aproxima o mapa gastava uma tentativa, porque o primeiro toque já valia como resposta. Agora, quando o segundo toque chega, o erro do primeiro é desfeito, e o segundo não conta. Vale também nos quizzes de membros e de fronteiras.
- **Por que assim:** esperar para saber se vem outro toque atrasaria todas as respostas. O toque simples continua respondendo na hora.
- **O que continua igual:** se o primeiro toque do toque duplo for no país certo, ele conta como acerto.
- **O que foi conferido e já estava bom:** arrastar, ir e voltar, fazer pinça e segurar o dedo não marcam resposta (seis pontos do mapa em cada gesto, na África e na Oceania).
- **Arquivos:** `src/components/GeoMap.tsx`, `src/game/ClickGame.tsx`, `src/extras/Extras.tsx`, `src/telas.test.tsx`.
- **Verificação:** com toque simulado, 12 toques duplos na África e na Oceania deram 0 erros (antes, 7 dos 12 mudavam o placar), e o zoom continua funcionando. Todas as etapas do `npm run check` passaram (455 testes, um novo). Nada foi testado num celular de verdade.
- **Commit:** "Toque duplo para aproximar não marca erro".

### Rodada 347 — Tocar em cidades amontoadas aproxima o mapa em vez de sortear a resposta

- **O que mudou:** nos quizzes de cidades, quando duas cidades estão a menos de 8 pixels uma da outra, o toque aproxima o mapa ali, e o toque seguinte responde. O amontoado vai para o meio da tela, com os pontos separados.
- **Por quê:** no Havaí, a maioria das 20 cidades fica empilhada em volta de Honolulu. Tocar a 5 pixels do ponto certo contava como outra cidade em 75% das vezes. Enquadrar melhor não resolvia, porque Hilo fica longe e também precisa aparecer.
- **Também corrigido:** um ponto já respondido podia esconder a cidade certa, e o toque era ignorado. As bolinhas cresciam sem limite com o zoom e voltavam a se cobrir; agora param em 16 pixels.
- **Quando não aproxima:** se a cidade tocada está sozinha, se as coladas já foram respondidas ou se a resposta está sendo revelada.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts`, `src/components/GeoMap.css`, `src/components/mapaGeometria.test.ts`.
- **Verificação:** um robô com dedo simulado, tocando 3 pixels ao lado do ponto, jogou as 20 maiores cidades do Havaí, do Alabama, do Kansas e do Colorado: 80 de 80 certas, nenhum erro, no máximo dois toques por cidade. Todas as etapas do `npm run check` passaram (456 testes, um novo). Nada foi testado num celular de verdade.
- **Commit:** "Toque em cidades amontoadas aproxima em vez de responder".

### Rodada 348 — O toque vale onde o dedo encostou, e o amontoado de países aproxima

- **O defeito:** no celular, o navegador empurra o toque alguns pixels para o alvo que acha mais provável. É uma ajuda para links de páginas, mas no mapa ela trocava o país: tocar dentro do Peru contava como Equador, e dentro do Cazaquistão, como Uzbequistão. A correção da rodada 344 não pegava isso, porque foi testada com cliques, e não com toques de dedo.
- **O que mudou:** o jogo usa a posição exata em que o dedo encostou. E, se o dedo cobre três ou mais países e o tocado é miúdo na tela (Caribe, Bálcãs e Golfo no Mundo inteiro), o toque aproxima o mapa ali, sem contar como resposta.
- **Medição (dedo simulado, 3 pixels ao lado do meio de cada país):** Mundo inteiro, de 34 para 57 certas em 70; América Central, de 19 para 21 em 21; Europa, de 43 para 45 em 45 só com a posição do dedo, e 43 em 45 na repetição com as duas mudanças (Croácia e Itália erraram).
- **O que ainda erra:** quando o dedo cai de fato em cima de outro país miúdo, como Lesoto no lugar de Essuatíni.
- **Conferido depois:** Havaí e Kansas, 40 de 40 cidades certas; toque duplo, arraste, pinça e segurar o dedo não marcam resposta; o jogo responde ao toque em até 101 ms com o processador 6 vezes mais lento.
- **Arquivo:** `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (456 testes). Não há teste automático novo: o empurrão só acontece num navegador de verdade. Nada foi testado num celular de verdade.
- **Commit:** "Toque vale onde o dedo encostou; amontoado de países aproxima".

### Rodada 349 — O que está debaixo da ponta do dedo vale

- **O que mudou:** se o lugar pedido está a até 4 pixels do ponto em que o dedo encostou, ele conta como tocado. Antes, na divisa, o toque caía no vizinho e virava erro; e, se o vizinho já estava respondido, o toque não fazia nada, por mais que a pessoa repetisse.
- **No mar:** tocar encostado na costa vale para essa costa. Antes, podia valer uma ilhota mais distante de outro lugar (Kanagawa, no Japão).
- **Medição (dedo simulado, 3 pixels ao lado do meio de cada lugar):** Estados Unidos 50 de 50, Japão 47 de 47, Brasil 27 de 27, Suíça 25 de 26, Europa 45 de 45 e América Central 21 de 21. Mundo inteiro: 66 de 70 (57 na rodada 348 e 34 antes dela).
- **Não ficou fácil demais:** tocando 14 pixels ao lado, o robô errou 14 de 20 no Mundo inteiro.
- **O que ainda falha:** alguns lugares minúsculos, como Cidade do Vaticano, Singapura e Appenzell Exterior.
- **Arquivo:** `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (456 testes). Não há teste automático novo: a regra depende da tela de um navegador de verdade. O jogo respondeu ao toque em até 107 ms com o processador 6 vezes mais lento. Nada foi testado num celular de verdade.
- **Commit:** "O que está debaixo da ponta do dedo vale".

### Rodada 350 — Versão 0.109.4, para o APK e o exe novos

- **O que mudou:** só o número da versão (0.109.4) e o número interno do APK (142). O código do jogo é o da rodada 349.
- **Por quê:** a cada 10 rodadas saem um APK e um exe novos. O exe leva as melhorias das rodadas 341 a 349, principalmente as do toque no mapa. O APK é uma janela para o site, então só mostra essas melhorias depois da publicação.
- **Arquivos:** `package.json`, `package-lock.json`, `README.md` e `android/app/build.gradle`.
- **Verificação:** todas as etapas do `npm run check` passaram (456 testes).
- **Commit:** "Versão 0.109.4".

### Rodada 351 — Todo país miúdo debaixo do dedo conta

- **O defeito:** com duas ilhotas debaixo do dedo, só a mais próxima contava. Tocar em Singapura valia como a ilha da Indonésia ao lado. Se a vizinha já estava respondida, o toque não fazia nada, por mais que a pessoa repetisse (Singapura, Granada e Haiti).
- **O que mudou:** o país pedido vale se qualquer ilhota dele está debaixo do dedo (cerca de 5 pixels). O jogo também olha mais pontos em volta do dedo, para não pular países estreitos.
- **Medição (dedo simulado, 3 pixels ao lado do meio de cada país):** Mundo inteiro, 109 de 110; Ásia, 47 de 48, e 48 de 48 tocando a 4 pixels; Japão, 47 de 47; América Central, 21 de 21. Antes da mudança, a África já tinha 54 de 54, a Oceania 14 de 14, a Itália 20 de 20 e a França 13 de 13.
- **Não ficou fácil demais:** tocando 14 pixels ao lado, o robô errou 21 de 30 no Mundo inteiro.
- **Limite:** o robô do Mundo inteiro jogou os 110 primeiros países sorteados, e não os 198.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts` e o teste dele.
- **Verificação:** todas as etapas do `npm run check` passaram (457 testes, um novo). O jogo respondeu ao toque em até 132 ms com o processador 6 vezes mais lento. Nada foi testado num celular de verdade.
- **Commit:** "Todo país miúdo debaixo do dedo conta".

### Rodada 352 — Toque nos quizzes de membros, e versão 0.109.5

- **O defeito:** nos quizzes de membros (União Europeia, Mercosul e OPEP), só o país mais próximo do dedo contava. Tocar na Itália, perto de Roma, dava erro como Cidade do Vaticano.
- **O que mudou:** se há um membro ainda não achado debaixo do dedo, ele vale, como já era no quiz de clicar.
- **Medição (dedo simulado, 3 pixels ao lado do meio):** União Europeia, 27 de 27 membros aceitos; Mercosul, 4 de 4; OPEP, 5 de 8 na primeira tentativa. Na OPEP, o toque no Gabão contou como Guiné Equatorial, o do Congo valeu com o nome "Congo", que o robô não reconheceu, e a Guiné Equatorial já estava achada.
- **Erros continuam erros:** de 8 países europeus que não são membros, 7 deram erro. A Suíça, tocada na divisa, contou como Alemanha.
- **Versão:** 0.109.5 (número interno do APK: 143), publicada a pedido do usuário. Os ciclos param aqui, também a pedido.
- **Arquivos:** `src/extras/Extras.tsx` e os quatro que guardam o número da versão.
- **Verificação:** todas as etapas do `npm run check` passaram (457 testes). Não há teste automático novo. Nada foi testado num celular de verdade.
- **Commit:** "Versão 0.109.5: toque nos quizzes de membros".

### Rodada 353 — Mundo inteiro sem o mar que não existe

- **Pedido do usuário (2026-12-24):** tirar a faixa de mar que não existe do Mundo inteiro, e não deixar afastar além disso.
- **O defeito:** no celular (360 × 740), o mundo ocupava 175 dos 656 pixels de altura do mapa. O resto era mar acima do polo Norte e abaixo da Antártida. Com o mapa aproximado, arrastar também passava dos polos.
- **O que mudou:** o mapa abre do polo Norte, encostado na barra, até a Antártida, na base da tela (no modo digitar, até o painel). Esse zoom é o mínimo, e arrastar não passa dos polos.
- **Efeito:** no celular, os países ficam 3,9 vezes maiores, e o mundo não cabe mais na largura: arrasta-se para os lados, e ele dá a volta. O mapa continua abrindo no Pacífico.
- **Medição:** 0 pixel além dos polos no celular, no tablet e no computador, em clicar e digitar, ao abrir, afastando e arrastando com e sem zoom. Também com o teclado aberto e o celular virado. O jogo respondeu ao toque em até 100 ms com o processador 6 vezes mais lento.
- **O que falta:** os continentes ainda mostram um pouco desse mar (Oceania, cerca de 117 pixels embaixo; América do Sul, 80), e fica para a rodada seguinte.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts` e o teste dele.
- **Verificação:** todas as etapas do `npm run check` passaram (461 testes, quatro novos). Nada foi testado num celular de verdade.
- **Commit:** "Mundo inteiro sem mar além dos polos".

### Rodada 354 — Continentes sem o mar que não existe

- **O defeito:** no celular (360 × 740), a Europa e a Ásia abriam com 121 pixels de mar acima do polo Norte, a Oceania com 117 abaixo da Antártida, a América do Sul com 80, e o quiz da OPEP com 146 somando os dois lados. No computador, de 31 a 73 pixels em vários mapas.
- **O que mudou:** o mapa anda até o polo encostar na borda e, quando falta altura, aproxima até onde nenhum país do quiz é cortado. Arrastar e aproximar também não passam dos polos.
- **Onde não dava para cobrir tudo:** Ásia e OPEP, no celular, já usam a largura toda. O mapa termina na Antártida, e o resto é o fundo da tela, e não mar.
- **Medição:** 0 pixel de mar além dos polos ao abrir em 12 mapas no celular e, em 7 deles, também no computador. Arrastando, com e sem zoom, também 0, menos na Oceania (celular) e no Mercosul (computador), em que o tempo da medição acabou antes. A América Central e a Oceania no computador não foram medidas de novo depois da mudança.
- **Toque (dedo simulado, 3 pixels ao lado do meio):** Europa 45 de 45, Ásia 48 de 48, América Central 21 de 21.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/GeoMap.css`, `src/components/mapaGeometria.ts` e o teste dele.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes, um novo). Nada foi testado num celular de verdade.
- **Commit:** "Continentes sem mar além dos polos".

### Rodada 355 — Oceania cheia no celular comprido, e a medição que faltava

- **O que mudou:** para cobrir a tela, o mapa do continente agora pode aproximar até os países encostarem nas bordas laterais (antes parava com 1% de folga de cada lado).
- **Por quê:** em celular comprido (412 × 915), a Oceania ainda deixava 15 pixels sem mapa embaixo. Agora são 0. Na Ásia, a sobra de fundo caiu de 193 para 179 pixels nessa tela e de 104 para 92 em 360 × 740; mais que isso cortaria países.
- **Medição que faltava na rodada 354:** Oceania e América Central (celular e computador), Mercosul e fronteira com a Rússia (computador): 0 pixel de mar além dos polos, ao abrir e arrastando, com e sem zoom.
- **Países escondidos:** em 8 mapas e 4 tamanhos de tela, nenhum país do quiz abre com o meio atrás da barra, da resposta ou dos botões. A exceção é a Rússia nos mapas da Europa: o meio dela fica na Ásia, fora da tela, mas a parte europeia aparece.
- **Fluidez:** arrastar o Mundo inteiro com o processador 6 vezes mais lento continua em um quadro a cada 17 ms, como na versão 0.109.5 (pior caso: 17 ms antes, 34 ms agora, uma vez).
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Oceania cobre a tela inteira no celular comprido".

### Rodada 356 — Botões e régua no lugar certo nos quizzes de membros e fronteiras

- **O que mudou:** no celular em pé, os botões de zoom dos quizzes "Membros de…" e "Países com fronteira com…" saíram de cima do mapa, no alto, e foram para baixo. A régua de distância fica na borda do mapa, e não mais solta no vazio embaixo dele.
- **Por quê:** no alto, os botões cobriam o norte da Rússia no quiz dos vizinhos dela, e Svalbard no da União Europeia. Na OPEP e na Rússia, a régua ficava até 250 pixels abaixo do mapa.
- **Medição:** nos 8 quizzes, em 4 tamanhos de celular, os botões não cobrem nenhum país do quiz ao abrir, com uma exceção: um pedaço da Grécia no quiz da Alemanha, em telas baixas (320 × 568 e 360 × 640). A régua fica a 8 pixels da borda do mapa, desce com ele ao aproximar e volta ao afastar.
- **Arquivos:** `src/components/GeoMap.tsx` e `src/perguntas/Perguntas.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Botões de zoom e régua sem cobrir países nos quizzes de membros".

### Rodada 357 — Mapas de estados maiores no celular

- **O que mudou:** nos quizzes de estados e regiões, o país abre o maior possível, até 94% da largura ou da altura livre. Antes havia uma folga fixa em volta: a Itália usava 81% da largura do celular, a Suécia 71% e o Chile 50%.
- **Ganho:** pela conta, com a tela de 360 × 740, os mapas crescem 11% no caso do meio e até 25% (Moçambique), em 183 de 184 países. Ficam de fora os países com ilhas em quadros e os quizzes de cidades.
- **Sem esconder nada:** se uma região cairia atrás dos botões de zoom, o mapa sobe; se não há espaço, abre um pouco menor (Filipinas). No modo digitar, com os botões no alto, o mapa desce quando sobra espaço (Itália e Japão).
- **Minimapa:** países finos como o Chile ganharam o anel laranja, que faltava. Ao escolher o canto, esconder uma região inteira agora pesa mais que cobrir a beirada de outra. Ele também espera o zoom inicial ser desenhado antes de medir.
- **Medição:** nenhuma região com o meio escondido em 37 países no celular (360 × 740), 10 deles também em outros dois tamanhos de tela. Parte deles foi medida antes dos últimos ajustes (minimapa e modo digitar).
- **Toque (dedo simulado, 3 pixels ao lado do meio):** Japão 47 de 47. Itália 19 de 20: na Ligúria, uma faixa curva, o meio calculado pelo robô cai no mar; nenhum toque contou como erro.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/MiniMapa.tsx` e `src/components/mapaGeometria.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Mapas de estados abrem maiores no celular".

### Rodada 358 — Quizzes de cidades abrem mais perto das cidades

- **O que mudou:** o mapa do quiz de cidades abre no estado inteiro, no maior tamanho que cabe, ou mais perto quando as cidades ocupam só um pedaço dele. As cidades ficam com até 62% da tela, e o resto mostra o contorno do estado.
- **Por quê:** no celular, as 20 cidades de São Paulo ocupavam 34% da largura e quase se cobriam. A regra antiga só aproximava em casos extremos e fazia a conta sem olhar o tamanho da tela.
- **Medição (360 × 740, 20 cidades, 16 estados):** São Paulo passou de 34% para 62% da largura, e os pares de pontos encostados caíram de 30 para 17; em Buenos Aires, de 48 para 41; na Flórida, de 12 para 10. Nenhum piorou; Texas ficou igual. Nenhuma cidade abre atrás da barra, da resposta, dos botões ou do minimapa.
- **Toque (dedo simulado, 3 pixels ao lado, processador 6 vezes mais lento):** São Paulo, Rio de Janeiro, Buenos Aires e Flórida, 20 de 20 cada, sem erro.
- **Também conferido, sem precisar mudar:** 9 países com ilhas em quadros (Espanha, Equador, Nova Zelândia, Taiwan, Maurício, Seicheles, Micronésia, Antígua e Barbuda e Palau): nenhuma região escondida.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Quizzes de cidades abrem mais perto das cidades".

### Rodada 359 — Fim de jogo com o continente inteiro à vista

- **O defeito (criado na rodada 354):** no celular em pé, ao terminar um quiz de continente, o cartão do resultado cobria metade da América do Sul e quase toda a Austrália.
- **O que mudou:** o mapa agora se ajusta ao espaço acima do cartão. Conferido em foto na América do Sul, na Oceania e na Europa. O Mundo inteiro usa o mesmo código, mas o fim dele não foi fotografado (198 países passam do tempo do teste).
- **No computador:** com o resultado ao lado, faltava a continuação do mundo à direita do mapa. Agora ela é desenhada.
- **Fluidez (processador 6 vezes mais lento):** Noruega, Canadá e Vietnã iguais à versão 0.109.5, um quadro a cada 17 ms. O Mundo inteiro também anda a 17 ms. A Ásia teve até 2 engasgos por passada, de 67 a 84 ms; falta comparar com a versão antiga.
- **Achado, ainda sem correção:** o mapa-múndi usado é arredondado perto dos polos. Em tela larga, nos cantos, sobra mar que não existe (Ásia e Antártida cortadas em curva). As medições das rodadas 353 a 355 só olhavam acima e abaixo dos polos. Corrigir pede outra projeção, que muda o formato de todos os países: decisão do usuário.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Fim de jogo com o continente inteiro à vista".

### Rodada 360 — Versão 0.109.6

- **O que mudou:** só o número da versão, para o APK e o exe com as rodadas 353 a 359.
- **Engasgos da Ásia, comparados com a 0.109.5 (processador 6 vezes mais lento):** o de 50 ms por arraste já existia. O primeiro arraste ficou um pouco pior: um atraso único de até 84 ms no começo do gesto, contra até 50 ms antes. No resto, um quadro a cada 17 ms nas duas versões.
- **Por que ficou assim:** não há trabalho longo do código nesses momentos. A explicação mais provável é o preparo da imagem do mapa, que agora abre maior. Diminuir pediria um mapa menor ou borrado.
- **Arquivos:** `package.json`, `package-lock.json`, `README.md`, `android/app/build.gradle`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Versão 0.109.6".

