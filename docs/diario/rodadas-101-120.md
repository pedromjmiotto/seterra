# Diário: rodadas 101 a 120

### Rodada 101 — Quiz de capitais identificado e nomes trocados de idioma
- **O que mudou:**
  - Ao digitar capitais de estados, o campo vazio diz "Capitais dos estados" (ou regiões, províncias), nos 19 idiomas. Antes dizia só "Digite o nome", e a tela era igual à do quiz de estados.
  - "Compartilhar" nos quizzes de estados, de capitais e de cidades saía sem o nome do quiz. Agora sai, por exemplo, "Chile · Capitais das regiões".
  - O nome do quiz de capitais brasileiras estava trocado entre os idiomas: em português aparecia "Capitales de estados de Brasil"; em espanhol e em inglês, aparecia em português. Corrigi os três.
- **Por quê:** a pessoa não sabia se era para escrever o estado ou a capital, e o texto compartilhado ficava com um buraco.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`, `src/game/TypeGame.tsx`, `src/i18n/pt.ts`, `src/i18n/es.ts`, `src/i18n/en.ts`, `src/telas.test.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 313 testes), com um teste novo do campo. No navegador, em 375x812, vi os quizzes de regiões e de capitais do Chile e o texto compartilhado. O compartilhar das cidades não foi aberto.
- **Commit:** "Quiz de capitais identificado e nomes trocados de idioma".

### Rodada 102 — Textos antigos que sobraram nos idiomas
- **O que mudou:**
  - A Ajuda em inglês e em espanhol ainda explicava as dicas (primeira letra, região), que saíram do jogo em 15/12/2026. Removi o item e a menção na pontuação. Os outros 17 idiomas já estavam certos.
  - Em alemão, "Welches Gebirgszug" virou "Welcher Gebirgszug".
  - Apaguei dos 19 idiomas 13 textos que nada usava: 9 nomes de quizzes que não existem mais e 4 frases antigas.
- **Correção da rodada 101:** o nome "Capitales de estados de Brasil", que corrigi lá, era de um desses quizzes apagados. O erro não aparecia na tela. As outras duas correções daquela rodada valem.
- **Por quê:** a Ajuda prometia algo que o jogo não tem, e texto morto confunde quem for revisar as traduções.
- **Arquivos:** `src/i18n/*.ts`, `src/i18n/titulos.test.ts`.
- **Verificação:** comparei os 19 dicionários por programa e não achei outro texto no idioma errado. Todas as etapas do `npm run check` passaram (59 arquivos, 314 testes), com um teste novo: todo nome de quiz tem quiz, e todo quiz tem nome. Não abri a tela de Ajuda no navegador.
- **Commit:** "Textos antigos removidos dos idiomas".

### Rodada 103 — Cores do mapa explicadas
- **O que mudou:**
  - A Ajuda ganhou o item "Legenda de cores": branco, acertou de primeira; amarelo, acertou depois de errar; vermelho, não acertou. Vale nos 19 idiomas.
  - No fim do modo Clicar, cada item da lista "Itens com erro" tem uma bolinha com a mesma cor que ele tem no mapa.
- **Por quê:** o jogo usava as três cores sem explicar em lugar nenhum.
- **Arquivos:** `src/i18n/*.ts`, `src/game/ClickGame.tsx`, `src/game/ClickGame.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 314 testes). No navegador, em 375x812, joguei com erros e vi o resumo e a Ajuda em português. As frases nos outros 18 idiomas são tradução minha e pedem revisão de falantes nativos. Com as cores para daltonismo, o vermelho do mapa é um laranja escuro, e o texto continua dizendo "vermelho".
- **Commit:** "Cores do mapa explicadas".

### Rodada 104 — Respostas legíveis no tema escuro
- **O que mudou:** nos quizzes de pergunta, a letra da resposta certa (verde) e da errada (vermelha) agora é sempre escura.
- **Por quê:** no tema escuro a letra era clara sobre fundo claro. O contraste era de 1,2 na certa e 1,6 na errada, e o mínimo recomendado é 4,5. Era difícil ler justamente a resposta.
- **Arquivos:** `src/perguntas/Perguntas.css`.
- **Verificação:** medi no navegador, em 375x812 e com o tema escuro forçado, o contraste dos textos no início, treino, Mais quizzes, Vizinhos, desafio, estudo, ajuda, configurações, pesquisa, Clicar, Digitar, fim de jogo e Domínio América. Só essas duas cores estavam ruins, e agora passam, também com as cores para daltonismo. Textos sobre imagem ou degradê e nomes dentro do mapa ficaram fora da medição. Todas as etapas do `npm run check` passaram (59 arquivos, 314 testes).
- **Commit:** "Respostas legíveis no tema escuro".

### Rodada 105 — Contraste alto no tema automático
- **O que mudou:**
  - Com o tema automático e o aparelho no escuro, "Contraste alto" agora deixa as bordas brancas e os textos secundários mais claros.
  - Nesse mesmo caso, o traço das fronteiras no mapa usa a cor do tema escuro. Antes usava a do claro. A diferença é pequena.
- **Por quê:** a opção só funcionava para quem escolhia o tema à mão. No automático com o sistema escuro, que é o padrão do app, ligar não mudava nada.
- **Arquivos:** `src/index.css`, `src/components/GeoMap.css`.
- **Verificação:** medi as cores no navegador nas 12 combinações de sistema (claro, escuro), tema (automático, escuro, claro) e contraste (ligado, desligado). O automático ficou igual ao tema correspondente nas bordas e nos textos, e o tema claro não mudou. Todas as etapas do `npm run check` passaram (59 arquivos, 314 testes).
- **Commit:** "Contraste alto no tema automático".

### Rodada 106 — Quizzes de pergunta só com o teclado
- **O que mudou:**
  - Depois de responder, o foco vai para o botão "Próxima". Basta apertar Enter para seguir.
  - Na pergunta seguinte de escolha, o foco vai para o enunciado, e um Tab chega à primeira opção. Nas de digitar, continua indo para o campo.
  - No fim do jogo, o foco vai para o título.
- **Por quê:** ao responder, o botão escolhido era desligado e o foco se perdia. O Enter não fazia nada, e era preciso procurar "Próxima" com Tab a cada pergunta.
- **Arquivos:** `src/components/focar.ts` (novo), `src/perguntas/Perguntas.tsx`, `src/perguntas/Perguntas.css`, `src/extras/Extras.tsx`, `src/estudo/Estudo.tsx`.
- **Verificação:** no navegador, joguei Vizinhos com Tab, Enter e Espaço, e Capital → país digitando: acertar com Enter não pula a pergunta. Com o mouse, em 375x812, o contorno de foco não aparece e a tela não rola. Não abri na tela o quiz de ordem por população nem a revisão de cidades do estudo, que receberam a mesma mudança, e não testei com leitor de tela. Todas as etapas do `npm run check` passaram.
- **Commit:** "Quizzes de pergunta jogáveis pelo teclado".

### Rodada 107 — Rota pelo teclado e Ordem sem rolar a tela
- **O que mudou:**
  - Em "Rota entre países", a cada passo o foco vai para o caminho percorrido, e um Tab chega ao primeiro vizinho. Ao chegar, vai para "Nova rodada".
  - Em "Ordem por população", as notas de disputa agora ficam depois de "Ordem certa!" e do botão "Próxima".
- **Por quê:** na Rota, o foco se perdia a cada passo. Na Ordem, as notas dos quatro países podiam empurrar o resultado e o botão para fora da tela.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** no navegador, em 375x812, fiz uma rota até o fim, desfiz um passo e comecei outra, conferindo o foco em cada etapa. Joguei uma rodada da Ordem até "Próxima"; os países dessa rodada não tinham nota de disputa, então não vi a nova posição das notas na tela. Todas as etapas do `npm run check` passaram (314 testes).
- **Commit:** "Rota pelo teclado e notas da Ordem depois do botão".

### Rodada 108 — Placar da Ordem por população
- **O que mudou:**
  - Cada rodada vale um acerto, e só quando a ordem inteira sai sem erro. O resultado final é sempre "de 10".
  - Quem erra e depois completa a ordem lê "Certo, mas não de primeira: não conta ponto.", a mesma frase dos outros quizzes.
- **Por quê:** o placar contava cada país tocado. Mostrava "1/10" ao lado de "Acertos: 4", e o resultado final saía de um total que mudava com os erros.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** no navegador, em 375x812, joguei as 10 rodadas errando 3 de propósito: o resultado foi "7 de 10", e a partida nova começou do zero. Vi também as notas de disputa depois do botão, que tinha faltado ver na rodada 107. Todas as etapas do `npm run check` passaram (314 testes).
- **Commit:** "Placar da Ordem por população conta rodadas".

### Rodada 109 — População dos países atualizada
- **O que mudou:**
  - A população de 195 países agora vem do Banco Mundial, toda de 2025. Vaticano, Taiwan e Saara Ocidental não estão nessa fonte e continuam com a Wikidata.
  - A tela Sobre credita o Banco Mundial (CC BY 4.0).
- **Por quê:** os números da Wikidata misturavam anos. A Somália aparecia com 11 milhões (são 19,7), e a Índia, com menos gente que a China. Comparando com 2024, 36 países estavam pelo menos 10% fora. A troca muda a ordem em 260 pares de países, o que afeta as respostas certas de "Ordem por população" e "O que é maior".
- **Arquivos:** `scripts/dados/build-fichas.mjs`, `data/fontes/banco-mundial-populacao.json` (novo), `src/data/fichasPaises.json`, `src/components/Sobre.tsx`, `DATA_SOURCES.md`.
- **Verificação:** comparei a ficha antes e depois: só a população mudou, e nenhum país ficou sem número. Todas as etapas do `npm run check` passaram (314 testes). Não abri os quizzes nem a tela Sobre no navegador.
- **Commit:** "População dos países do Banco Mundial (2025)".

### Rodada 110 — Ordem por população sem quase empates
- **O que mudou:** os quatro países de cada rodada têm pelo menos 10% de diferença de população entre si.
- **Por quê:** o sorteio era livre, e cerca de 15% das rodadas tinham dois países quase empatados. Nesses casos a ordem certa dependia do ano ou da fonte do número. Os quizzes de maior população e maior área já seguiam essa regra.
- **Arquivos:** `src/extras/logica.ts`, `src/extras/Extras.tsx`, `src/extras/logica.test.ts`.
- **Verificação:** teste novo com 500 sorteios. No navegador, joguei 3 rodadas da Ordem e uma pergunta de maior população, e os números de 2025 (rodada 109) aparecem. Todas as etapas do `npm run check` passaram (315 testes).
- **Commit:** "Ordem por população sem quase empates".

### Rodada 111 — Maior área sem respostas discutíveis
- **O que mudou:** no quiz de maior área, os dois países têm pelo menos 15% de diferença (antes, 10%). Saara Ocidental, Marrocos e Chipre saíram desse quiz.
- **Por quê:** comparei as áreas usadas no jogo com as calculadas do desenho do mapa (Natural Earth). Não achei número errado, mas alguns pares davam uma resposta numa fonte e outra na outra. Alemanha e Noruega trocam se Svalbard conta; Tchéquia e Sérvia, se o Kosovo conta. A área dos três países retirados depende de quem conta o território disputado.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`.
- **Verificação:** teste novo com 50 rodadas. Todas as etapas do `npm run check` passaram (316 testes). Não abri o quiz no navegador. Resta um par que as fontes ordenam de forma diferente: Nauru e Tuvalu, ilhas pequenas demais para medir bem no mapa.
- **Commit:** "Maior área sem respostas discutíveis".

### Rodada 112 — Fronteiras conferidas com o mapa
- **O que mudou:**
  - O Sri Lanka, que é uma ilha, não aparece mais como vizinho da Índia em Vizinhos, na Rota, na ficha de estudo nem em "países com mais vizinhos".
  - "Quantos vizinhos" não pergunta mais sobre Brasil, Suriname, França e Espanha. A conta deles muda se a Guiana Francesa ou Gibraltar entra: o jogo dizia 9 para o Brasil, e a conta mais comum é 10.
- **Por quê:** a fonte traz essa fronteira errada, só do lado do Sri Lanka. O erro tinha sido contornado apenas em "quantos vizinhos".
- **Arquivos:** `scripts/dados/build-fichas.mjs`, `scripts/dados/build-paises-idiomas.mjs`, `src/data/fichasPaises.json`, `src/data/paisesIdiomas.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** comparei as 319 fronteiras da ficha com os contornos da Natural Earth. Só duas não aparecem no mapa: a do Sri Lanka, errada, e Djibuti–Somália, certa (o mapa desenha a Somalilândia à parte). Nos dados, só o Sri Lanka mudou. Teste novo garante que toda fronteira vale para os dois lados. Todas as etapas do `npm run check` passaram (317 testes). Não abri os quizzes no navegador.
- **Commit:** "Fronteiras conferidas com o mapa".

### Rodada 113 — Moedas com uma resposta só
- **O que mudou:** o quiz de moedas só pergunta sobre países que têm uma moeda na fonte. Em português, saíram Essuatíni, Palestina e Saara Ocidental; em francês, também o Butão.
- **Por quê:** nos países com várias moedas, o jogo sorteava qualquer uma como certa. A resposta de Essuatíni podia ser o rand sul-africano, em vez do lilangeni.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/entrega.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** comparei as 184 moedas únicas com a Wikidata e nenhuma está errada. Antes disso, conferi os 45 países sem saída para o mar com a fonte e com a costa do mapa: também sem erro. O teste de moedas agora exige a mesma resposta sempre que o país se repete. Todas as etapas do `npm run check` passaram (317 testes). Não abri o quiz no navegador.
- **Commit:** "Moedas com uma resposta só".

### Rodada 114 — Idiomas oficiais confirmados por duas fontes
- **O que mudou:** nos sete quizzes de idioma oficial, só vira resposta o idioma que as duas fontes (mledoze e Wikidata) trazem. O que só uma traz não entra nem como certo nem como errado.
- **Por quê:** a lista usada tinha respostas erradas ou discutíveis. O francês aparecia como oficial no Mali, em Burkina Faso e no Níger, que o tiraram; o russo, no Turcomenistão e no Uzbequistão.
- **Efeito:** nove lugares não aparecem mais em "qual destes idiomas é oficial?", porque as fontes não concordam em nenhum idioma: Áustria, Burkina Faso, Saara Ocidental, Grécia, Mali, Níger, Taiwan, Uruguai e Estados Unidos. Em alguns o motivo é só o jeito de registrar o idioma, como o grego e o alemão da Áustria.
- **Arquivos:** `scripts/dados/baixar-idiomas-oficiais.mjs` (novo), `scripts/dados/build-paises-idiomas.mjs`, `data/fontes/wikidata-idiomas-oficiais.json` (novo), `src/data/paisesIdiomas.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** teste novo joga 30 rodadas de seis desses quizzes e confere que nenhuma pergunta usa idioma duvidoso. Todas as etapas do `npm run check` passaram (318 testes). Não abri os quizzes no navegador. A ficha de estudo ainda mostra a lista antiga de idiomas.
- **Commit:** "Idiomas oficiais confirmados por duas fontes".

### Rodada 115 — Alemão da Áustria e da Suíça
- **O que mudou:**
  - A ficha de estudo da Áustria mostra "alemão", e não mais "Austro-Bavarian German", em inglês. A da Suíça mostra "alemão", e não mais "alemão (Suíça)".
  - Nos quizzes de idioma, o alemão volta a valer para Áustria e Suíça. O grego fica confirmado para a Grécia, e o comoriano, para Comores.
- **Por quê:** a fonte registra o alemão desses dois países como dialeto, e a Wikidata não traz código para o grego e o comoriano. Na rodada 114, isso fez parecer que as fontes discordavam.
- **O que não mudei:** a ficha tem o título "Idiomas", não "Idiomas oficiais". Por isso ela continua com a lista completa, como o francês no Mali e o lingala no Congo.
- **Arquivos:** `scripts/dados/build-paises-idiomas.mjs`, `scripts/dados/build-fichas.mjs`, `src/data/paisesIdiomas.json`, `src/data/fichasPaises.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** na ficha, só Áustria e Suíça mudaram, e vi as duas no navegador. Todas as etapas do `npm run check` passaram (318 testes). Alguns idiomas raros ainda aparecem em inglês na ficha, como "Belizean Creole".
- **Commit:** "Alemão da Áustria e da Suíça".

### Rodada 116 — Nomes dos idiomas na ficha de estudo
- **O que mudou:** a ficha de estudo mostra traduzidos os idiomas que saíam em inglês, como "herero", "língua comoriana" e "crioulo belizenho". Os nomes agora ficam num arquivo do jogo.
- **Por quê:** o jogo pedia os nomes ao navegador, que não traz os idiomas menos comuns.
- **Arquivos:** `scripts/dados/build-nomes-linguas.mjs` (novo), `data/fontes/wikidata-nomes-linguas.json` (novo), `src/data/nomesLinguas.json` (novo, 43 KB), `src/estudo/Estudo.tsx`, `src/extras/lugares.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** vi a ficha da Namíbia, com nove idiomas, no navegador. Teste novo confere que todo idioma da ficha tem nome em português; só o barwe, do Zimbábue, não tem na fonte e fica em inglês. Todas as etapas do `npm run check` passaram (320 testes). Em outros idiomas do jogo, 21 dos 138 nomes ainda faltam em pelo menos um, e lá aparece o inglês.
- **Commit:** "Nomes dos idiomas na ficha de estudo".

### Rodada 117 — Moedas e idiomas nos 19 idiomas do jogo
- **O que mudou:** os nomes de moedas e idiomas dos quizzes e dos cartões de estudo vêm de arquivos do jogo, e não mais do navegador.
- **Por quê:** no navegador, os nomes de idiomas não existem em azerbaijano nem em uzbeque, e o quiz "qual destes idiomas é oficial?" ficava sem perguntas. Em hauçá e iorubá, moedas e idiomas apareciam em português. Os testes não viam isso porque rodam fora do navegador, com a lista completa.
- **Arquivos:** `scripts/dados/build-nomes-linguas.mjs`, `scripts/dados/build-cartoes-paises.mjs` (comentário), `src/data/nomesMoedas.json` (novo, 73 KB), `src/extras/Extras.tsx`, `src/estudo/Estudo.tsx`, `src/extras/entrega.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** no navegador, montei as rodadas de moedas, idiomas e "francês é oficial?" em hauçá, iorubá, azerbaijano, uzbeque e português: todas com 10 perguntas e nomes no idioma certo. Teste novo confere as rodadas de moedas e idiomas nos 19 idiomas. Todas as etapas do `npm run check` passaram (322 testes).
- **Commit:** "Moedas e idiomas nos 19 idiomas do jogo".

### Rodada 118 — Ilhas gregas com quatro opções
- **O que mudou:**
  - O quiz de ilhas gregas voltou a ter quatro opções. Antes, só aparecia a resposta certa. No de ilhas do Caribe, algumas perguntas tinham três opções e agora têm quatro.
  - Lugares minúsculos ganham um círculo vermelho no mapa. Lipsi, por exemplo, não dava para ver. Vale também para ilhas do Pacífico, lagos e penínsulas pequenas.
  - Saíram as duas ilhotas gregas de mesmo nome, Strongyli e Strongili. O quiz fica com 12 ilhas.
- **Por quê:** o jogo tira das opções erradas os lugares a menos de uns 950 km do certo, para não misturar cordilheiras que se sobrepõem. As ilhas gregas ficam todas dentro dessa distância.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`.
- **Verificação:** montei no navegador todos os quizzes de "Mais quizzes" nos 19 idiomas, menos os de tela própria (mapas, rota e ordem) e "Nomear no mapa". Não achei nome vazio, opção repetida nem pergunta sem resposta certa. Vi o quiz de ilhas gregas na tela de celular. Teste novo exige quatro opções nos 12 quizzes de lugar. Todas as etapas do `npm run check` passaram (323 testes).
- **Commit:** "Ilhas gregas com quatro opções".

### Rodada 119 — Mapa maior nos quizzes de membros e vizinhos
- **O que mudou:** nos quizzes "Membros da União Europeia", "Membros do Mercosul" e "Países com fronteira com…", o mapa ocupa 55% da altura da tela. No celular, os países abrem com mais que o dobro do tamanho. Os botões de zoom ficam dentro do mapa.
- **Por quê:** o mapa era uma faixa baixa e deixava metade da tela vazia. Países como Luxemburgo ficavam pequenos demais para o dedo.
- **O que não mudei:** o enquadramento, que continua indo até o polo, como você pediu para os mapas de continente. O mapa da OPEP, que mostra o mundo inteiro, continua igual.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** no navegador, em tamanho de celular, vi os mapas da Alemanha, da União Europeia, do Brasil e da Rússia; acertei a França e errei a Espanha no da Alemanha, e os dois marcaram certo. Vi também o da Alemanha em tela de computador. Todas as etapas do `npm run check` passaram (323 testes). Não testei num celular de verdade.
- **Commit:** "Mapa maior nos quizzes de membros e vizinhos".

### Rodada 120 — Nota de disputa embaixo do botão "Próxima"
- **O que mudou:** nos quizzes de escolha e nos de digitar da tela de perguntas, a nota sobre território em disputa aparece embaixo do botão "Próxima". A nota continua aparecendo nas mesmas perguntas, com o mesmo texto.
- **Por quê:** antes ela vinha em cima e empurrava o botão para baixo, ainda mais em países com várias disputas, como a China. Na Ordem por população isso já estava assim desde a rodada 107.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Perguntas.tsx`.
- **Verificação:** no navegador, em tamanho de celular, joguei "Qual tem maior área" até aparecer a nota do Essequibo: ela ficou embaixo do botão. Não abri os quizzes de bandeiras e capitais, que receberam a mesma troca. Quem usa leitor de tela parte do botão e encontra a nota logo depois; não testei com um leitor. Todas as etapas do `npm run check` passaram (323 testes).
- **Commit:** "Nota de disputa embaixo do botão Próxima".

