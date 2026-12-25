# Diário: rodadas 401 a 420

### Rodada 401 — O mapa aparece antes ao tocar em "Jogar"

- **O que mudou (celular simulado, 6 vezes mais lento, para quem toca sem esperar nada):**
  - Mapa do mundo: 0,32 a 0,41 s; antes, 0,45 a 0,64 s.
  - África: 0,28 s; antes, 0,35 s. Europa: ganho pequeno, dentro da variação da medida.
  - Domínio da Ásia: pausa de cerca de 0,3 s; antes, 0,43 s. Oceania: o mapa aparece 0,1 s antes.
- **Como:** contornos, caixas e centros dos países são projetados ponto a ponto, sem as buscas do D3. A procura de fronteiras compara números em vez de textos.
- **Aparência:** nada muda. Os 1.204 contornos do mundo, da Oceania e do domínio da Ásia saíram idênticos na tela.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/GeoMap.tsx`, `src/components/semCorte.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (480 testes). Dois testes novos: um compara todos os países com o D3, em quatro mapas; o outro confere todas as fronteiras. Não testado num celular de verdade. Fora do site.
- **Commit:** "Mapa do mundo e dos continentes abrem mais rápido".

### Rodada 402 — A bandeira não cobre mais o texto na ficha do país

- **O que mudou, no Modo estudo:**
  - Ao tocar num país, a bandeira ficava por cima do nome, da capital e do começo do texto quando a ficha era comprida. Acontecia em 85 das 198 fichas em 360 × 640, 26 em 360 × 740 e 2 em 412 × 915. Agora, em nenhuma.
  - Bandeiras com contorno, na ficha e nos cartões. Sem ele, a faixa branca da Rússia e da Polônia sumia no fundo branco.
- **Também conferido:** o robô `passeio.mjs` apertou 111 botões, e o toque mais lento levou 0,21 s (celular simulado, 6 vezes mais lento).
- **Arquivos:** `src/estudo/Estudo.css`; robô novo `ferramentas/fichas.mjs`.
- **Verificação:** todas as etapas do `npm run check` passaram (480 testes). As 198 fichas abertas em 360 × 640 e, com a bandeira ampliada, em 360 × 740; antes do contorno, também em 320 × 568, 412 × 915 e 768 × 1024. Fotos. Não testado num celular de verdade. Fora do site.
- **Commit:** "Ficha do país: bandeira não cobre mais o texto".

### Rodada 403 — Modo estudo cabe na tela com a letra para dislexia

- **O que mudou:** com "Letra para dislexia" ligada, um nome comprido alargava a página do Modo estudo (420 px numa tela de 360). A ficha do país saía pela direita, com o texto e o botão de fechar cortados. Agora os cartões ficam um por linha nessa letra, e tudo cabe.
- **Robô novo:** `sobras.mjs` passeia sozinho e aponta texto por cima de texto, cortado ou fora da tela. Conferido com um defeito plantado, que ele achou. Passeios em português, alemão, húngaro, filipino e sueco, com letra grande, e em tablet e computador, não mostraram outro defeito.
- **Alarmes falsos corrigidos no robô:** linhas próximas na Ajuda e a bandeira ampliada atrás do botão de fechar.
- **Arquivos:** `src/estudo/Estudo.css`, `ferramentas/sobras.mjs`.
- **Verificação:** todas as etapas do `npm run check` passaram (480 testes). Os 22 grupos do Modo estudo cabem na tela, em português, alemão e húngaro; as 198 fichas, com a letra para dislexia grande. Não testado num celular de verdade. Fora do site.
- **Commit:** "Modo estudo cabe na tela com a letra para dislexia".

### Rodada 404 — Lista de erros cabe na tela com nomes compridos

- **O que mudou:** no fim da rodada de perguntas, a lista do que a pessoa errou não quebrava palavra comprida. Em alemão, com letra grande, em tela de 320 px, a página chegava a 365 px e os nomes ficavam cortados ("Transantarktisches Gebirge"). Agora cabe. Em tela de até 340 px, o mapinha ao lado ficou menor, para o nome ter espaço.
- **Robô `sobras.mjs`:** agora joga as rodadas de perguntas até o resultado, mede o contraste das letras e o tamanho dos botões, e responde "não" às perguntas de confirmação. Provado com defeitos plantados.
- **Também conferido, sem defeito:** contraste e botões nos temas claro, escuro, alto contraste e daltonismo.
- **"Ponto de vista do mapa":** medido de novo, responde em 0,02 s, com travada de no máximo 0,2 s em três toques seguidos (celular simulado, 6 vezes mais lento). Saiu da lista de pendências.
- **Arquivos:** `src/perguntas/Perguntas.css`, `ferramentas/sobras.mjs`.
- **Verificação:** todas as etapas do `npm run check` passaram (480 testes). Alemão com letra grande em 320 e 360 px, com fotos; passeios em holandês e português depois do conserto. Uma palavra muito longa ("nordamerikanischen") ainda parte em duas linhas em 320 px. Não testado num celular de verdade. Fora do site.
- **Commit:** "Lista de erros cabe na tela com nomes compridos".

### Rodada 405 — "Próxima" sem travada nos quizzes com mapinha

- **O que mudou:** nos quizzes de rios, lagos, mares, golfos e outros com mapinha, o mapa da pergunta seguinte era preparado de uma vez enquanto a pessoa lia, e segurava a tela. Agora é feito em fatias, um país por vez, e o toque passa entre elas. Se a pessoa for mais rápida, o app só termina o que falta.
- **Maior pausa ao tocar em "Próxima"** (celular simulado, 6 vezes mais lento): penínsulas 0,23 → 0,04 s; oceanos 0,19 → 0,05 s; golfos 0,15 → 0,06 s; rios 0,14 → 0,04 s; cordilheiras 0,09 → 0,07 s.
- **Robô `passeio.mjs`:** agora também responde perguntas e mede cada resposta.
- **Medido antes de mudar:** 46 dos 70 jogos de "Mais quizzes". Ainda pesa o primeiro mapa de cada quiz, até 0,17 s (em `fazer.md`).
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/mapaEmFatias.test.ts` (novo), `ferramentas/passeio.mjs`.
- **Verificação:** todas as etapas do `npm run check` passaram (481 testes). 130 mapas de 13 quizzes comparados com os de antes: idênticos. Não testado num celular de verdade. Fora do site.
- **Commit:** "Quizzes com mapinha: Próxima sem travada".

### Rodada 406 — Quizzes com mapinha abrem sem travada

- **O que mudou:** o primeiro mapa desses quizzes também é desenhado em pedaços. Maior travada ao abrir (celular simulado, 6 vezes mais lento): Ilhas do Pacífico 0,18 → 0,03 s; Golfos 0,16 → 0,03 s; Rios 0,11 → 0,04 s; Penínsulas 0,11 → 0,04 s; Oceanos 0,07 → 0,02 s. O mapa aparece entre 0,1 e 0,4 s depois do toque, na mesma simulação; esse tempo não foi comparado com o de antes.
- **Tentado e trocado:** fatias curtas também para o mapa da próxima pergunta. "Próxima" piorou de 0,02 para 0,12 s nos oceanos; voltou a usar o tempo livre do navegador.
- **Robô novo:** `jogos.mjs` mede cada jogo de "Mais quizzes".
- **Medido:** os 26 últimos jogos da lista, que faltavam: nenhum passou de 0,08 s. Os de "fronteira com…" pausam até 0,18 s uma vez, ao abrir; é o mapa grande, já tratado na rodada 398.
- **Arquivos:** `src/extras/Extras.tsx`, `ferramentas/jogos.mjs`.
- **Verificação:** todas as etapas do `npm run check` passaram (481 testes). Em Rios, Ilhas do Pacífico e Nomear no mapa, nenhuma pergunta ficou sem mapa, mesmo tocando rápido, nem ao jogar de novo. Não testado num celular de verdade. Fora do site.
- **Commit:** "Quizzes com mapinha abrem sem travada".

### Rodada 407 — Mapinhas mostram onde o lugar fica

- **O que mudou:**
  - 19 lugares no meio de um país enorme apareciam num quadrado verde quase liso, sem costa nem fronteira: não dava para saber onde ficavam. Agora abrem mais longe. São os lagos Yellowstone, Grande Salgado, Tahoe, Powell, Eyre, Torrens, Reindeer, Manitoba, Winnipegosis, Chingai, Poyang e Bosten; Black Hills, Montanhas Azuis, Deserto de Gibson, Golfo de Mannar e os rios São Francisco, Tunguska Inferior e Vilyuy.
  - "Nomear no mapa": Maurício mostra Madagascar, e a Islândia, a Groenlândia, a Escócia e a Noruega.
  - Maldivas, Seicheles e outros países de ilhotas pareciam um círculo vazio, porque o contorno branco as cobria. Agora as ilhas aparecem em vermelho.
- **Como foi achado:** medido o mapinha de todos os rios, lagos, serras, mares, ilhas e países (926). Nenhum lugar sai cortado, fora os oceanos.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/referencia.test.ts` (novo).
- **Verificação:** todas as etapas do `npm run check` passaram (482 testes). Fotos de antes e depois. Lagos, rios e cordilheiras continuam sem travar. Não testado num celular de verdade. Fora do site.
- **Commit:** "Mapinhas mostram onde o lugar fica".

### Rodada 408 — Mares e golfos com a costa certa

- **O que mudou:**
  - Mares e golfos são desenhados por baixo da terra. O contorno deles na fonte é grosseiro e cobria pedaços da costa e ilhas.
  - Oceano Antártico: era um risco no pé do mapa do mundo; agora é visto do polo, em volta da Antártida.
  - O círculo de destaque vale também para lugares um pouco maiores (até 10 px, antes 8), como Mar Morto, Lago Chade, Dominica e Terra do Rei Eduardo VII.
- **Conferido em fotos, sem precisar mudar:** os países de "Nomear no mapa", as ilhas gregas, do Caribe, do Pacífico e da Indonésia, os lagos e as penínsulas. No Havaí, as ilhas coladas nunca saem juntas nas alternativas.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (482 testes). Fotos de todos os mares e golfos antes e depois. Não testado num celular de verdade. Fora do site.
- **Commit:** "Mares e golfos com a costa certa".

### Rodada 409 — Países pequenos com contorno de verdade

- **O que mudou:** no quiz "Contorno do país", 50 países pequenos ganharam o desenho detalhado. Antes eram figuras de poucos lados: Barbados tinha 9 pontos e agora tem mais de 30; Malta, Singapura, Santa Lúcia e Andorra também melhoraram. Mônaco, Nauru e Vaticano continuam simples, porque a fonte não traz mais detalhe.
- **Conferido, sem precisar mudar:** os mapas dos 22 grupos do Modo estudo em 360 px. Só pontinhas de Kiribati e Palau encostam na borda.
- **Arquivos:** `scripts/dados/build-contornos.mjs`, `src/data/contornos.json`, `src/data/geo.ts`, `src/App.tsx`, `src/perguntas/contorno.test.tsx`.
- **Verificação:** todas as etapas do `npm run check`; teste novo compara posição e tamanho com o mapa (pegou a Austrália trocada pelas Ilhas Ashmore, corrigido). Não testado num celular de verdade.
- **Commit:** "Países pequenos com contorno de verdade".

### Rodada 410 — Ilhas com contorno detalhado nos mapas

- **O que mudou:** ao aproximar o mapa, 52 países e territórios que são ilhas mostram a costa de verdade. Antes, Barbados, Malta e Santa Lúcia eram figuras de poucos lados. De longe, o mapa é o mesmo de antes.
- **Arquivos:** `scripts/dados/build-contornos.mjs`, `src/data/contornosIlhas.json`, `src/data/contornos.json`, `src/data/geo.ts`, `src/perguntas/contorno.test.tsx`.
- **Verificação:** todas as etapas do `npm run check` (485 testes). Fotos antes e depois de Barbados, Santa Lúcia, Antígua, Jamaica e Malta. Pinça e arrasto no celular simulado lento: mesma velocidade. Enquadramento de Mundo, Oceania, Ásia e África igual. Não testado num celular de verdade.
- **Versão:** 0.109.14, com APK e exe. Fora do site.
- **Commit:** "Ilhas com contorno detalhado nos mapas".

### Rodada 411 — Desafio diário: correções do print do usuário

- **O que mudou:**
  - Tocar num número ou texto não seleciona mais nada nem abre a busca do Google. Vale para o app inteiro no celular; os campos de digitar seguem normais.
  - A barra do topo do celular tem a cor do fundo do app, no claro e no escuro. Era azul forte em qualquer tema.
  - O calendário usa a largura da tela (237 para até 352 px), com as setas nas pontas. A do próximo mês apaga no mês atual.
  - "Dia feito" virou uma legenda discreta: brilhando logo acima de "Começar desafio", parecia um botão e parecia falar de hoje.
  - Android: com o celular no tema escuro, a barra de baixo segue o fundo do app. Só vale com o próximo APK.
- **Por quê:** print do usuário no celular, em 2026-12-25.
- **Arquivos:** `src/index.css`, `src/config.ts`, `index.html`, `src/diario/Diario.tsx`, `src/diario/Diario.css`, `android/app/src/main/res/values-night/colors.xml`.
- **Verificação:** todas as etapas do `npm run check` (485 testes); fotos em 320, 360 e 411 px; `sobras.mjs`, 350 jogadas, 0 achados. A barra de baixo e a busca do Google não foram conferidas num celular de verdade.
- **Commit:** "Desafio diário: toque não abre a busca, barra do topo e calendário".

### Rodada 412 — Foguinho, ícones dos continentes, revisão e bandeiras de estados

- **O que mudou:**
  - Desafio diário: no lugar da legenda "Dia feito", um foguinho com os dias seguidos. Sem sequência, ele fica apagado, com 0. O da tela inicial é o mesmo desenho.
  - Continentes com o contorno deles no lugar de castelo, leão e palmeira, no Modo estudo e no Modo domínio. Nas sub-regiões, só a parte estudada fica acesa.
  - Modo estudo: cada cartão tem uma barra do progresso (verde dominado, amarelo aprendendo). A Revisão do dia vem primeiro quando há o que revisar.
  - Revisão do dia: separada em Bandeiras, Capitais e Cidades, de 10 em 10, as mais atrasadas primeiro. Antes, era uma fila única de países e capitais misturados (81 itens no celular do usuário).
  - Bandeiras > Estados: lista de países por continente, e o quiz só com as bandeiras do país. Antes, abria um quiz aleatório.
  - Configurações: o idioma deixou de ser uma caixa cinza de letra miúda, a linha de duas linhas ganhou respiro e o tema começa com maiúscula.
- **Por quê:** pedidos e prints do usuário, em 2026-12-25.
- **Arquivos:** `src/diario/`, `src/estudo/`, `src/extras/Extras.tsx`, `src/App.tsx`, `src/dominio/DominioAmerica.tsx`, `src/components/IconeContinente.tsx`, `src/components/IconesInicio.tsx`, `src/game/leitner.ts`, `src/index.css`, `src/i18n/`, `scripts/dados/build-icones-continentes.mjs`.
- **Verificação:** todas as etapas do `npm run check` (487 testes); fotos em 411 px, claro e escuro; uma revisão de 14 itens jogada: 10 respondidos, sobraram os 4 mais novos. Não testado num celular de verdade nem visto nos outros idiomas.
- **Commit:** "Foguinho, ícones dos continentes, revisão e bandeiras de estados".

### Rodada 413 — Telas novas conferidas nos 19 idiomas

- **O que mudou:**
  - Tela inicial: o texto não encosta mais na borda dos botões; em alemão com letra larga e grande, "Tagesherausforderung" quebra em vez de sair do botão (382 px num espaço de 334).
  - Desafio diário: em suaíli e iorubá, os dias da semana não ficam mais um por cima do outro com a letra larga, nem passam da coluna em 320 px.
  - Modo estudo: o número não se separa da palavra na quebra de linha ("0 / maîtrisé").
  - Bandeiras > Estados: nome de país em duas linhas alinhado à esquerda, como os outros.
- **Por quê:** a rodada 412 só tinha sido vista em português.
- **Arquivos:** `src/index.css`, `src/diario/Diario.css`, `src/estudo/Estudo.tsx`.
- **Verificação:** sete telas medidas nos 19 idiomas, em 320 × 568 e em 360 × 740 com letra larga e grande: de 9 textos cortados para 0 (em 320, os ajustes finais foram remedidos em suaíli, iorubá, alemão, francês e português). Todas as etapas do `npm run check` (487 testes). Não testado num celular de verdade.
- **Commit:** "Telas novas conferidas nos 19 idiomas".

### Rodada 414 — Contorno do continente em todas as listas

- **O que mudou:**
  - Mapas, Mundo, listas de sub-regiões, Bandeiras, Capitais, escolha do modo e Estatísticas mostram o contorno do continente. Antes, era o mesmo globo para todos ou nenhum ícone.
  - Em sub-região, só a parte do quiz fica acesa: "África (do centro ao norte)" se entende sem ler.
  - Os nomes dessas listas começam na mesma coluna, em vez de centralizados.
- **Por quê:** o usuário pediu os contornos no Modo estudo; as outras listas de continentes ficaram diferentes dele.
- **Arquivos:** `src/components/icones.ts`, `src/perguntas/GruposRegiao.tsx`, `src/App.tsx`, `src/index.css`, `src/estatisticas/`, `scripts/dados/build-icones-continentes.mjs`, `src/data/iconesContinentes.json`.
- **Verificação:** fotos em 411 × 820 (claro e escuro) e em 320 × 568 com letra grande. O arquivo principal cresceu 0,1% (732,3 para 733,0 KB compactado). Teste novo: todo quiz de continente e sub-região tem contorno. Todas as etapas do `npm run check` (488 testes). Não testado num celular de verdade.
- **Commit:** "Contorno do continente em todas as listas".

### Rodada 415 — Botão "Próxima" e revisão de cidades

- **O que mudou:**
  - "Próxima" virou um botão verde na largura da tela, em bandeiras, capitais, "Mais quizzes" e revisão. Era pequeno e com a mesma cara dos outros, sendo o único passo depois de responder.
  - Revisão de cidades: mesma cara das outras perguntas (centralizada, com placar de acertos e dica no campo). Era a única tela alinhada à esquerda e sem placar.
  - Configurações: "Importar progresso" ganhou a seta que as linhas vizinhas já tinham.
- **Por quê:** 14 telas fotografadas em 411 × 820, à procura de defeitos como os do print do usuário.
- **Arquivos:** `src/perguntas/Perguntas.tsx`, `src/extras/Extras.tsx`, `src/estudo/Estudo.tsx`, `src/App.tsx`, `src/index.css`.
- **Verificação:** revisão de duas cidades jogada até o fim em 320 × 568, com um acerto e um erro: placar certo em cada passo. `sobras.mjs`, 181 jogadas, 0 achados. Todas as etapas do `npm run check` (488 testes). Não testado num celular de verdade.
- **Commit:** "Botão Próxima e revisão de cidades".

### Rodada 416 — Versão 0.110.0 e medição dos mapas de estados

- **O que mudou:** nada nos mapas. A versão 0.110.0 junta as rodadas 410 a 415: ilhas detalhadas, foguinho, ícones dos continentes, revisão por partes, bandeiras de estados por país e botão "Próxima".
- **Medição:** mapas de estados de 193 países em 360 × 740. Quase todos usam pelo menos 88% da largura ou da altura livre; os que passam da borda têm ilhas distantes (Svalbard, Páscoa, Coco, Príncipe Eduardo). Não havia o que corrigir.
- **Por quê:** o usuário pediu para lançar a versão nova (2026-12-25).
- **Verificação:** todas as etapas do `npm run check` (488 testes). Não testado num celular de verdade.
- **Commit:** "Versão 0.110.0".

### Rodada 417 — Mapa que não trava ao aproximar e nome local desligado

- **O que mudou:** aproximar e arrastar os mapas com vizinhos (continentes e estados) pede bem menos trabalho do celular. O nome na língua do país só aparece com a opção nova de Ajustes. O APK volta a ser gerado: o comentário das cores do tema escuro tinha "--" e parava a montagem.
- **Por quê:** o usuário relatou de 5 a 27 FPS no quiz das Américas, com fotos, e disse que nomes como "Paraguai · República del Paraguay" ocupam espaço demais.
- **Causa:** os vizinhos eram um desenho único do tamanho do mundo; o navegador repintava o traço de tudo a cada movimento, mesmo fora da tela. Agora é um desenho por vizinho. O piscar do país revelado foi testado e não pesa.
- **Medição (pintura por gesto, em ms, sem placa de vídeo, tela de 1080 px):**

| Mapa | Pinça | Arraste | Afastar |
|---|---|---|---|
| Américas | 319 → 13 | 364 → 19 | 614 → 51 |
| Europa | 307 → 54 | 350 → 77 | 697 → 341 |
| Estados da Noruega | 310 → 55 | 358 → 82 | 679 → 318 |
| Américas, mapa realista | 316 → 26 | 388 → 35 | 622 → 113 |

- **Arquivos:** `src/components/GeoMap.tsx`, `rotulos.ts`, `nomeLocal.test.tsx`, `src/config.ts`, `src/App.tsx`, `src/i18n/`, `android/app/src/main/res/values-night/colors.xml`.
- **Verificação:** todas as etapas do `npm run check` (490 testes); fotos antes e depois iguais em três mapas. O FPS baixo não se repete no computador: falta o usuário confirmar no celular. As 17 traduções da opção, fora pt e en, estão por revisar.
- **Commit:** "Mapa que não trava ao aproximar e nome local desligado".

### Rodada 418 — Gestos seguidos sem redesenhar o mapa a cada um

- **O que mudou:** quem aproxima e arrasta várias vezes seguidas não espera mais o mapa ser redesenhado entre um gesto e outro. O redesenho vem 150 ms depois do último; num toque simples, vem na hora. O traço dos vizinhos tem ponta reta, e não redonda, o que pinta mais rápido.
- **Por quê:** o usuário relatou travadas em zoom rápido (2026-12-25).
- **Medição (pintura em ms, sem placa de vídeo):** oito gestos seguidos, 299 → 45 na Europa e 308 → 55 na África; afastar, 273 → 166 e 364 → 225.
- **Arquivos:** `src/components/GeoMap.tsx`, `GeoMap.css`, `ferramentas/gestos.mjs`.
- **Verificação:** todas as etapas do `npm run check` (490 testes). Toque 20 ms depois de um gesto: 16 de 16 no país certo, nas Américas e no mundo. Sem mar falso nas fotos dos dois. Não testado num celular de verdade.
- **Commit:** "Gestos seguidos sem redesenhar o mapa a cada um".

### Rodada 419 — Quiz abre rápido de novo, sem perder a leveza dos gestos

- **O que mudou:** os vizinhos ficam juntos por quadrado do mapa, em vez de um desenho por país. A rodada 417 tinha deixado a abertura do quiz mais lenta, sem ninguém notar; a versão do site não chegou a ter esse atraso.
- **Medição (maior travada ao tocar em Jogar, celular 6 vezes mais lento, mediana de 6):** Américas 67 ms no site, 103 na 418, 71 agora; Europa 65, 99 e 66. Desenhos no mapa das Américas: 172, 984 e 340. A pintura dos gestos ficou quase igual à da 418.
- **Resposta ao toque:** cerca de 20 ms nas duas versões; não piorou. Guardar os vizinhos prontos entre respostas não deu ganho e foi desfeito.
- **Arquivos:** `src/components/GeoMap.tsx`, `nomeLocal.test.tsx`.
- **Verificação:** todas as etapas do `npm run check` (490 testes); fotos da África (comum e realista), Noruega e Europa. Não testado num celular de verdade.
- **Commit:** "Quiz abre rápido de novo, sem perder a leveza dos gestos".

### Rodada 420 — Versão 0.111.0, APK e exe

- **O que mudou:** a versão 0.111.0 junta as rodadas 417 a 419: mapa leve ao aproximar e arrastar, gestos seguidos sem espera e nome na língua do país desligado de início. O gerador do APK desmarca sozinho as pastas que o OneDrive deixa como somente leitura; elas pararam a montagem da 0.110.0.
- **Por quê:** APK e exe saem a cada 10 rodadas.
- **Arquivos:** `scripts/release/gerar-apk.sh`, números de versão.
- **Verificação:** todas as etapas do `npm run check` (490 testes). O APK tem a versão 0.111.0 (código 154) e a assinatura certa; o exe abriu e entrou num quiz. O APK não foi instalado num celular. Fora do site.
- **Commit:** "Versão 0.111.0, APK e exe".
