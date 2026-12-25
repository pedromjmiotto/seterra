# Diário: rodadas 241 a 260

### Rodada 241 — Terceira limpeza dos nomes de cidade
- **O que mudou:** nomes com resto do cadastro da fonte ficaram limpos. "Inspección de Policía Puerto Nuevo", na Colômbia, agora é "Puerto Nuevo", e "Tobruk city" é "Tobruk". Também saíram registros que não são cidades: associações de bairro da Bolívia, dois setores industriais do Brasil, uma aldeia SOS do Burundi, uma aldeia-escola de Israel e uma área de hortas da Áustria. Ao todo, 34 nomes deixaram de aparecer, e 18 entraram, quase todos os mesmos lugares com o nome limpo.
- **Por quê:** esses nomes confundiam nos quizzes de cidades e eram impossíveis de digitar.
- **O que ficou de fora:** os "Kilómetro 20" da Costa Rica e os acampamentos de refugiados da Argélia, que são lugares de verdade. Também ficaram os nomes em duas línguas, como "Racines - Ratschings".
- **Arquivos:** `scripts/dados/build-estados-america.mjs`, dez arquivos de `src/data/estadosAmerica`, `src/data/cidadesRepetidas.json` e `src/data/partesPaises.test.ts`.
- **Verificação:** comparei as listas antes e depois. O teste agora barra "city", "village" e "Inspección de Policía". Todas as etapas do `npm run check` passaram (415 testes). Não olhei na tela.
- **Commit:** "Terceira limpeza dos nomes de cidade".

### Rodada 242 — Resultados da pesquisa à vista
- **O que mudou:** ao digitar na pesquisa, os quizzes achados aparecem logo abaixo do campo, e os filtros descem. Com o campo vazio, a tela continua como era.
- **Por quê:** no celular, os filtros enchiam a tela. Quem digitava não via nenhum resultado sem rolar.
- **O que ficou de fora:** uma palavra muito comum, como "cidades", ainda traz 196 resultados, e os filtros ficam bem abaixo deles.
- **Arquivos:** `src/pesquisa/Pesquisa.tsx` e `src/telas.test.tsx`.
- **Verificação:** vi na tela, em tamanho de celular, digitando "osaka": os dois resultados aparecem e o cursor continua no campo. Também confirmei ali a mudança da rodada 240. Todas as etapas do `npm run check` passaram (415 testes).
- **Commit:** "Resultados da pesquisa à vista".

### Rodada 243 — O modo escolhido fica amarelo
- **O que mudou:** antes de jogar, o modo marcado agora fica amarelo, a mesma cor usada na pesquisa. A frase "Toque em um modo para escolhê-lo. Jogar começa com o modo marcado." saiu, nos 19 idiomas. A cor nova vale também para o usuário atual, para as abas do histórico e para a etapa escolhida no modo estudo.
- **Por quê:** a marca era só um contorno fino, fácil de confundir com o do teclado, e por isso a tela precisava de duas linhas de explicação.
- **O que ficou de fora:** o jeito de jogar é o mesmo: escolher o modo e tocar em Jogar.
- **Arquivos:** `src/index.css`, `src/App.tsx` e os 19 arquivos de idioma em `src/i18n`.
- **Verificação:** vi a tela de modos em tamanho de celular, nos temas claro e escuro. Não vi as telas de usuários, histórico e estudo. Todas as etapas do `npm run check` passaram (415 testes).
- **Commit:** "O modo escolhido fica amarelo".

### Rodada 244 — Mapas inteiros ao abrir e arraste mais leve
- **O que mudou:** no celular em pé, o mapa abre com todos os países do quiz na largura da tela. Na Europa, Espanha, Portugal, Irlanda e Islândia abriam cortados ou fora da tela; na Ásia, 22 países. Arrastar agora move uma imagem pronta, e o mapa só é redesenhado quando o dedo solta.
- **Por quê:** pedido do usuário em 2026-12-23: enquadramento errado e jogo travado.
- **O que ficou de fora:** a Rússia continua aparecendo só em parte no quiz da Europa, porque inteira deixaria os outros países minúsculos. Territórios distantes, como a Guiana Francesa e os Açores, também ficam fora da abertura. O mapa-múndi não ficou mais rápido.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/GeoMap.css`, `src/components/mapaGeometria.ts` e `src/components/mapaGeometria.test.ts`.
- **Verificação:** celular simulado (360x740, processador 6x mais lento, sem placa de vídeo), em todos os continentes, no mundo, no estudo, no domínio e em quizzes de membros e vizinhos; três mapas também em tamanho de computador. No arraste da Europa, a pintura caiu de cerca de 580 para 70 ms; o computador já fazia 59 quadros por segundo antes, então a lentidão do celular não foi reproduzida. Não testei num celular de verdade. Todas as etapas do `npm run check` passaram (417 testes).
- **Commit:** "Mapas inteiros ao abrir e arraste mais leve".

### Rodada 245 — Toque em ilhota sem círculos invisíveis
- **O que mudou:** o mapa-múndi tinha 1.497 círculos invisíveis, um por ilhota, só para o dedo acertar ilhas pequenas. Agora, na hora do toque, o jogo calcula qual ilhota está mais perto. Isso passou a valer também quando a pessoa arrasta o mundo para o lado, onde a ajuda não existia.
- **Por quê:** o usuário pediu mais fluidez, e os círculos pesavam no arraste e ao redesenhar.
- **O que ficou de fora:** montar as camadas do mapa-múndi ainda custa cerca de 690 ms por gesto na simulação. A causa não foi achada, mas o mapa já fica em 58 quadros por segundo. No computador, o cursor não vira mais mãozinha no mar em volta da ilhota.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/GeoMap.css`, `src/components/mapaGeometria.ts` e `src/components/mapaGeometria.test.ts`.
- **Verificação:** toques simulados ao lado de ilhas na Oceania e no mundo arrastado: Samoa, Nauru, Vanuatu, Ilhas Marshall e Timor-Leste responderam. No arraste do mundo, o quadro mais lento foi de 67 para 33 ms. Não testei num celular de verdade. Todas as etapas do `npm run check` passaram (419 testes).
- **Commit:** "Toque em ilhota sem círculos invisíveis".

### Rodada 246 — Seicheles e Equador abrem em bom tamanho
- **O que mudou:** no quiz de regiões de Seicheles, as Ilhas Exteriores agora ficam num quadrinho sobre o mar, como as Canárias no mapa da Espanha. No Equador, Galápagos ganhou o mesmo quadrinho.
- **Por quê:** uma ilha distante encolhia o mapa inteiro. Em Seicheles, as outras 25 regiões abriam até 17 vezes menores do que caberiam na tela; no Equador, quase 3 vezes.
- **O que ficou de fora:** o quadro de Seicheles mostra só o atol maior, porque as Ilhas Exteriores se espalham por mais de mil quilômetros. Micronésia, Tonga, Guiné Equatorial e Granada têm um problema parecido, porém menor (cerca de 2 vezes).
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/mapaGeometria.test.ts` e `src/components/enquadrarPais.test.ts`.
- **Verificação:** calculei o enquadramento de todos os países com três ou mais regiões. Vi Seicheles, Equador e Espanha em tamanho de celular. O teste confere que os quadros não cobrem terra. Todas as etapas do `npm run check` passaram (419 testes).
- **Commit:** "Seicheles e Equador abrem em bom tamanho".

### Rodada 247 — Mapas abrem mais rápido no celular
- **O que mudou:** ao abrir um mapa, cada país era medido várias vezes. Agora a medida é feita uma vez e reaproveitada. Além disso, o contorno muito detalhado só entra quando o zoom na tela pede: no celular, a Europa abria com 430 mil pontos e agora abre com 172 mil.
- **Por quê:** o usuário relatou 2 a 3 segundos de demora. Numa simulação de celular lento, o jogo congelava por esse tempo ao abrir um mapa.
- **O que ficou de fora:** ainda há de 1 a 1,7 segundo de espera nessa simulação, quase toda para calcular o desenho dos países.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts` e `src/components/mapaGeometria.test.ts`.
- **Verificação:** com o processador 6 vezes mais lento, antes e depois: mundo 2,8 → 1,7 s; Europa 2,3 → 1,2 s; Ásia 1,9 → 1,0 s; Espanha 2,2 → 1,4 s; Domínio Europa 2,4 → 1,4 s. O enquadramento dos mapas saiu igual ao de antes, e vi cinco mapas em tamanho de celular. Não testei num celular de verdade. Todas as etapas do `npm run check` passaram (420 testes).
- **Commit:** "Mapas abrem mais rápido no celular".

### Rodada 248 — Modo estudo e Mais quizzes abrem sem espera
- **O que mudou:** enquanto a pessoa está na tela inicial, o app já prepara o mapa dos países e as telas pesadas, uma por vez. Antes ele baixava só uma parte e deixava o resto para a hora do toque.
- **Por quê:** num celular lento simulado, o Modo estudo levava 2 segundos para aparecer, e o Mais quizzes, 1,1 segundo.
- **O que ficou de fora:** quizzes com mapa, como Lagos, ainda levam cerca de 1,4 segundo, e o Desafio diário, cerca de 1 segundo. A preparação ocupa o celular por até 0,3 segundo, uma vez, logo depois de abrir o app.
- **Arquivos:** `src/App.tsx`.
- **Verificação:** com o processador 6 vezes mais lento, antes e depois: Modo estudo 2,0 → 0,35 s; Mais quizzes 1,1 → 0,4 s. Tocando só 1,5 segundo depois de abrir o app, o Modo estudo leva 0,6 s. Não testei num celular de verdade. Todas as etapas do `npm run check` passaram (420 testes).
- **Commit:** "Modo estudo e Mais quizzes abrem sem espera".

### Rodada 249 — Guiné Equatorial e Micronésia abrem maiores
- **O que mudou:** no quiz de regiões da Guiné Equatorial, a ilha de Annobón foi para um quadrinho sobre o mar, e o resto do país abre com quase o dobro do tamanho. Na Micronésia, Yap ganhou o mesmo quadrinho, e o mapa abre cerca de uma vez e meia maior.
- **Por quê:** uma ilha distante encolhia o mapa inteiro (pendência da rodada 246).
- **O que ficou de fora:** Tonga e Granada ficam como estavam. Em Tonga, o quadro ia parar embaixo da barra do topo. Em Granada, as três ilhas já aparecem em bom tamanho. As ilhas da Micronésia continuam minúsculas, porque o país é quase todo mar.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/mapaGeometria.test.ts` e `src/components/enquadrarPais.test.ts`.
- **Verificação:** fotografei em tamanho de celular 21 quizzes de "Mais quizzes", e em todos os que têm mapa o lugar perguntado aparece inteiro. Fotografei também 8 mapas de regiões de ilhas. O mini-mapa do canto cobre parte do país em cerca de 4 países; os outros cantos seriam piores. Todas as etapas do `npm run check` passaram (420 testes).
- **Commit:** "Guiné Equatorial e Micronésia abrem maiores".

### Rodada 250 — Mapas dos Mais quizzes abrem mais rápido (versão 0.102.0)
- **O que mudou:** nos quizzes de "Mais quizzes" com mapa, o app desenha só os países e lagos perto do lugar perguntado. Num celular lento simulado, Lagos passou de 1,3 para 0,6 segundo, Rios de 1,4 para 0,6, Desertos de 1,0 para 0,3 e Nomear no mapa de 0,8 para 0,4.
- **Por quê:** cada pergunta calculava o mundo inteiro para mostrar um pedaço, e a tela ficava parada nesse tempo.
- **O que ficou de fora:** Ilhas do Pacífico continua em cerca de 1,2 segundo, porque o mapa mostra quase meio mundo.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/extras/Extras.tsx`, `src/extras/pertoDoQuadro.test.ts` (novo) e os arquivos de versão (`package.json`, `package-lock.json`, `android/app/build.gradle`, `README.md`).
- **Verificação:** o teste novo percorre todos os lugares e países e confere que nenhum país visível some do mapa. Fotografei 7 quizzes em tamanho de celular, e os mapas saem completos. Todas as etapas do `npm run check` passaram. O APK e o exe desta versão são gerados depois do commit.
- **Commit:** "Mapas dos Mais quizzes abrem mais rápido (0.102.0)".

### Rodada 251 — Próxima pergunta sem travar nos Mais quizzes
- **O que mudou:** em Ilhas do Pacífico, tocar em "Próxima" travava cerca de 1 segundo a cada pergunta num celular lento simulado; agora leva cerca de 0,3. Em Nomear no mapa, a cor da resposta aparece em cerca de 0,02 segundo, e antes levava de 0,1 a 0,26.
- **Por quê:** o mapa bem aberto era desenhado com detalhes pequenos demais para ver, e o mapa de Nomear era refeito a cada toque na resposta.
- **O que ficou de fora:** nesses mapas abertos, lagos com menos de 2 graus de altura (uns 5 pixels) não são mais desenhados. Nos outros mapas nada muda.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** medi 5 perguntas seguidas em cada quiz, antes e depois, e fotografei 7 mapas em tamanho de celular. Todas as etapas do `npm run check` passaram (421 testes).
- **Commit:** "Próxima pergunta sem travar nos Mais quizzes".

### Rodada 252 — Placar numa linha só e nota fora do mini-mapa
- **O que mudou:** no celular, o placar do quiz de clicar fica numa linha só. No Mundo inteiro, com 199 países, ele quebrava em duas. Para caber, a palavra "Progresso:" some em telas de até 420 px, e fica só "3/199"; o leitor de tela continua lendo a palavra. A nota de disputa (como "Gibraltar, Ceuta e Melilha", na Espanha) não passa mais por cima do mini-mapa.
- **Por quê:** os dois defeitos apareceram nas fotos em tamanho de celular.
- **O que ficou de fora:** medi também a demora do toque num país: de 0,02 a 0,16 segundo num celular lento simulado, sem nada a corrigir. O mapa-múndi abre centrado no Pacífico por decisão antiga do projeto, para não cortar países; se deve mudar, é o usuário quem decide.
- **Arquivos:** `src/game/ClickGame.tsx`, `src/game/ClickGame.css` e `src/game/JogoTela.css`.
- **Verificação:** fotografei o Mundo e a Espanha em 360 px. Medi o placar com 199/199, 99 erros, mais de uma hora de jogo e as palavras mais longas de outros idiomas: cabe em todos. Todas as etapas do `npm run check` passaram (421 testes).
- **Commit:** "Placar numa linha só e nota fora do mini-mapa".

### Rodada 253 — Mapas do Modo estudo com a região grande e os vizinhos inteiros
- **O que mudou:** no Modo estudo, o mapa abre na região estudada, que antes ocupava um canto. Todos os países em volta aparecem em verde escuro. O cinza de "novo" ficou mais escuro, para as ilhas não sumirem no mar.
- **Por quê:** faltavam vizinhos no mapa. A Ásia Central aparecia sem Rússia e China, e o Caribe sem México, Estados Unidos e Brasil. O estudo escolhia os vizinhos pelo centro de cada país e perdia os grandes.
- **O que ficou de fora:** desenhar mais países custa tempo. No celular lento simulado, a Ásia Central passou de 0,7 para 1,2 segundo para abrir. Com os países distantes em contorno leve, o Caribe leva 0,8 e a Polinésia 0,9. As ilhas da Polinésia e da Micronésia continuam minúsculas, porque a região é quase toda mar.
- **Arquivos:** `src/estudo/Estudo.tsx`, `src/estudo/faixaDaRegiao.test.ts` (novo) e `src/index.css`.
- **Verificação:** fotografei 10 regiões do estudo e as telas do Domínio, que usa o mesmo cinza, em tamanho de celular. Todas as etapas do `npm run check` passaram.
- **Commit:** "Estudo: região grande e vizinhos inteiros no mapa".

### Rodada 254 — Mapas de continente e de país abrem mais rápido
- **O que mudou:** nos mapas de continente, de regiões de um país, do Domínio e do estudo, os países longe da região usam o contorno leve. No celular lento simulado, a África passou de 1,03 para 0,79 segundo para abrir, a Oceania de 1,06 para 0,76, a Ásia de 1,19 para 1,04 e a Europa de 1,33 para 1,25. No estudo, a Ásia Central passou de 1,17 para 0,99.
- **Por quê:** o jogo desenhava o mundo inteiro em detalhe só para servir de fundo.
- **O que ficou de fora:** Europa e Ásia ainda levam mais de 1 segundo, porque os próprios países do quiz têm muitos detalhes. Quem aproxima muito um país distante vê um contorno mais simples.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaLeve.ts`, `src/components/fundoLeve.test.ts` (novo) e `src/estudo/Estudo.tsx` (a regra saiu de lá e foi para o mapa).
- **Verificação:** comparei 7 mapas antes e depois em tamanho de celular, e a olho nu são iguais. Todas as etapas do `npm run check` passaram.
- **Commit:** "Mapas de continente e de país abrem mais rápido".

### Rodada 255 — Ilhas minúsculas visíveis nos mapas
- **O que mudou:** países de ilhas minúsculas, como Kiribati, Ilhas Marshall, Micronésia, Tonga e Maldivas, agora aparecem como pontos na cor do país, com uma borda escura fina. Vale nos quizzes de continente, no Mundo inteiro e no Modo estudo. Com zoom, cada ilha mostra a forma real.
- **Por quê:** as ilhas tinham menos de 1 pixel no celular. O quiz da Oceania pedia para tocar em países que não dava para ver, e a cor da resposta também não aparecia.
- **O que ficou de fora:** países pequenos em terra firme, como Mônaco e Luxemburgo, continuam iguais. Os mapas de regiões de um país (como os estados da Micronésia) também.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/GeoMap.css`, `src/components/mapaGeometria.ts` e `src/components/lupa.test.ts`.
- **Verificação:** fotografei Oceania, América Central, Ásia, Mundo e três regiões do estudo em tamanho de celular, mais as cores de resposta e o mapa aproximado. Medi a abertura e o arraste depois da mudança. Todas as etapas do `npm run check` passaram.
- **Commit:** "Ilhas minúsculas visíveis nos mapas".

### Rodada 256 — Fundo dos mapas mais leve de verdade
- **O que mudou:** os países de fundo distantes agora usam o contorno simples também no momento em que o mapa abre. "Distante" passou a ser medido país por país. O traço do fundo ficou um pouco mais grosso.
- **Por quê:** a rodada 254 trocava o contorno só para o mapa aproximado, e ao abrir ainda valia o pesado. Na Oceania, que cruza a linha de data, quase o mundo todo contava como perto. O traço mais grosso fecha frestas claras que apareciam entre um vizinho detalhado e um distante.
- **Resultado:** o desenho do fundo caiu de 32% a 41% nos quatro continentes medidos. Num celular lento simulado, a Oceania foi de cerca de 1,07 para 0,88 s e a Europa de 1,09 para 0,93 s. Ásia e África não mudaram de forma clara.
- **O que ficou de fora:** com bastante zoom num país distante do quiz, as frestas ainda podem aparecer.
- **Arquivos:** `src/components/mapaLeve.ts`, `src/components/fundoLeve.test.ts` e `src/components/GeoMap.css`.
- **Verificação:** medi a versão da rodada 254 e a nova alternadas, e comparei fotos de 6 mapas. Todas as etapas do `npm run check` passaram.
- **Commit:** "Fundo dos mapas mais leve ao abrir".

### Rodada 257 — Portugal maior no quiz dos distritos
- **O que mudou:** no mapa de Portugal, o continente ficou 1,5 vez maior. Os quadros dos Açores e da Madeira foram para mais perto do litoral e mostram as ilhas na metade da escala.
- **Por quê:** na escala do continente, os Açores são mais largos que Portugal. Os 18 distritos ficavam numa faixa estreita no canto da tela, difíceis de tocar.
- **O que ficou de fora:** a régua de distância vale para o continente, não para as ilhas dentro dos dois quadros.
- **Arquivos:** `src/components/mapaGeometria.ts` e `src/components/mapaGeometria.test.ts`.
- **Verificação:** comparei fotos em tamanho de celular, nos modos clicar e digitar. O teste confere que os quadros ficam no mar, sem cobrir um ao outro, e que o país ocupa mais de 30% da largura. Todas as etapas do `npm run check` passaram.
- **Commit:** "Portugal maior no quiz dos distritos".

### Rodada 258 — Ilhas visíveis também nos quizzes de estados
- **O que mudou:** as ilhas minúsculas agora aparecem como pontos com borda escura também nos mapas de um país só. Ajudou mais nas Maldivas e na Micronésia, e em algumas ilhas de Tonga, Bahamas e Vanuatu.
- **Por quê:** a rodada 255 fez isso só nos mapas de continente e do mundo. No quiz da Micronésia, três dos quatro estados quase não apareciam.
- **Como:** o jogo compara ilha por ilha para saber se ela encosta em outra região. Antes comparava o retângulo do atol inteiro, e metade das Maldivas ficava de fora.
- **O que ficou de fora:** Maldivas, Vanuatu e Tonga ainda abrem com ilhas atrás da barra de cima ou na borda de baixo. A ilha de Yap, dentro do quadro da Micronésia, continua pequena.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** comparei fotos de 8 países de ilhas e conferi Oceania e América Central de novo. As Maldivas abrem em cerca de 1 s no celular lento simulado. Todas as etapas do `npm run check` passaram.
- **Commit:** "Ilhas visíveis nos quizzes de estados".

### Rodada 259 — Países de ilhas abrem inteiros
- **O que mudou:** no quiz de estados, Vanuatu, Ilhas Marshall, Maldivas, Ilhas Salomão, Fiji, Japão e São Vicente e Granadinas abrem com todos os arquipélagos na tela. Chile, Grécia e Colômbia afastaram um pouco (cerca de 5%).
- **Por quê:** o enquadramento media só a maior ilha de cada estado. Nas Ilhas Marshall apareciam duas ilhas soltas, e o sul de Vanuatu ficava na borda de baixo.
- **Como:** quando a maior ilha tem menos de 60% da área do estado, o estado inteiro conta. Quando há uma parte dominante, só ela conta, para uma ilhota distante não encolher o mapa. Por isso Noruega, Dinamarca e Costa Rica não mudaram.
- **O que ficou de fora:** em São Vicente, a ilha principal ficou com metade do tamanho, para caberem as Granadinas, e o mini-mapa cobre um pedaço dela.
- **Arquivos:** `src/components/mapaGeometria.ts` e `src/components/enquadrarPais.test.ts`.
- **Verificação:** calculei o efeito nos países com quiz de estados e comparei fotos de 8 deles. Todas as etapas do `npm run check` passaram.
- **Commit:** "Países de ilhas abrem inteiros no quiz de estados".

### Rodada 260 — Mini-mapa sai da frente do país (0.103.0)
- **O que mudou:** nos quizzes de estados do modo clicar, se o mini-mapa cobre uma região do quiz ao abrir, ele vai para o canto inferior esquerdo, desde que ali cubra menos. A versão passou para 0.103.0.
- **Por quê:** na Argentina, o mini-mapa escondia a província de Misiones inteira. Em São Vicente, cobria parte da ilha principal.
- **O que ficou de fora:** no modo digitar o mini-mapa continua em cima, porque embaixo fica a caixa de texto. Em São Vicente, ele ainda cobre metade de uma ilha pequena no sul.
- **Arquivos:** `src/components/MiniMapa.tsx`, `src/components/MiniMapa.css`, `src/components/mapaGeometria.ts` (a área de cada ilha é calculada uma vez só), `src/components/enquadrarPais.test.ts` e os arquivos com o número da versão.
- **Verificação:** comparei fotos de 8 países antes e depois e conferi os Estados Unidos. O mini-mapa só mudou de lugar na Argentina e em São Vicente. Todas as etapas do `npm run check` passaram.
- **Commit:** "Mini-mapa sai da frente do país (0.103.0)".

