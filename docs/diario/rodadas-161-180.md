# Diário: rodadas 161 a 180

### Rodada 161 — Quizzes de vulcões só com vulcões conhecidos
- **O que mudou:** os dois quizzes de vulcões perguntam só os que têm artigo em 20 ou mais Wikipédias: 211 de 396, sendo 44 ativos. O título "Vulcões (todos)" virou "Vulcões" nos 19 idiomas.
- **Por quê:** apareciam vulcões que quase ninguém conhece, como "Ayelu" e "Traitor's Head".
- **Por que 20 e não 30:** com o corte dos lagos sobrariam só 29 vulcões ativos.
- **O que ficou de fora:** os pouco conhecidos continuam no arquivo, para evitar opção errada que tenha um vulcão de mesmo nome. As ilhas gregas também têm nomes obscuros, mas não têm código da Wikidata.
- **Arquivos:** `scripts/dados/build-nomes-vulcoes.mjs`, `data/fontes/wikidata-fama.json`, `src/data/vulcoes.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `src/i18n/*.ts`.
- **Verificação:** joguei uma rodada de cada quiz em português, em 360 px. Todas as etapas do `npm run check` passaram (357 testes, um novo). Depois mudei só o título e repeti lint, testes e build; o título novo não foi visto na tela.
- **Commit:** "Quizzes de vulcões só com vulcões conhecidos".

### Rodada 162 — Ilhas gregas famosas
- **O que mudou:** o quiz de ilhas gregas passou de 14 para 35 ilhas, agora as conhecidas: Creta, Rodes, Corfu, Santorini, Míconos, Samos. Os nomes têm tradução nos idiomas em que a fonte traz. O mapa abre três vezes mais perto, e dá para reconhecer a ilha pela posição no Egeu.
- **Por quê:** a lista antiga tinha ilhotas como "Prote" e "Dia" e não tinha Corfu nem Santorini. O mapa mostrava da Itália ao Iraque, com a ilha do tamanho de um ponto.
- **O que ficou de fora:** Delos e Kastellorizo são conhecidas, mas não têm contorno na Natural Earth.
- **Arquivos:** `scripts/dados/build-ilhas-gregas.mjs`, `data/fontes/wikidata-ilhas-gregas.json`, `src/data/ilhasGregas.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts`, `src/extras/entrega.test.ts`.
- **Verificação:** joguei duas rodadas em português, em 360 px, e vi 10 mapas com a escala nova. Outros idiomas não foram vistos na tela. Todas as etapas do `npm run check` passaram (358 testes, um novo). Antes disso falhou um teste de idiomas que dependia de sorteio; o jogo estava certo, e corrigi o teste.
- **Commit:** "Quiz de ilhas gregas com as ilhas famosas e mapa mais perto".

### Rodada 163 — Canais conhecidos, e o Canadá de volta
- **O que mudou:** o quiz de canais artificiais tem agora 44 canais conhecidos. Saíram 30, quase todos regionais e a maioria francesa. Entraram 19, como o Grande Canal de Veneza, o Canal Alberto e o Canal Welland. O Canadá voltou a aparecer no quiz.
- **Por quê:** a seleção antiga só aceitava nomes começando com "Canal ". Por isso trazia muitos canais franceses pequenos e deixava de fora canais conhecidos que a fonte traz em inglês.
- **Erro achado no caminho:** a regra que evita perguntas com o país no nome confundia "Canal" com "Canadá". Nenhum canal do Canadá era perguntado.
- **O que ficou de fora:** o Canal da Crimeia do Norte, por estar em território em disputa. O Canal de Augustów, que cruza a fronteira, tem a Bielorrússia como resposta; a Polônia nunca aparece como opção errada.
- **Arquivos:** `scripts/dados/build-lote3.mjs`, `scripts/dados/build-nomes-vias.mjs`, `scripts/dados/nome-wikidata.mjs`, `data/fontes/wikidata-lote3/nomes-vias.json`, `src/data/lote3.json`, `src/data/nomesVias.json`, `src/extras/entrega.ts`, `src/extras/Extras.tsx` e testes.
- **Verificação:** joguei cinco rodadas em português, em 360 px. Outros idiomas não foram vistos na tela. Todas as etapas do `npm run check` passaram (358 testes).
- **Commit:** "Quiz de canais só com canais conhecidos, e o Canadá de volta".

### Rodada 164 — Nomes comuns de países em inglês e espanhol
- **O que mudou:** quem joga em inglês agora vê "Syria", "Laos", "Russia" e "Taiwan" no lugar de "Syrian Arab Republic", "Lao People's Democratic Republic", "Russian Federation" e "Taiwan, Province of China". Em espanhol, "Corea del Sur" e "Ciudad del Vaticano" no lugar de "República de Corea" e "Santa Sede". São 14 países em inglês e 12 em espanhol. No modo digitar valem o nome comum e o oficial.
- **Por quê:** os nomes oficiais eram longos e confusos. Em inglês, digitar "Syria" ou "Laos" não estava entre as respostas aceitas.
- **Também corrigido:** a Estátua da Liberdade sumia do quiz em italiano e holandês, porque "Statua" começa como "Stati Uniti". E o árabe da Síria, que nunca era perguntado, voltou.
- **O que ficou de fora:** "United States of America" e "State of Palestine" continuam como estavam.
- **Arquivos:** `scripts/dados/build-nomes-paises.mjs`, `src/data/nomesPaisesCldr.json`, `src/data/nomesAceitos.json`, `src/data/nomesPaises.ts`, `src/data/aliases.ts`, `src/extras/entrega.ts` e testes.
- **Verificação:** joguei 12 rodadas do quiz de vizinhos em cada um dos dois idiomas e conferi os nomes. O modo digitar foi conferido por teste automático, não na tela. Todas as etapas do `npm run check` passaram (359 testes, um novo).
- **Commit:** "Nomes comuns de países em inglês e espanhol".

### Rodada 165 — Ajuda, Buscar e Ajustes dentro do cabeçalho
- **O que mudou:** na tela inicial, os três botões do topo ficaram dentro do cabeçalho azul, cada um com o ícone e o nome juntos. O nome também é clicável agora. Em idiomas de palavras longas, o título desce uma linha para caber tudo.
- **Por quê:** no celular, o nome do botão de ajustes saía da borda ("Einstellungen", em alemão, ficava pela metade). No computador e no exe, os três nomes ficavam brancos sobre fundo claro, sem dar para ler.
- **Arquivos:** `src/App.tsx`, `src/index.css`.
- **Verificação:** medi os 19 idiomas em 320 e 360 px, e nenhum passa da borda. Vi a tela em português (320, 360 e 1280 px) e em alemão (360 px), e abri as três telas pelos botões. Todas as etapas do `npm run check` passaram (359 testes).
- **Commit:** "Ajuda, Buscar e Ajustes dentro do cabeçalho".

### Rodada 166 — Regiões do modo estudo no idioma do app
- **O que mudou:** os nomes de continentes e sub-regiões agora aparecem no idioma escolhido. Antes, "América", "África Setentrional", "Caribe", "América do Norte e Central" e outros saíam em português nos 18 outros idiomas.
- **Por quê:** quem joga em alemão via "América do Norte e Central · Länder" no meio da tela.
- **O que ficou de fora:** o quiz "América do Sul e Caribe" aparece como "Südamerika + Karibik", juntando dois nomes que o app já tinha, porque a fonte não traz esse grupo.
- **Erro meu, já corrigido:** gravei o script novo por cima de `build-nomes-regioes.mjs`, que já existia e cuida dos nomes de estados. Restaurei o original pelo git antes do commit, e o novo ficou com outro nome.
- **Arquivos:** `scripts/dados/build-regioes-estudo.mjs`, `src/data/nomesRegioes.json`, `src/data/nomesRegioes.ts`, `src/data/nomesRegioes.test.ts`, `src/App.tsx`, `src/estudo/Estudo.tsx`, `DATA_SOURCES.md`.
- **Verificação:** um teste novo confere os 18 idiomas. Na tela, vi os mapas e quatro continentes do modo estudo em alemão. Todas as etapas do `npm run check` passaram.
- **Commit:** "Regiões do modo estudo no idioma do app".

### Rodada 167 — Seta de voltar do Desafio diário no computador
- **O que mudou:** a seta de voltar do Desafio diário fica dentro do cabeçalho, e o cabeçalho tem a mesma largura das outras telas. O título continua no centro.
- **Por quê:** no computador e no exe, a seta aparecia solta no canto da janela, branca sobre fundo claro, quase invisível.
- **Arquivos:** `src/diario/Diario.tsx`, `src/diario/Diario.css`.
- **Verificação:** vi a tela em 1280 e 360 px em português, medi os títulos em alemão, inglês, francês e filipino em 360 px, e a seta volta para o início. Todas as etapas do `npm run check` passaram (361 testes).
- **Commit:** "Seta de voltar do Desafio diário dentro do cabeçalho".

### Rodada 168 — "Mais quizzes" em colunas no computador
- **O que mudou:** a lista de "Mais quizzes" aparece em três colunas no computador e em duas no tablet. O botão Jogar ficou com a mesma largura dos botões de modo. No celular, nada mudou.
- **Por quê:** os 68 quizzes ficavam numa coluna só, e era preciso rolar quase seis telas. A altura da página caiu de 4.143 para 1.753 px.
- **O que ficou de fora:** no mapa da Europa no computador, a barra da pergunta cobre o sul do continente. Fica para a próxima rodada.
- **Arquivos:** `src/extras/Extras.tsx`, `src/index.css`.
- **Verificação:** vi a lista em 1280, 768 e 360 px em português, sem nome cortado. Todas as etapas do `npm run check` passaram (361 testes).
- **Commit:** "Mais quizzes em colunas no computador".

### Rodada 169 — Sul da Europa visível ao abrir o mapa
- **O que mudou:** os mapas de continente abrem um pouco mais para cima. Na Europa, Malta, Creta e o sul da Grécia aparecem acima da barra com o nome do país.
- **Por quê:** o mapa era centrado na latitude média, mas a projeção achata o desenho perto do polo. O meio da latitude não é o meio do desenho, e tudo abria cerca de 46 px mais para baixo numa tela de computador.
- **O que não mudou:** o tamanho do desenho e a abertura até o polo, que você pediu.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** medi os seis mapas de "Mapas" em 1280 × 720, e nenhum abre com país escondido, fora territórios distantes, como a Guiana Francesa. Vi a Europa também em 360 × 780. Não conferi sub-regiões, estados e "Mais quizzes". Todas as etapas do `npm run check` passaram (361 testes).
- **Commit:** "Mapa de continente centrado no desenho".

### Rodada 170 — Mapa maior nos quizzes de tocar, e versão 0.94.0
- **O que mudou:** em "Membros da OPEP", "Membros da União Europeia", "Países com fronteira com a Alemanha" e parecidos, o mapa ficou maior no computador: de 640 para 780 px de largura numa tela de 1280 × 720, e 976 px numa tela grande. No celular, nada mudou. A versão subiu para 0.94.0, com APK e exe.
- **Por quê:** o mapa usava metade da tela, e país pequeno era difícil de clicar.
- **Conferido também:** os 16 mapas de continente e sub-região das Américas, Europa, África e Ásia, depois da correção da rodada 169. Só territórios distantes, como a Guiana Francesa, abrem fora da tela.
- **Arquivos:** `src/perguntas/Perguntas.css`, `package.json`, `package-lock.json`, `android/app/build.gradle`, `README.md`.
- **Verificação:** vi os mapas da OPEP e da União Europeia em 1280 × 720, medi o da União Europeia em 768 × 1024 e o da OPEP em 1920 × 1000, sem barra de rolagem. Todas as etapas do `npm run check` passaram (361 testes).
- **Commit:** "Mapa maior nos quizzes de tocar (0.94.0)".

### Rodada 171 — Mapa do modo estudo cabe na tela do computador
- **O que mudou:** o mapa de cada região do modo estudo tem, no computador, a altura que sobra embaixo do título e dos botões. Também ganhou um espaço até os botões, que antes encostavam nele, inclusive no celular.
- **Por quê:** o mapa era um quadrado de 976 px, maior que a tela. Em "Europa Meridional", os países estudados ficavam cortados embaixo, e era preciso rolar para ver.
- **O que ficou de fora:** na América do Norte, o extremo norte do Canadá abre cortado, como já acontecia. Dá para arrastar.
- **Arquivos:** `src/estudo/Estudo.css`.
- **Verificação:** medi as 22 regiões em 1280 × 720, vi três delas na tela e medi "Europa Meridional" em 360 × 780. Todas as etapas do `npm run check` passaram (361 testes).
- **Commit:** "Mapa do modo estudo cabe na tela do computador".

### Rodada 172 — Mapa mais perto dos lugares pequenos
- **O que mudou:** nos quizzes que marcam um lugar em vermelho no mapa, os lugares pequenos aparecem até 1,7 vez maiores. Vale para lagos, ilhas do Caribe e da Indonésia, penínsulas, golfos e cordilheiras.
- **Por quê:** lugares como o Mar Morto e o Lago Léman quase sumiam. Entre os lagos conhecidos, os que tinham menos de 8 unidades num mapa de 300 de largura caíram de 22 para 6, e esses 6 têm um círculo em volta.
- **O que ficou de fora:** as ilhas do Pacífico continuam com o mapa aberto, porque de perto só se via mar. O mapa do Lago Grande Salgado agora mostra quase só terra dos Estados Unidos, com pouca referência em volta.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** medi todos os lugares desses quizzes e o que aparece em volta deles, e vi 15 mapas de lagos e ilhas da Indonésia na tela. Todas as etapas do `npm run check` passaram (361 testes).
- **Commit:** "Mapa mais perto dos lugares pequenos".

### Rodada 173 — Revisão de cidades sem pergunta impossível
- **O que mudou:** as cidades jogadas em "Regiões pequenas" são guardadas para a revisão com o estado de origem. A revisão de cidades mostra o país ao lado do número da pergunta e, depois da resposta, as notas de território em disputa.
- **Por quê:** essas cidades eram guardadas com um código que não é de nenhum estado. Na revisão, a pergunta "Em qual estado fica…?" não aceitava resposta nenhuma e mostrava a resposta vazia. As notas de disputa faltavam só nessa tela de perguntas do modo estudo.
- **O que ficou de fora:** cidades de "Regiões pequenas" jogadas antes desta rodada saem da revisão, porque não dá para saber o estado delas só pelo código; voltam quando forem jogadas de novo. As cidades e os estados do Modo domínio continuam sem nota de disputa durante o jogo.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`, `src/estudo/Estudo.tsx`, `src/game/revisao.ts`, `src/game/revisao.test.ts`.
- **Verificação:** na tela, revisei uma cidade da Índia e joguei três cidades de "Regiões pequenas" de Liechtenstein, duas com nome repetido. Todas as etapas do `npm run check` passaram (362 testes, 1 novo).
- **Commit:** "Revisão de cidades sem pergunta impossível".

### Rodada 174 — Notas de disputa no Modo domínio
- **O que mudou:** os quizzes de estados, capitais e cidades de um país com território em disputa mostram a nota dele no canto do mapa, como já acontecia nos quizzes de países. No modo de clicar, ela aparece depois da primeira resposta; no de digitar, só no fim.
- **Por quê:** a regra do projeto pede a nota nas perguntas sobre países em disputa, e o Modo domínio não mostrava nenhuma. No modo de digitar ela espera o fim porque às vezes cita uma resposta, como "Arunachal Pradesh".
- **O que ficou de fora:** a nota é do país inteiro, não de cada estado.
- **Arquivos:** `src/game/ClickGame.tsx`, `src/game/TypeGame.tsx`, `src/dominio/DominioAmerica.tsx`.
- **Verificação:** joguei o quiz das regiões da Ucrânia nos dois modos em 1280 × 720, e vi a nota aberta em 360 × 780 no modo de clicar. Não abri na tela os quizzes de capitais e de cidades, que usam os mesmos componentes. Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Notas de disputa no Modo domínio".

### Rodada 175 — Lista de erros nos quizzes de tocar e de ordem
- **O que mudou:** no fim dos quizzes de tocar no mapa (membros da União Europeia, do Mercosul e da OPEP, e fronteiras de cinco países), os países errados aparecem numa lista e em vermelho no mapa. No fim de "Ordem por população", aparece a ordem certa de cada rodada em que houve erro.
- **Por quê:** os outros quizzes de perguntas já mostravam os erros no fim, e nesses a pessoa só via quantos acertou.
- **O que ficou de fora:** "Rota entre países" não tem resposta errada, só um mínimo de passos, e continua igual.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** joguei até o fim o quiz da OPEP e o de ordem em 360 × 780, e conferi que "Nova rodada" limpa a lista no da OPEP. Antes, medi os mapas de estados de mais de 90 países no celular, e nenhum precisou de correção. Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Lista de erros nos quizzes de tocar e de ordem".

### Rodada 176 — Pesquisa acha capitais
- **O que mudou:** procurar pelo nome de uma capital, como "Paris", mostra os quizzes em que o país dela aparece. Vale também para o nome em inglês e outras grafias, como "Moscow" e "Moscovo".
- **Por quê:** a pesquisa só conhecia países, estados e apelidos. "Paris" dava 0 quizzes, até no tipo "Capital → país".
- **O que ficou de fora:** cidades que não são capital nem dão nome a um estado continuam sem resultado. No tipo "Mapa", um nome que também é de estado, como "Londres", continua levando ao quiz de estados.
- **Arquivos:** `src/App.tsx`.
- **Verificação:** fiz 12 buscas na tela, em português, nos tipos "Mapa" e "Capital → país". Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Pesquisa acha capitais".

### Rodada 177 — Textos mais legíveis no tema claro
- **O que mudou:** o verde dos botões principais e da aba ativa ficou um pouco mais escuro. Os botões bloqueados e a linha com a versão do app ficaram menos apagados.
- **Por quê:** o texto branco sobre o verde tinha contraste 3,4, e o mínimo recomendado para texto desse tamanho é 4,5. Os botões bloqueados tinham 3,6 e a versão, 4,1.
- **O que ficou de fora:** não medi os textos dentro dos mapas, os modos daltônico e de contraste alto, a tela de estatísticas nem os outros idiomas.
- **Arquivos:** `src/index.css`, `src/components/Bloqueado.css`.
- **Verificação:** medi o contraste dos textos em cerca de 20 telas, nos temas claro e escuro, em 1280 × 720. Só as três coisas acima e a marca de "Dia feito", do mesmo verde, estavam abaixo do mínimo, e medi de novo as telas delas depois da mudança. Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Textos mais legíveis no tema claro".

### Rodada 178 — Oceania sem botões repetidos
- **O que mudou:** em "Começar", tocar em "Oceania" abre o quiz direto. Nos outros continentes, o primeiro botão agora diz "Europa · continente inteiro", por exemplo, no idioma escolhido. A pesquisa deixou de mostrar a Oceania duas vezes.
- **Por quê:** a tela da Oceania tinha dois botões "Oceania" que abriam o mesmo quiz, com os mesmos 14 países e o mesmo mapa. O botão do continente inteiro mostrava só o nome, sempre em português.
- **O que ficou de fora:** recordes feitos pelo segundo botão da Oceania continuam nas estatísticas, mas não passam para o quiz que ficou.
- **Arquivos:** `src/App.tsx`.
- **Verificação:** percorri as telas da Oceania e da Europa e a pesquisa em 360 × 780, em português, e as da Europa em inglês. Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Oceania sem botões repetidos".

### Rodada 179 — Revisão do dia explicada
- **O que mudou:** quando não há nada para revisar, a tela "Revisão do dia" explica que os países, capitais e cidades respondidos nos quizzes voltam ali de 1 a 30 dias depois. Em português, "Nenhum item vencido hoje" virou "Nada para revisar hoje".
- **Por quê:** a tela ficava quase vazia e não dizia como a revisão funciona.
- **O que também foi conferido:** percorri o app em inglês (menus, os 68 quizzes de "Mais quizzes", estudo, domínio, bandeiras, capitais, desafio diário e estatísticas) procurando textos esquecidos em português. Não achei nenhum. Nos quizzes, vi só as primeiras perguntas de cada um.
- **O que ficou de fora:** as 19 frases são traduções minhas e pedem revisão de falantes nativos.
- **Arquivos:** `src/estudo/Estudo.tsx` e os 19 arquivos de `src/i18n/`.
- **Verificação:** vi a tela em português, em 360 × 780. Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Revisão do dia explicada".

### Rodada 180 — Pesquisa acha todos os tipos de quiz (versão 0.95.0)
- **O que mudou:** digitar "bandeira" ou "capitais" na pesquisa mostra essas telas. Com o Modo complexo ligado, ela acha também os quizzes de "Mais quizzes", como "opep", "vulcões" e "lagos". Tocar no resultado abre o quiz direto, e voltar retorna à pesquisa com o texto digitado.
- **Por quê:** essas buscas davam "0 quizzes", mesmo existindo o quiz.
- **O que ficou de fora:** com o Modo complexo desligado, "opep" continua sem resultado, porque esses quizzes ficam escondidos de propósito. Os novos resultados só aparecem com o tipo "Mapa" e o lugar "País", que são os iniciais.
- **Arquivos:** `src/App.tsx`, `src/extras/Extras.tsx` e os arquivos com o número da versão.
- **Verificação:** testei 10 buscas em 360 × 780 com o Modo complexo ligado e 3 com ele desligado, e o voltar pela seta e pelo navegador. Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Pesquisa acha todos os tipos de quiz (0.95.0)".

