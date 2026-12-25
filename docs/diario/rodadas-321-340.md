# Diário: rodadas 321 a 340

### Rodada 321 — Botão "Próxima" inteiro com texto grande em celular baixo

- **O que mudou:** com o texto grande numa tela de 360×640, o mapinha das perguntas ficou um pouco mais baixo. O botão "Próxima" cabe inteiro na tela.
- **Por quê:** em 6 dos 10 quizzes medidos (mares, desertos, lagos, penínsulas, golfos e ilhas do Caribe) a página passava da tela em até 15 px e o botão saía cortado.
- **Arquivos:** `src/perguntas/Perguntas.css`.
- **Verificação:** os mesmos quizzes medidos de novo depois da mudança, com fotos. Com texto normal ou tela mais alta, nada muda. Todas as etapas do `npm run check` passaram (444 testes).
- **Commit:** "Botão Próxima inteiro com texto grande em celular baixo".

### Rodada 322 — Capitais de estados e cidades também abrem rápido

- **O que mudou:** o quiz das capitais aproveita o mapa já calculado para o quiz de estados. O de cidades é calculado enquanto a pessoa escolhe entre Clicar e Digitar.
- **Por quê:** eram os quizzes de mapa que as rodadas 319 e 320 deixaram de fora, e levavam até 0,8 s para abrir.
- **Medida (processador 6 vezes mais lento, 2 aberturas):** capitais do Canadá de 759–806 ms para 142–152 ms; capitais do Brasil de 387–452 ms para 86–112 ms; cidades de Ontário de 744–800 ms para 112–130 ms; cidades do Texas de 262–437 ms para 89–100 ms.
- **O que ficou de fora:** os quizzes de mapa de Mais quizzes abrem como antes.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/dominio/DominioAmerica.tsx`, `src/components/adiantarMapa.test.tsx`.
- **Verificação:** fotos iguais antes e depois no Canadá, no Texas e em Ontário. O teste confere que nomes diferentes aproveitam o mapa e que formas diferentes não. Todas as etapas do `npm run check` passaram (444 testes). Não testei num celular de verdade.
- **Commit:** "Capitais e cidades: mapa pronto antes de abrir o quiz".

### Rodada 323 — Mini-mapa mostra onde fica o país pequeno

- **O que mudou:** no mini-mapa do canto, país pequeno ganha um anel laranja em volta.
- **Por quê:** o mini-mapa serve para mostrar onde o país fica, e em Portugal o destaque tinha 2 px: não se via nada. Países grandes, como o Brasil e o Canadá, continuam só pintados.
- **O que descartei:** medi todos os toques de menu num celular simulado 6 vezes mais lento. Sobram travadas de 0,4 a 0,5 s em "Domínio Europa", nas fichas do Modo estudo e em "Países com fronteira com a China". Baratear a conta das caixas do fundo pouparia cerca de 30 ms, então não mexi.
- **Arquivos:** `src/components/MiniMapa.tsx`, `src/components/MiniMapa.css`, `src/components/MiniMapa.test.ts`.
- **Verificação:** fotos do Brasil, Portugal, Japão, Fiji, França e Nova Zelândia. O teste novo confere todos os países. Todas as etapas do `npm run check` passaram (445 testes).
- **Commit:** "Mini-mapa: anel em volta de país pequeno".

### Rodada 324 — "Domínio Europa" abre com o mapa maior

- **O que mudou:** na tela "Domínio Europa", o mapa ficou mais alto e os países aparecem cerca de 1,4 vez maiores.
- **Por quê:** o quadro tinha a forma do desenho inteiro, mais larga que a Europa. O mapa abria baixinho, com mar sobrando à esquerda de Portugal, e os países ficavam pequenos para o dedo.
- **O que não mudou:** os outros continentes continuam abrindo de polo a polo.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/quadroDoMapa.test.tsx`.
- **Verificação:** fotos da Europa no celular e no computador, e da América e da Ásia, que ficaram como antes. Todas as etapas do `npm run check` passaram (446 testes).
- **Commit:** "Domínio Europa: mapa maior, sem mar sobrando".

### Rodada 325 — Nome comprido cabe no mapa

- **O que mudou:** o nome mostrado em cima do mapa diminui quando é mais largo que ele.
- **Por quê:** no Modo estudo, "Reino Unido · United Kingdom of Great Britain and Northern Ireland" passava 98 px da borda e saía cortado. "Timor-Leste · República Democrática de Timor-Leste" também não cabia.
- **O que descartei:** fotografei os quizzes de fronteira e de membros. O enquadramento está certo: quem limita é a largura, e aproximar mais entregaria a resposta.
- **Arquivos:** `src/components/rotulos.ts`, `src/components/rotulos.test.ts`.
- **Verificação:** medi o nome de cada país em três regiões do Modo estudo (norte da Europa, leste da África e sudeste da Ásia). Todas as etapas do `npm run check` passaram (447 testes).
- **Commit:** "Nome comprido cabe no mapa".

### Rodada 326 — "Jogar de novo" à vista no fim do quiz

- **O que mudou:** no fim do modo Clicar, os botões ("Treinar só os erros", "Jogar de novo", "Compartilhar") vêm antes da lista de erros, e os erros ficam lado a lado.
- **Por quê:** com muitos erros, a lista tinha um nome por linha e empurrava os botões para fora da tela. O modo Digitar e as perguntas já punham os botões primeiro.
- **Arquivos:** `src/game/ClickGame.tsx`, `src/game/ClickGame.css`.
- **Verificação:** joguei o quiz de Portugal até o fim num celular simulado, com 41 erros, e comparei fotos de antes e depois. Todas as etapas do `npm run check` passaram (447 testes).
- **Commit:** "Fim do quiz: botões antes da lista de erros".

### Rodada 327 — Mapa maior nos quizzes de rios e parecidos em telas altas

- **O que mudou:** em "Mais quizzes", o mapa das perguntas ("Que rio é esse?", "Qual é o país marcado?") cresce em tablet e monitor grande.
- **Por quê:** ele parava em 420 px de largura. Num tablet em pé, ocupava metade da largura e sobrava meia tela vazia.
- **O que não mudou:** no celular e no notebook, o mapa tem o mesmo tamanho de antes.
- **O que também conferi:** finais de partida com letra grande, telas em tablet e textos cortados em 19 idiomas (8 telas, 360 × 640, letra grande). Não achei defeito.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** medi o mapa em 360 × 740, 1366 × 768 e 800 × 1200. Todas as etapas do `npm run check` passaram (447 testes).
- **Commit:** "Mapa das perguntas maior em telas altas".

### Rodada 328 — Aproximar o mapa-múndi trava menos

- **O que mudou:** quem aproxima muito o mapa logo depois de abrir o quiz continua vendo o contorno simples por um instante. O contorno detalhado entra quando fica pronto, em vez de parar o mapa para calcular tudo.
- **Por quê:** no mapa-múndi, isso parava a tela por cerca de meio segundo.
- **Como:** os contornos detalhados são calculados nas folgas do navegador. Antes, cada folga calculava um país só; agora aproveita a folga inteira.
- **Medidas (celular simulado, 6 vezes mais lento):** pior parada no mapa-múndi de 396 a 526 ms para 172 a 278 ms. No Canadá, uma medição de cada: de 166 para 77 ms. Arrastar já estava liso, com 60 quadros por segundo em média.
- **O que ficou de fora:** a troca de contorno do mapa-múndi ainda para a tela por até 0,3 s. Não há teste automático desta parte, porque o ambiente de testes não simula o gesto.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** medição com gestos de toque no mundo, na Europa e no Canadá; foto do golfo Pérsico aproximado com o contorno detalhado. Todas as etapas do `npm run check` passaram (447 testes).
- **Commit:** "Aproximar o mapa-múndi trava menos".

### Rodada 329 — Menos espaço vazio acima do mapa em "Domínio Europa"

- **O que mudou:** o vão entre os dois parágrafos no alto da tela caiu pela metade (de 34 para 17 px), e o mapa e a lista de países subiram junto.
- **Por quê:** as margens dos dois parágrafos se somavam. No celular, isso empurrava o mapa para baixo.
- **Arquivos:** `src/index.css`.
- **Verificação:** medi e fotografei a tela num celular simulado de 360 × 740, antes e depois. Todas as etapas do `npm run check` passaram (447 testes).
- **Commit:** "Domínio Europa: menos espaço vazio acima do mapa".

### Rodada 330 — Modo estudo: mapa mais alto na tela (versão 0.109.2)

- **O que mudou:** nas telas de região do Modo estudo, os botões "Identidades" e "Desafio rápido" ficam lado a lado. O mapa começa 56 px mais acima. Quando o texto não cabe, o segundo botão desce de linha, como antes.
- **Por quê:** os dois botões ocupavam a largura inteira, um em cima do outro, e empurravam o mapa.
- **Arquivos:** `src/estudo/Estudo.tsx`, `src/index.css`; versão em `package.json`, `package-lock.json`, `README.md` e `android/app/build.gradle` (código 140).
- **Verificação:** celular simulado, nos 19 idiomas com texto grande, sem texto cortado. Todas as etapas do `npm run check` passaram (447 testes). Não testei num celular de verdade. APK e exe gerados depois do commit.
- **Commit:** "Versão 0.109.2: Modo estudo com o mapa mais alto na tela".

### Rodada 331 — Zoom sem trancos com o dedo na tela e "Próxima" sempre visível

- **O que mudou:**
  1. Ao aproximar o mapa com dois dedos, o contorno detalhado só entra depois que os dedos saem da tela.
  2. Em celular baixo, o mapa das perguntas ficou um pouco menor e as respostas de duas linhas, menos espaçadas. O botão "Próxima" cabe na tela.
- **Por quê:**
  1. A troca de contorno acontecia no meio do gesto e dava um tranco.
  2. Em 360 × 640, "Próxima" passava de 4 a 25 px da borda quando uma resposta ocupava duas linhas (cordilheiras, mares e ilhas da Indonésia).
- **Medidas (mapa-múndi, celular simulado 6 vezes mais lento):** pior parada com o dedo na tela de 183–232 ms para 49–51 ms. Ao soltar, há uma parada de 153 a 220 ms.
- **O que foi conferido e não precisou mudar:** enquadramento dos quizzes de estados dos 193 países e contraste dos textos em 9 telas, nos temas claro e escuro.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** um robô jogou os quizzes de "Mais quizzes" em português num celular de 360 × 640; depois da correção, repetiu 17 deles em alemão. Todas as etapas do `npm run check` passaram (447 testes). O gesto não tem teste automático, e nada foi testado num celular de verdade.
- **Commit:** "Zoom sem trancos durante o gesto; Próxima cabe em celular baixo".

### Rodada 332 — As telas abrem sem espera na primeira vez

- **O que mudou:** Ajuda, Modo estudo, Desafio diário, Mais quizzes e as outras telas carregadas à parte abrem logo no primeiro toque, sem o "Carregando" piscar.
- **Por quê:** o React segurava a troca do "Carregando" pela tela por 300 ms, mesmo com a tela já baixada.
- **Como:** com o app parado, as telas são trazidas uma a uma. Quem já chegou é mostrada direto (`telaAdiada`). Se a pessoa tocar antes disso, o "Carregando" aparece como antes.
- **Medidas (celular simulado 6 vezes mais lento, uma medição de cada, primeira abertura):** Ajuda de 364 para 47 ms; Modo estudo de 466 para 160; Desafio diário de 370 para 133; Mais quizzes de 363 para 56. O tempo para abrir o app ficou igual.
- **O que foi medido e já estava bom:** a resposta aos toques nas partidas (metade em até 32 a 48 ms, em 5 mapas) e arrastar o mapa-múndi aproximado, com e sem placa de vídeo.
- **Arquivos:** `src/components/telaAdiada.tsx` e o teste, `src/App.tsx`.
- **Verificação:** teste novo confere que a tela já trazida aparece sem "Carregando". Todas as etapas do `npm run check` passaram (448 testes). Não testei num celular de verdade.
- **Commit:** "Telas abrem sem espera na primeira vez".

### Rodada 333 — Perguntas com mapa trocam na hora

- **O que mudou:** nos quizzes de rios, cordilheiras, desertos, mares, lagos, penínsulas, golfos, ilhas e "Nomear no mapa", a pergunta seguinte aparece logo depois do toque em "Próxima".
- **Por quê:** o mapa de cada pergunta era feito na hora do toque e desenhava por inteiro os países vizinhos, mesmo o que ficava fora do quadro.
- **Como:** o desenho para pouco além do quadro. Enquanto a pessoa lê uma pergunta, o app prepara o mapa da próxima.
- **Medidas (celular simulado 6 vezes mais lento, perguntas sorteadas, 3 trocas por quiz):** rios de 192–294 para 25–27 ms; lagos de 133–218 para 22–39; penínsulas de 119–284 para 17–27; golfos de 141–215 para 20–35. Na segunda medição, o robô esperava 0,7 s em cada pergunta; quem toca mais rápido que isso ganha menos. Cordilheiras, desertos, oceanos, ilhas da Indonésia e ilhas gregas não entraram na medição final.
- **O que ficou como estava:** o primeiro mapa de cada quiz ainda leva de 0,1 a 0,5 s, e o dos quizzes de vizinhos e membros entra cerca de 0,5 s depois da tela.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** fotos de 6 quizzes em celular baixo com texto grande e de 3 no computador, sem marcas nas bordas. Todas as etapas do `npm run check` passaram (448 testes). Não há teste automático de velocidade, e nada foi testado num celular de verdade.
- **Commit:** "Perguntas com mapa trocam na hora".

### Rodada 334 — Buscar responde na hora

- **O que mudou:** na tela Buscar, cada letra aparece logo que é digitada, e os resultados vêm em seguida.
- **Por quê:** a cada letra, o app limpava de novo os acentos de milhares de nomes e varria a lista inteira de apelidos de países para cada quiz.
- **Como:** os nomes limpos ficam guardados, os apelidos são separados por país uma vez por busca, e a letra não espera mais a procura.
- **Medidas (celular simulado 6 vezes mais lento, digitando "san paulo" e "texas"):** tempo até a letra aparecer, de 15–187 ms para 22–74 ms; a metade das letras, de cerca de 64 para 31 ms.
- **O que foi medido e já estava bom:** cada letra no modo Digitar (Europa e mundo, até 35 ms), as chaves dos Ajustes (até 100 ms) e as fichas do Modo estudo (até 104 ms).
- **Arquivos:** `src/pesquisa/buscar.ts`, `src/pesquisa/Pesquisa.tsx`, `src/App.tsx`.
- **Verificação:** 16 buscas (sem texto, com acento, sigla, nome em inglês, capital, estado, cidade e texto sem resultado) deram exatamente a mesma lista na versão antiga e na nova, em português. Voltar do quiz mantém o texto. Todas as etapas do `npm run check` passaram (448 testes). Não testei num celular de verdade.
- **Commit:** "Buscar responde na hora".

### Rodada 335 — Quizzes de membros e fronteiras com o mapa até o fim da tela

- **O que mudou:** nos quizzes "Membros…" e "Países com fronteira com…", o mapa ocupa toda a tela abaixo da pergunta. No Mercosul e na fronteira com o Brasil, sumiu a faixa de mar embaixo da Antártida.
- **Por quê:** a altura do mapa era uma conta fixa, que sobrava ou faltava conforme o tamanho do texto. E o mapa abria com uma folga embaixo mesmo quando já estava no polo sul, onde não há mais mapa.
- **Como:** o mapa fica com o que sobra da tela (no mínimo 55% dela). Quando há faixa vazia abaixo do polo e mapa escondido em cima, o desenho desce até a borda.
- **Medidas (celular de 360 × 740):** altura do mapa do Mercosul, da União Europeia e da OPEP de 450 para 483; faixa vazia do Mercosul de 23 para 0.
- **O que ficou como estava:** na OPEP ainda há mar vazio abaixo da Antártida, porque o mapa inteiro já cabe na altura.
- **O que foi medido e já estava bom:** Bandeiras (bandeira → país) e Contorno, com até 97 ms na primeira resposta e até 37 ms nas seguintes, em celular simulado 6 vezes mais lento.
- **Arquivos:** `src/perguntas/Perguntas.css`, `src/components/GeoMap.tsx`.
- **Verificação:** fotos em celular comum, celular baixo com texto grande e computador. Numa partida inteira do Mercosul, o mapa ficou parado até o fim do jogo. Américas, América do Sul, África, Ásia e Europa abrem iguais no computador. Todas as etapas do `npm run check` passaram (448 testes). Não há teste automático desse enquadramento, e nada foi testado num celular de verdade.
- **Commit:** "Mapa de membros e fronteiras até o fim da tela".

### Rodada 336 — Quizzes de rios, lagos e outros abrem antes do mapa

- **O que mudou:** ao abrir um quiz de rios, lagos, mares, desertos, ilhas ou "Nomear no mapa", a pergunta e as opções aparecem primeiro, e o mapa entra em seguida.
- **Por quê:** a tela antiga ficava parada até o primeiro mapa ficar pronto, e o toque parecia não ter funcionado.
- **Como:** a mesma solução dos mapas grandes (rodada 297), agora numa peça só, usada nos dois lugares.
- **Medidas (celular simulado 6 vezes mais lento, uma medida por quiz, 11 quizzes):** tempo até a pergunta aparecer, de 113–377 para 31–196 ms (mediana de 223 para 69). O mapa fica pronto no mesmo tempo de antes (mediana de 223 e 229 ms). O mais lento ainda é Rios, com 196 ms.
- **Enquadramento conferido, sem mudança:** os 19 quizzes de região no modo clicar, em 360 × 740. Fora da tela só ficam territórios distantes (Guiana Francesa, Caribe holandês) e o leste da Rússia, na Europa. No modo digitar com o teclado aberto, medi 17 deles; as sub-regiões ficam pequenas, porque o mapa abre até o polo (escolha do usuário).
- **Arquivos:** `src/components/usePintou.ts` (novo), `src/components/GeoMap.tsx`, `src/extras/Extras.tsx`.
- **Verificação:** em Lagos e "Nomear no mapa", nada muda de lugar quando o mapa entra. Todas as etapas do `npm run check` passaram (448 testes). Não há teste automático de velocidade, e nada foi testado num celular de verdade.
- **Commit:** "Rios, lagos e outros abrem antes do mapa".

### Rodada 337 — França e Holanda em tamanho normal, e mapa na lista de erros

- **"Nomear no mapa":** 15 países saíam menores do que podiam, porque o quadro tentava mostrar também territórios distantes. Os piores eram a França (por causa da Guiana Francesa) e a Holanda (ilhas no Caribe), que ganhava um círculo atravessando o Atlântico. Agora o quadro segue a parte principal do país. Tamanho da maior parte do país, num quadro de 300 de largura:

| País | Antes | Agora |
|---|---|---|
| Holanda | 6 | 69 |
| França | 11 | 81 |
| Portugal | 27 | 80 |
| Japão | 34 | 88 |
| Noruega | 35 | 80 |
| Equador | 39 | 80 |
| África do Sul | 43 | 91 |
| Estados Unidos | 48 | 100 |
| Espanha | 50 | 99 |

  Mudaram também Austrália, Canadá, Reino Unido, Grécia, Papua Nova Guiné e Maurício.
- **Lista de erros no fim do jogo:** em rios, lagos, mares, ilhas e "Nomear no mapa", cada erro mostra o mapa do lugar. Antes, a lista só repetia "Que rio é esse?".
- **Abertura:** o sorteio só faz a conta demorada dos lugares próximos. Tempo até a pergunta aparecer, em celular simulado 6 vezes mais lento (uma medida antes, duas agora): Rios de 196 para 119–122 ms; Cordilheiras de 116 para 57–61; Lagos de 110 para 63–73. Penínsulas deu 46 antes e 71–72 agora; o código dela foi aliviado igual, e na rodada 336 ela tinha dado 89.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Erros.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** medida em todos os países do quiz; fotos de 10 dos 15 que mudaram; lista de erros fotografada em celular comum e em celular baixo com texto grande. Todas as etapas do `npm run check` passaram (448 testes). Não há teste automático desse enquadramento, e nada foi testado num celular de verdade.
- **Commit:** "França e Holanda em tamanho normal; mapa na lista de erros".

### Rodada 338 — Contorno da França sem a Guiana, e dois lugares incompletos fora das perguntas

- **Contorno da França e da Noruega:** a França vinha com a Guiana Francesa do outro lado do Atlântico e ocupava 46 de um quadro de 300. A Noruega vinha com Svalbard. Agora aparece só a parte principal.
- **Contorno de atóis:** as ilhas da Micronésia, Maldivas, Kiribati, Tuvalu, Seicheles e Tonga tinham de 2 a 9 pontos e quase não se viam. A borda ficou mais grossa.
- **Fora das perguntas:** o Rio São Lourenço, porque a fonte só traz 106 km dele, e o Mar de Scotia, porque a fonte só traz um pedaço de uns 480 km². Os dois apareciam como um risco. Continuam nos dados, marcados como "raro".
- **O que foi medido e já estava bom:** os outros 636 lugares de 12 quizzes (rios, lagos, mares, ilhas, golfos…): nenhum fica cortado, e os pequenos são pequenos de verdade.
- **Arquivos:** `src/perguntas/Contorno.tsx`, `src/perguntas/contorno.test.tsx` (novo), `scripts/dados/build-rios.mjs`, `scripts/dados/build-lugares.mjs`, `src/data/rios.json`, `src/data/fisica.json`.
- **Verificação:** foto de 24 contornos. Os dados foram gerados de novo sem internet, e só esses dois itens mudaram. Todas as etapas do `npm run check` passaram (449 testes, um novo para o contorno). Nada foi testado num celular de verdade.
- **Commit:** "Contorno da França sem a Guiana; lugares incompletos fora das perguntas".

### Rodada 339 — Zoom forte no mapa-múndi mais leve; San Marino aparece inteiro; Jamaica do tamanho certo

- **Zoom no mapa-múndi:** o mundo é desenhado quatro vezes lado a lado, para poder girar. Ao aproximar muito, as quatro cópias recebiam o contorno detalhado. Agora só recebem as que aparecem na tela.
- **Medida (celular simulado, 6 vezes mais lento):** a parada ao soltar o dedo caiu de 154–186 ms para 56–89 ms, e o desenho guardado ficou 59% menor (de 7,1 para 2,9 milhões de letras).
- **San Marino e Vaticano:** a Itália era desenhada por cima deles, e de San Marino só se via um triângulo na costa. A ordem certa tinha se perdido numa reforma antiga. Agora ficam por cima, e um teste novo guarda isso.
- **Jamaica e outras ilhas aumentadas pela lupa:** o aumento continuava igual com o mapa aproximado, e a Jamaica cobria parte do Haiti. Agora ele diminui conforme a pessoa aproxima. O Vaticano, que é minúsculo, continua com o aumento máximo.
- **O que foi conferido e já estava bom:** as 22 regiões do Modo estudo e 13 telas em tablet (768 de largura) e em celular estreito (320): nada cortado, nenhum botão pequeno demais.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/lupaOrdem.test.tsx` (novo).
- **Verificação:** fotos com zoom de San Marino, Vaticano, Malta e Jamaica. O toque no centro de San Marino e do Vaticano acerta neles. Todas as etapas do `npm run check` passaram (450 testes). O mapa realista com a lupa não foi fotografado, e nada foi testado num celular de verdade.
- **Commit:** "Zoom do mundo mais leve; San Marino por cima da Itália; lupa diminui ao aproximar".

### Rodada 340 — Honduras, Panamá e outros sem o contorno grosso; versão 0.109.3

- **O que mudou:** no mapa-múndi, países de terra firme com muitas ilhotas na costa (Honduras, Panamá, Equador, Dinamarca, Grécia, Coreia do Sul…) ganhavam o traço grosso feito para países de ilhas. No mapa realista isso virava um anel verde em volta deles. Agora o traço grosso fica só com países de ilhas, como Bahamas, Kiribati e Maldivas.
- **Por quê:** a regra olhava só o tamanho das ilhas. Agora também confere se o país faz fronteira com outro.
- **Mapa realista:** conferido com as mudanças da rodada 339 (San Marino, Vaticano e Jamaica): está certo.
- **Versão:** 0.109.3, com APK e exe novos.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts`, `src/components/fronteira.test.tsx` (novo), `package.json`, `package-lock.json`, `README.md`, `android/app/build.gradle`.
- **Verificação:** lista dos países com traço grosso antes e depois; fotos do mapa comum e do realista. Todas as etapas do `npm run check` passaram (451 testes). Nada foi testado num celular de verdade.
- **Commit:** "Traço grosso só em país de ilhas; versão 0.109.3".

