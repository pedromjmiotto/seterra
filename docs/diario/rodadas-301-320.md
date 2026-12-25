# Diário: rodadas 301 a 320

### Rodada 301 — O mini-mapa volta a sair de cima das regiões

- **O que mudou:** nos quizzes de estados, o mini-mapa desce de novo quando cobre uma região do quiz. Na Noruega, Svalbard aparece inteira.
- **Por quê:** erro criado na rodada 297. O mini-mapa conferia o que havia embaixo dele antes de o mapa entrar na tela, não achava nada e ficava parado. O exe 0.107.0 saiu com esse erro.
- **Tentado e desfeito:** usar a proporção certa também nos mapas de continente. Os países ficavam do mesmo tamanho na Europa e menores nos outros (até 15% na América do Sul).
- **Arquivos:** `src/components/MiniMapa.tsx`, `src/components/miniMapaDesce.test.tsx`.
- **Verificação:** fotos de 8 países em 360×740, e comparação com a versão anterior à rodada 297. O teste novo falha sem a correção. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Mini-mapa volta a sair de cima das regiões".

### Rodada 302 — Maurício e Palau aparecem grandes

- **O que mudou:** no quiz de regiões, as ilhas distantes ficam em quadros sobre o mar, como já era em Portugal e na Espanha. Em Maurício, são Agalega e Rodrigues. Em Palau, Sonsorol e Hatobohei.
- **Por quê:** as ilhas ficam a centenas de quilômetros e encolhiam o resto. As outras 14 regiões de Maurício cabiam num espaço do tamanho de um botão, impossível de acertar sem aproximar.
- **Para revisar:** a posição dos 4 quadros foi escolhida à mão. Os contornos continuam os da fonte. Hatobohei está na metade da escala e Sonsorol, três vezes maior.
- **O que ficou de fora:** Tonga, Fiji (Rotuma) e Antígua e Barbuda têm o mesmo problema, em grau menor.
- **Arquivos:** `src/components/mapaGeometria.ts` e os dois testes de enquadramento.
- **Verificação:** fotos dos dois países em 360×740 e 1280×720. O teste confere que nenhum quadro cobre terra nem outro quadro. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Maurício e Palau: ilhas distantes em quadros".

### Rodada 303 — Antígua e Barbuda aparece grande

- **O que mudou:** no quiz de regiões, Barbuda e Redonda ficam em quadros, e a ilha de Antígua, com 6 das 8 regiões, enche a largura da tela.
- **Por quê:** as duas ilhas distantes deixavam as 6 regiões espremidas num canto.
- **Para revisar:** a posição dos 2 quadros foi escolhida à mão. Barbuda está na metade da escala e Redonda, três vezes maior.
- **Junto:** o teste dos nomes de lugares dependia de sorteio e falhava de vez em quando. Agora sorteia até o nome aparecer.
- **O que ficou de fora:** Fiji e Tonga foram olhados e ficam como estão. Em Fiji, as ilhas principais já usam a largura; Tonga é espalhado por natureza.
- **Arquivos:** `src/components/mapaGeometria.ts`, os dois testes de enquadramento e `src/extras/nomesVias.test.ts`.
- **Verificação:** fotos em 360×740 e 1280×720. O teste confere que nenhum quadro cobre terra nem outro quadro. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Antígua e Barbuda: ilhas distantes em quadros".

### Rodada 304 — No modo digitar, o painel não cobre mais o mapa

- **O que mudou:** o painel do campo de texto fica sempre da mesma altura durante o jogo. O aviso de nome errado virou uma faixa acima do campo e some quando a pessoa volta a digitar. Com o teclado do celular aberto, a lista "Citados" sai, para sobrar mapa.
- **Por quê:** a cada erro o painel crescia 85 px e, no primeiro acerto, 45 px. Isso cobria o sul do mapa (a ponta do Chile e da Argentina), e o aviso antigo continuava na tela durante a nova tentativa.
- **O outro lado:** no celular, o mapa abre 45 px mais baixo do que antes, porque o lugar da lista já fica guardado. No computador, o tamanho é o mesmo.
- **Arquivos:** `src/game/TypeGame.tsx`, `src/game/TypeGame.css`, `src/game/JogoTela.css`.
- **Verificação:** medidas e fotos com 400, 640 e 740 px de altura, com letra grande, na desistência e em 1280×720. O painel ficou no mesmo lugar antes e depois do erro e do acerto. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Digitar: painel com altura fixa, sem cobrir o mapa".

### Rodada 305 — O resultado não cobre mais o mapa no computador

- **O que mudou:** no fim do quiz de clicar, com a tela deitada, a caixa "Fim de jogo" fica à direita e o mapa usa o resto da tela. No tablet em pé, o mapa encolhe para a metade de cima, como já era no celular.
- **Por quê:** a caixa abria no meio e cobria os países do quiz (Ásia Central), justamente quando a pessoa quer ver onde errou.
- **Conferido junto:** o mapa não pisca ao tocar em "Jogar de novo". Isso era uma dúvida desde a rodada 297.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** quizzes jogados até o fim em 1280×720, 740×360, 768×1024 e 360×740, e também Suriname e Bélgica em 1280×720. O celular em pé ficou igual. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Fim de jogo: resultado ao lado do mapa em tela deitada".

### Rodada 306 — Mapa maior nos quizzes de vizinhos e de membros

- **O que mudou:** nos quizzes "Países com fronteira com…" e nos de membros (União Europeia, Mercosul, OPEP), o mapa vai até o fim da tela. No celular em pé, os botões de zoom foram para o alto.
- **Por quê:** o mapa tinha altura fixa de 55% da tela e sobrava espaço vazio. Os botões cobriam países que a pessoa precisa tocar, como Turquia, Filipinas e Indonésia.
- **O outro lado:** a nota de território em disputa, que aparece embaixo do mapa, agora começa no fim da tela; é preciso rolar para ler.
- **Arquivos:** `src/perguntas/Perguntas.css`.
- **Verificação:** medidas e fotos em 360×740, 360×640 e 1280×720 (China), e fotos de Brasil, Alemanha e Rússia em 360×740. Em 360×640 o mapa ficou do mesmo tamanho. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Quizzes de vizinhos: mapa até o fim da tela".

### Rodada 307 — Medida geral do enquadramento, e nota de disputa à vista

- **Medida:** abri no tamanho de celular (360×740) os quizzes de clicar dos 193 países e os 17 de continente, sub-região e mundo, à procura de regiões que abrem atrás de botões ou fora da tela. Os 17 também foram medidos em 360×640 e no modo digitar, com 740 e com 400 px (teclado aberto).
- **Resultado:** nenhum país ou região abre escondido. Ficam em parte fora da tela, de propósito: a Rússia no mapa da Europa, os territórios de França e Holanda no Caribe, a Ilha de Páscoa (Chile) e Bornholm (Dinamarca).
- **O que mudou:** nos quizzes de vizinhos e de membros, a nota de território em disputa virou uma linha sobre o mapa, que abre com um toque, igual aos outros quizzes de mapa.
- **Por quê:** desde a rodada 306 ela começava no fim da tela, e só aparecia rolando.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** fotos da nota fechada e aberta em 360×740, 360×640 e 1280×720. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Quizzes de vizinhos: nota de disputa sobre o mapa".

### Rodada 308 — Aproximar o mapa trava menos

- **O que mudou:** ao aproximar com dois dedos, o mapa troca o contorno simples pelo detalhado. Os contornos detalhados agora são calculados antes, um por vez, com a tela parada.
- **Por quê:** o cálculo era feito de uma vez no fim do gesto e travava o mapa, principalmente em países recortados.
- **Medida (processador 6 vezes mais lento):** a maior travada do gesto, na Noruega e no Chile, caiu de 508–835 ms para 178–400 ms. O tempo de abrir o quiz não aumentou. O maior cálculo adiantado levou 126 ms, uma vez, na Rússia.
- **Medido junto:** o arraste ficou em 60 quadros por segundo (mediana) nos 8 países testados, entre eles Rússia e Canadá, que são os mais pesados.
- **Limite:** quem aproxima logo ao abrir, antes de os cálculos terminarem, ainda sente parte da travada.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** primeiro o computador ficou sem memória e a build falhou; repetido com tudo fechado, todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Mapa: contornos detalhados calculados com a tela parada".

### Rodada 309 — Cidades fáceis de ver no mapa

- **O que mudou:** nos quizzes com pontos no mapa (cidades), o ponto ainda sem resposta é verde-escuro com borda branca.
- **Por quê:** ele tinha o mesmo verde do estado, e só um fio branco mostrava onde tocar.
- **Medido junto:** nos quizzes de 10 cidades de 37 estados dos EUA, em 360×740, nenhuma cidade abre atrás de botões ou fora da tela.
- **O que ficou de fora:** em Kansas, Michigan, Minnesota, Colorado e Havaí, várias cidades abrem coladas. Abrir mais perto cortaria o estado, então quem joga aproxima com os dedos. Perto da borda, o nome da cidade errada pode sair cortado (Sterling Heights, em Michigan).
- **Arquivos:** `src/components/GeoMap.css`.
- **Verificação:** fotos de Michigan nos temas claro e escuro e com o mapa bege, antes e depois de responder. Todas as etapas do `npm run check` passaram (438 testes; os testes foram repetidos com menos processos, porque o computador estava sem memória).
- **Commit:** "Cidades: pontos escuros, fáceis de ver".

### Rodada 310 — Nome do erro sempre dentro da tela (versão 0.108.0)

- **O que mudou:** ao tocar numa cidade ou região errada perto da borda do mapa, o nome dela é puxado para dentro da tela.
- **Por quê:** o nome saía cortado (Sterling Heights, em Michigan, passava 20 px da borda). Só o nome da resposta revelada tinha esse cuidado.
- **Arquivos:** `src/components/rotulos.ts`, `src/components/GeoMap.tsx`; versão em `package.json`, `package-lock.json`, `README.md` e `android/app/build.gradle` (código 137).
- **Verificação:** o mesmo toque medido na versão antiga e na nova, em 360×740. Todas as etapas do `npm run check` passaram (438 testes). APK e exe gerados depois do commit.
- **Commit:** "Versão 0.108.0: nome do erro sempre dentro da tela".

### Rodada 311 — O toque marca a cidade mais perto do dedo

- **O que mudou:** nos quizzes de clicar em cidades, o jogo marca a cidade mais perto do toque, mesmo quando os pontos se cobrem.
- **Por quê:** com cidades coladas, valia o ponto desenhado por cima. Tocar em Detroit marcava Dearborn e contava erro.
- **Medido:** 34 toques simulados em cidades coladas de Michigan, Minnesota e Kansas. Antes, 17 marcaram a cidade mais perto; agora, 30. Nos outros 4, dois marcaram outra cidade perto de Warren (Michigan) e dois não mostraram erro.
- **Medido junto:** os 13 estados dos EUA que faltavam e as 13 províncias e territórios do Canadá abrem sem cidade escondida atrás de botões ou fora da tela.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** os mesmos toques na versão antiga e na nova, em 360×740. Todas as etapas do `npm run check` passaram (438 testes). Não testado em celular de verdade.
- **Commit:** "Cidades: o toque marca a mais perto do dedo".

### Rodada 312 — Fim de jogo: botões de zoom não cobrem mais o mapa

- **O que mudou:** no celular em pé, ao terminar um quiz de estados ou de cidades de um país, o mapa abre acima dos botões de zoom.
- **Por quê:** os botões cobriam o sul do mapa. Em Michigan, escondiam Ann Arbor e Warren e os nomes delas.
- **O que se perde:** países altos, como o Chile, aparecem uns 15% menores nessa tela. Dá para aproximar.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** fotos do modo digitar em 360×740, antes e depois, em Michigan, Alabama, Chile e Espanha. A mesma regra vale no fim do modo clicar, que não foi fotografado depois da mudança. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Fim de jogo: mapa acima dos botões de zoom".

### Rodada 313 — Tuvalu contava duas vezes, e o quiz da Oceania não terminava

- **O que mudou:** Tuvalu entra uma vez só nos quizzes. A Oceania passa de 15 para 14 países, e o mundo inteiro, de 199 para 198.
- **Por quê:** Tuvalu ganhou desenho próprio na versão 0.65.0, mas continuou também como um ponto na capital. No modo digitar, o jogo esperava uma resposta que não existia: quem acertava tudo parava em 14/15, e o quiz não acabava.
- **Arquivos:** `src/data/quizzesMundo.ts`, `src/App.tsx`, `src/data/quizzesMundo.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** os 14 países digitados na versão antiga (parou em 14/15) e na nova (terminou em 14/14). O quiz do mundo inteiro usa a mesma lista e não foi jogado até o fim. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Tuvalu uma vez só: os quizzes da Oceania e do mundo terminam".

### Rodada 314 — Todo quiz de digitar tem fim, e os faltantes saem em ordem alfabética

- **O que mudou:** no modo digitar, a lista "Faltantes" aparece em ordem alfabética, no idioma do jogo. Dois testes novos digitam todas as respostas de cada quiz e conferem que ele acaba.
- **Por quê:** a lista saía numa ordem sem sentido (Zimbábue, Zâmbia, Iêmen). Os testes evitam que volte um erro como o da rodada 313, em que o quiz da Oceania não terminava.
- **Resultado dos testes:** nenhum outro quiz preso. Cobrem os países (mundo, continentes e sub-regiões) e os estados em todos os idiomas, e todas as cidades. Os quizzes de capitais de estados não entram.
- **Arquivos:** `src/game/TypeGame.tsx`, `src/data/terminar.test.ts` (novo).
- **Verificação:** fotos do mundo inteiro e da Oceania em 360×740. Todas as etapas do `npm run check` passaram (440 testes; repetidos com menos processos, porque o computador estava sem memória).
- **Commit:** "Digitar: faltantes em ordem alfabética e teste de que todo quiz termina".

### Rodada 315 — Modo estudo: desafio rápido funciona em todas as regiões, e a Austrália abre inteira

- **O que mudou:**
  - O "Desafio rápido" faz três perguntas em todas as regiões, só com países da região (duas em "América do Norte" e "Austrália e Nova Zelândia", que têm dois países).
  - O mapa de "Austrália e Nova Zelândia" abre com os dois países inteiros.
  - As telas de continente, de região e de revisão do dia usam o mesmo cabeçalho azul do resto do app.
- **Por quê:**
  - Em 14 das 22 regiões, o desafio mostrava só "sem capital". Ele procurava a região por um nome que a lista de países não usa. Na Europa Ocidental, sorteava entre 35 países em vez de 9.
  - A Austrália abria cortada ao meio: a conta de largura deixa de fora um país enorme que estica os outros (regra feita para a Rússia), e com dois países sobrava só a Nova Zelândia.
- **Arquivos:** `src/estudo/Estudo.tsx`, `src/components/mapaGeometria.ts`, `src/index.css`, `src/estudo/faixaDaRegiao.test.ts`.
- **Verificação:** dois testes novos (o desafio nas 22 regiões e a largura do mapa) e fotos em 360×740. Todas as etapas do `npm run check` passaram (442 testes; repetidos com um processo só, porque o computador estava sem memória).
- **Commit:** "Modo estudo: desafio em todas as regiões e Austrália inteira no mapa".

### Rodada 316 — Desafio rápido: uma seta só e nova rodada

- **O que mudou:** o desafio rápido do Modo estudo tem só a seta de voltar do cabeçalho. No fim, há o botão "Nova rodada", com outras três perguntas sorteadas. O placar ficou afastado dos botões de cima.
- **Por quê:** apareciam duas setas que faziam a mesma coisa, e, ao terminar, só dava para sair ou treinar os erros.
- **Conferido junto:** os mapas de estudo de América Central, Caribe, América do Norte, Europa Meridional, Ásia Oriental, Ásia Central, África Setentrional, Micronésia, Melanésia e Polinésia abrem com a região na tela.
- **Arquivos:** `src/perguntas/Perguntas.tsx`, `src/estudo/Estudo.tsx`, `src/estudo/Estudo.css`.
- **Verificação:** desafio jogado até o fim e recomeçado em 360×740, com fotos. Todas as etapas do `npm run check` passaram (442 testes).
- **Commit:** "Desafio rápido: uma seta só e nova rodada".

### Rodada 317 — Telas de estados e cidades com o cabeçalho do resto do app

- **O que mudou:**
  - As telas de um país (quizzes de estados), dos grupos, do quiz das cidades, da quantidade de cidades e da escolha do modo têm o cabeçalho azul com a seta dentro. O mapa e os botões subiram.
  - Nessas telas, os botões ocupam a largura toda, como nas outras.
  - O espaço entre o cabeçalho e as grades de botões (Modo treino, Modo estudo) voltou.
- **Por quê:** essas telas tinham uma seta solta e um título cinza, diferente do resto do app. O espaço das grades tinha sumido por engano meu na rodada 315: troquei a regra em vez de somar outra. Esse erro nunca foi publicado.
- **Conferido junto:** nenhum outro quiz mistura as duas listas de nomes de região que deixavam o desafio do estudo vazio.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`, `src/index.css`, `src/telas.test.tsx`.
- **Verificação:** sete telas fotografadas em 360×740. Todas as etapas do `npm run check` passaram (442 testes; dois deles passaram a procurar a seta e o título no cabeçalho novo).
- **Commit:** "Estados e cidades: cabeçalho padrão nas telas de país".

### Rodada 318 — Opção de FPS por código e pendências resolvidas (versão 0.109.0)

- **O que mudou:**
  - Em Configurações > Códigos, digitar "FPS" (maiúsculo, minúsculo ou "Fps") libera a opção "Mostrar FPS" nas Configurações. Ligada, mostra os quadros por segundo no canto de baixo da tela, à esquerda.
  - 660 nomes de animais símbolo e pratos típicos que apareciam em inglês ganharam tradução, quase todos em francês, alemão, italiano, holandês, polonês, romeno, sueco, tcheco, húngaro e indonésio.
  - 27 nomes de estados e uma capital com erro de digitação foram corrigidos em 12 idiomas, como "Tocatins" em húngaro.
  - Textos revisados em português, inglês e espanhol: a contagem regressiva tem um nome só em cada idioma, a Ajuda usa os mesmos nomes do menu, e as três partidas perfeitas viraram "Trinca perfeita" (era "Mão cheia").
  - No modo Digitar, o aviso de erro diz "Esse nome não está neste quiz", e não mais "Nenhuma região", que estava errado nos quizzes de cidades e países. Vale nos 19 idiomas.
  - A pasta temporária `release-novo/` foi apagada; ela não fazia parte do projeto no git.
- **Por quê:** pedido do usuário em 2026-12-24: a opção de FPS e as pendências que não dependem de decisão.
- **O que ficou de fora:** nomes de regiões em português que a fonte só traz em inglês ("Mid-West", "Eastern Visayas"), porque não há autorização para traduzir por conta própria. Em filipino, suaíli, hauçá, iorubá, azeri e uzbeque, só os animais mais conhecidos foram traduzidos.
- **Arquivos:** `src/components/MedidorFps.tsx` (veio de `src/dev/`), `src/components/Codigos.tsx`, `src/config.ts`, `src/App.tsx`, `src/main.tsx`, `src/i18n/*.ts`, `scripts/dados/build-nomes-simbolos.mjs`, `scripts/dados/build-nomes-ptbr.mjs`, `data/fontes/nomes-simbolos-memoria.json`, os três dados gerados, `src/telas.test.tsx` e a versão.
- **Verificação:** teste novo digita o código, liga a opção e vê o medidor; fotos em 360×740. Todas as etapas do `npm run check` passaram (443 testes). As traduções não foram revisadas por falantes nativos.
- **Commit:** "Versão 0.109.0: opção de FPS por código e pendências".

### Rodada 319 — O mapa já está pronto quando a pessoa toca em Jogar

- **O que mudou:** enquanto a pessoa escolhe entre Clicar e Digitar, o app já calcula o mapa do quiz. Ao tocar em Jogar, ele abre bem mais rápido.
- **Por quê:** metade da espera para abrir um mapa grande era esse cálculo, feito só depois do toque.
- **Medida (processador 6 vezes mais lento, 3 aberturas):** Europa de 466–831 ms para 111–196 ms; mundo de 546–972 ms para 209–296 ms. O cálculo não sumiu: ocupa de 0,2 a 0,3 s logo que a tela de escolha aparece, e um toque bem nesse instante espera por ele.
- **O que ficou de fora:** os mapas de estados dos países e os de Mais quizzes não passam por essa tela de escolha e abrem como antes.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/App.tsx`, `src/components/adiantarMapa.test.tsx`.
- **Verificação:** fotos iguais antes e depois, na Europa (clicar) e no mundo (digitar). O teste novo falha sem o ajuste. Todas as etapas do `npm run check` passaram (444 testes). Não testei num celular de verdade.
- **Commit:** "Mapa do quiz calculado durante a escolha do modo".

### Rodada 320 — O mapa de estados também já está pronto (versão 0.109.1)

- **O que mudou:** na tela de um país, com os botões dos quizzes, o app já calcula o mapa de estados. O quiz abre bem mais rápido, inclusive o de um grupo de estados.
- **Por quê:** a rodada 319 fez isso só nos quizzes de países.
- **Medida (processador 6 vezes mais lento, 3 aberturas):** Brasil de 307–598 ms para 101–108 ms; Canadá de 781–830 ms para 148–160 ms. O cálculo ocupa de 0,2 a 0,6 s logo que a tela do país aparece, em pedaços.
- **O que ficou de fora:** o quiz das capitais dos estados, o de cidades e os de Mais quizzes abrem como antes.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`; versão em `package.json`, `package-lock.json`, `README.md` e `android/app/build.gradle` (código 139).
- **Verificação:** fotos do Brasil e do Canadá antes e depois. Todas as etapas do `npm run check` passaram (444 testes). Não testei num celular de verdade. APK e exe gerados depois do commit.
- **Commit:** "Versão 0.109.1: mapa de estados calculado na tela do país".

