# Diário: rodadas 81 a 100

### Rodada 81 — Botões e nomes sem sobreposição
- **Nome comprido:** no celular, nomes como "Auvergne-Rhône-Alpes" ficavam por cima dos botões de zoom. Os botões subiram para acima do cartão, e nomes com mais de 18 letras usam letra menor, em até duas linhas na maioria dos casos.
- **Erro meu da rodada 79, corrigido:** no modo Digitar dos quizzes de um país, os botões que levei para o topo ficaram embaixo do mini-mapa, e o "+" sumia. Agora ficam abaixo do mini-mapa.
- **Modo Digitar:** a barra do topo cobria o norte do mapa (França, por exemplo). O mapa agora fica entre a barra e o campo de texto.
- **Arquivos:** `src/game/JogoTela.css`, `src/game/ClickGame.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (58 arquivos, 299 testes). Vi no celular França e África no modo Digitar e Argentina no de clicar, trocando na mão o nome da tela por um de 50 letras (Terra do Fogo, Antártida e Ilhas do Atlântico Sul); no tamanho de computador, a França.
- **Commit:** "Nomes compridos, zoom e mini-mapa sem sobreposição no quiz".

### Rodada 82 — Tela de cidades sem frases confusas
- **O que mudou:** saíram da tela de escolher o quiz de cidades as frases "Este estado tem 50 cidades no dado" e "Este estado tem só N cidades; o quiz usa todas elas".
- **Por quê:** o projeto guarda só parte das cidades (na maioria dos estados, 50 ou mais). As frases davam a entender que o estado inteiro tinha só aquelas. Os botões já dizem o que importa: "Top 10 cidades" ou "Todas as cidades (12)".
- **Limpeza:** os dois textos saíram dos 19 idiomas, junto com um campo do código que só servia para mostrar o aviso.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`, `src/game/dominio.ts`, `src/game/dominio.test.ts`, `src/i18n/*.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (58 arquivos, 299 testes). Vi a tela do Tirol no celular e li o texto das de Viena e Vorarlberg. Não abri um estado com menos de 50 cidades.
- **Commit:** "Tela de cidades sem as frases que confundiam".

### Rodada 83 — Notas de disputa em "Mais quizzes"
- **O que mudou:** depois de responder sobre um país com território disputado, a nota explicativa agora aparece também em "Mais quizzes": nas perguntas de escolha, na ordem de população e nos mapas de membros e vizinhos (embaixo do mapa).
- **Por quê:** a regra do projeto pede a nota depois de cada pergunta sobre esses países, e ela só existia nas Perguntas de bandeiras, capitais e países.
- **Como funciona:** cada pergunta informa de que países trata. Quando há dois países (qual é maior, quem faz fronteira), valem os dois, sem repetir a mesma nota.
- **Ainda falta:** nos quizzes principais de clicar e digitar no mapa, a nota não aparece. Também não aparece em "Rota entre países" nem nas bandeiras de estados.
- **Arquivos:** `src/extras/Extras.tsx`, `src/components/NotasDisputa.tsx`, `src/perguntas/Perguntas.tsx`, `src/extras/disputas.test.ts` (novo).
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 300 testes). O teste novo pegou três casos que eu tinha deixado passar (Ucrânia, Sudão do Sul e Irã). Vi no celular a Índia e a Rússia no mapa de vizinhos da China e a Malásia em "Países sem saída para o mar".
- **Commit:** "Notas de território disputado em Mais quizzes".

### Rodada 84 — Resumo final de volta e notas de disputa no mapa
- **Erro grave corrigido (Clicar):** ao terminar um quiz de clicar no mapa, o resumo (tempo, pontos, erros, "Treinar só os erros", "Jogar de novo") ficava escondido atrás do mapa. Vem da versão 0.63.0, quando o mapa passou a ocupar a tela inteira. Agora aparece num cartão embaixo, e os botões de zoom sobem.
- **Erro corrigido (Digitar):** a lista de países citados empurrava o campo de texto para o meio do mapa, e o aviso de nome errado, os faltantes e os botões finais ficavam atrás dele. Agora tudo isso fica num painel na frente. A lista de citados começa fechada, para não cobrir o mapa.
- **Notas de disputa:** depois de acertar (ou ter revelado) um país com território disputado, aparece uma linha com os nomes das disputas; tocar nela abre a explicação. O jogo não para. Some quando o próximo país não tem disputa.
- **Arquivos:** `src/game/ClickGame.tsx`, `src/game/TypeGame.tsx`, `src/components/NotasDisputa.tsx`, `src/game/JogoTela.css`, `src/game/ClickGame.css`, `src/game/TypeGame.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 300 testes). Nenhum teste automático confere sobreposição na tela; isso foi visto no navegador. No celular: América do Sul e Ásia no Clicar, Europa e Ásia no Digitar. No tamanho de computador: resumo da América do Sul e França no Digitar. "Treinar só os erros" recomeçou só com os 2 errados.
- **Commit:** "Resumo final visível e notas de disputa nos quizzes de mapa".

### Rodada 85 — Nomes das regiões no idioma do app
- **O que mudou:** as regiões da Espanha, França, Itália, Uganda, Filipinas e parte das do Reino Unido apareciam só no nome local ou em inglês ("Bretagne", "Cataluña", "Sicily"). Agora têm nome no idioma do app quando a fonte traz ("Bretanha", "Catalunha", "Sicília"). Nas Filipinas, português e italiano ficaram como estavam, porque os nomes da fonte são raros ou têm erro.
- **Digitar:** aceita o nome traduzido e o local ("Bretanha" ou "Bretagne", "Madrid" para "Comunidade de Madrid").
- **Erro antigo corrigido:** em 22 países (Argentina, Rússia, Ucrânia, Peru e outros), o quiz de digitar os estados travava ao abrir em alguns idiomas, porque dois estados tinham o mesmo nome. Português, inglês e espanhol não eram afetados. Nesses casos os dois usam agora o nome em inglês.
- **O que ficou de fora:** 70 das 173 regiões não tiveram par confiável na fonte, e em países como Eslovênia e Irlanda só parte teve; continuam como estavam.
- **Arquivos:** `scripts/dados/build-nomes-regioes.mjs` (novo), `data/fontes/wikidata-regioes.json` (novo), `src/data/estadosAmericaNomes.json`, `src/game/dominio.ts`, `src/data/estadosAmerica.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 301 testes). Um teste novo abre o modo Digitar de todos os países nos 19 idiomas. No celular, digitei nomes nos quizzes da França e da Espanha.
- **Commit:** "Nomes das regiões no idioma do app e fim dos estados repetidos".

### Rodada 86 — Capitais de estados trocadas
- **O que mudou:** o quiz de capitais tinha a cidade errada em 34 estados, 27 deles no Irã (Teerã aparecia como capital de Hormozgan, e Xiraz como capital de Teerã). Os outros 7 ficam no Afeganistão (2), Bósnia, Laos, Peru, Sudão e Ilhas Salomão. Em outros 5 estados, só as traduções estavam erradas (Bélgica, Costa do Marfim, Nepal, Rússia e Togo).
- **Por quê:** o Irã renumerou os códigos dos estados, e o mapa usa os antigos. Agora o script confere o código com o nome do estado.
- **Capitais novas:** 29, em Marrocos, Bósnia, Guiné e outros.
- **Capitais retiradas:** 8. Seis são de Madagascar: eram das províncias antigas, e a fonte não separa as regiões atuais. Por isso, Madagascar ficou sem quiz de capitais. Toamasina provavelmente estava certa, mas saiu junto. As outras duas eram de Moscou e da cidade de Port Louis, e foram para a região certa.
- **Digitar:** duas capitais que só diferem no acento ("Gardez" e "Gardēz") travariam o quiz; agora contam como nome repetido e ficam fora.
- **Nomes corrigidos em outros idiomas:** 7 estados, como o noroeste de Singapura, que em francês aparecia como "Angleterre du Nord-Ouest".
- **Arquivos:** `scripts/dados/conferir-estados.mjs` (novo), `data/fontes/wikidata-estados-conferidos.json` (novo), `src/data/capitaisEstados.json`, `src/data/estadosAmericaNomes.json`, `src/data/partesPaises.json`, `src/game/dominio.ts`, `src/dominio/DominioAmerica.tsx`, `src/data/estadosAmerica.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 303 testes). Dois testes novos: o quiz de capitais abre no modo Digitar em todos os países e idiomas, e cinco capitais corrigidas são conferidas. Não abri o app no navegador nesta rodada.
- **Commit:** "Capitais de estados trocadas, principalmente no Irã".

### Rodada 87 — Províncias do Vietnã
- **O que mudou:** três províncias apareciam com nome de região: "Sudeste" agora é Đồng Nai, "Nordeste" é Bac Kan e "Delta do Rio Vermelho" é Hung Yen.
- **Capitais do Vietnã:** seis províncias tinham a capital de depois da fusão de 2025, mas o mapa mostra as províncias antigas. Gia Lai voltou a ter Pleiku, por exemplo. Hanói e Cidade de Ho Chi Minh saíram do quiz de capitais, porque a fonte dava um bairro como sede.
- **Nomes de capitais mais limpos:** complementos como "(cidade)" e "(Tunísia)" saíram dos nomes em todos os idiomas e países.
- **Por quê:** a fonte do mapa mistura região com província, e a Wikidata já traz as sedes novas.
- **Arquivos:** `scripts/dados/conferir-estados.mjs`, `data/fontes/wikidata-estados-conferidos.json`, `src/data/capitaisEstados.json`, `src/data/estadosAmericaNomes.json`, `src/data/partesPaises.json`, `src/data/estadosAmerica.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 303 testes), com conferências novas para Pleiku, Đồng Nai e os parênteses. Não abri o app no navegador nesta rodada.
- **Commit:** "Nomes e capitais das províncias do Vietnã".

### Rodada 88 — Estados com o nome trocado no mapa
- **O que mudou:** em três países, o mapa mostrava o nome de um estado no lugar de outro. No Equador, Napo e Tungurahua estavam invertidos. Na Eritreia, 4 regiões estavam trocadas, e na Guiana, 8. Isso afetava os quizzes de estados, de capitais e de cidades.
- **Por quê:** o erro vem da fonte do mapa. Achei comparando cada capital com as cidades que ficam dentro do estado.
- **Capitais retiradas:** 9 cidades que são a própria província (Pequim, Xangai, Tianjin, Chongqing, Seul, Busan, Taipé, Keelung e Taichung) tinham um bairro como capital.
- **Efeito no progresso salvo:** nos três países, o progresso das cidades fica no mesmo lugar do mapa, agora com o nome certo.
- **Arquivos:** `scripts/dados/conferir-estados.mjs`, `src/data/capitaisEstados.json`, `src/data/estadosAmericaNomes.json`, `src/data/partesPaises.json`, `src/data/estadosAmerica.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 304 testes), com um teste novo que confere se a capital fica dentro do estado. No navegador, os quizzes de capitais do Equador, do Irã e do Vietnã aceitaram as capitais corrigidas, e no Equador elas acenderam a província certa.
- **Achado para a próxima rodada:** "Teerã" não é aceito, porque a lista usa a forma de Portugal ("Teerão").
- **Commit:** "Estados com o nome trocado no Equador, na Eritreia e na Guiana".

### Rodada 89 — Nomes na forma brasileira
- **O que mudou:** 24 capitais de estados e 7 estados usavam a forma de Portugal ou uma forma rara. Agora usam a brasileira: "Teerã" (era "Teerão"), "Helsinque" (era "Helsínquia"), "Stuttgart" (era "Estugarda"), "Saxônia" (era "Saxónia").
- **Por quê:** no quiz de capitais do Irã, quem digitava "Teerã" não acertava.
- **O que não entrou:** a fonte também traz nomes brasileiros pouco usados, como "Sujuão" para Sichuan. Escolhi à mão só os que melhoram, e a lista está marcada para revisão.
- **Arquivos:** `scripts/dados/build-nomes-ptbr.mjs` (novo), `data/fontes/wikidata-ptbr.json` (novo), `src/data/capitaisEstados.json`, `src/data/estadosAmericaNomes.json`, `src/data/estadosAmerica.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 305 testes), com um teste novo para cinco desses nomes. Não abri o app no navegador nesta rodada.
- **Commit:** "Capitais e estados na forma brasileira".

### Rodada 90 — Nome em inglês também vale no Digitar
- **O que mudou:** nos quizzes de digitar estados e capitais de estados, o nome em inglês também conta como acerto: "Kharkiv" para "Carcóvia", "Bavaria" para "Baviera", "New York" para "Nova York".
- **Por quê:** vários nomes em português são pouco conhecidos, e quem sabia o lugar perdia o ponto.
- **Cuidado tomado:** se o nome em inglês de um estado for igual ao nome de outro, ele não vale, para não acertar o lugar errado.
- **Arquivos:** `src/game/dominio.ts`, `src/dominio/DominioAmerica.tsx`, `src/data/estadosAmerica.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 306 testes). No navegador, testei as capitais da Ucrânia e os estados da Alemanha e dos Estados Unidos: o nome em inglês acerta, e repetir em português não conta duas vezes.
- **Commit:** "Digitar estados e capitais aceita o nome em inglês".

### Rodada 91 — Países e capitais também em inglês no Digitar
- **O que mudou:** digitar países no mapa e responder "país → capital" aceitam o nome em inglês: "Germany" para "Alemanha", "Athens" para "Atenas". Vale nos 19 idiomas do app.
- **Por quê:** a rodada 90 fez isso só para os estados; nos países, o nome em inglês ainda contava como erro.
- **Cuidado tomado:** um nome em inglês que já é de outro país no idioma não vale. Em país com mais de uma capital (África do Sul, Bolívia), o inglês vale só com o app em português ou inglês, porque nos outros idiomas a ordem das capitais muda.
- **Arquivos:** `src/data/aliases.ts`, `src/data/nomesPaises.ts`, `src/perguntas/Perguntas.tsx`, `src/data/nomesAceitos.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 308 testes). Um teste avulso mostrou que os nomes em inglês de todos os países são aceitos em todos os idiomas. No navegador, testei três países e quatro capitais da Europa.
- **Achado para a próxima rodada:** as capitais dos países estão na forma de Portugal ("Moscovo", "Copenhaga", "Teerão").
- **Commit:** "Digitar países e capitais aceita o nome em inglês".

### Rodada 92 — Capitais e países na forma brasileira
- **O que mudou:** 13 capitais trocadas: Moscou, Copenhague, Helsinque, Amsterdã, Mônaco, Teerã, Madri, Islamabad, Montevidéu, San Salvador, Skopje, Valeta e Vilnius. Cinco países também: Taiwan (aparecia como "Ilha Formosa" em alguns quizzes), Botsuana, Malaui, Zimbábue e Djibuti.
- **Por quê:** a fonte usa a grafia de Portugal, e o app é em português do Brasil.
- **Digitar:** as formas antigas ("Moscovo", "Madrid", "Zimbabwe") continuam valendo, e agora também "Países Baixos", "Riad" e "Nova Délhi".
- **Conserto junto:** o script que gera os dados dos países (`build-world.mjs`) estava quebrado, procurando um arquivo que mudou de pasta. Rodado de novo, mudou só esses nomes e a posição de Taiwan na ordem alfabética.
- **Arquivos:** `scripts/dados/build-world.mjs`, `scripts/dados/capitais-pt.mjs`, `src/data/world.json`, `src/data/estadosAmericaPaises.json`, `src/data/geo.ts`, `src/data/aliases.ts`, `src/data/nomesPaises.ts`, `src/perguntas/Perguntas.tsx`, `src/data/nomesAceitos.test.ts`, `docs/planos/REVISAO_MUNDO.md`, `DATA_SOURCES.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 309 testes). No navegador, vi os cinco países com o nome novo e "Madrid" aceito para a Espanha; as outras capitais ficaram só nos testes.
- **Commit:** "Capitais e países na forma brasileira".

### Rodada 93 — Capitais de estados sem palavra sobrando
- **O que mudou:** 181 nomes de capitais de estados, somando todos os idiomas, perderam o tipo do município: "Limassol Municipality" virou "Limassol", "Muan County" virou "Muan", "Taitung City" virou "Taitung".
- **Por quê:** a fonte traz o nome do município ou distrito, e no modo Digitar a pessoa precisava escrever a palavra a mais.
- **Cuidado tomado:** onde a palavra faz parte do nome ("Spanish Town", "Belize City", "Ciudad Victoria"), nada mudou.
- **Erros da fonte corrigidos junto:** Dapaong (Togo) aparecia em inglês como "Durum Town", e Benin City aparecia em hauçá com o nome de outra cidade; em hauçá ela agora usa o nome em inglês.
- **Arquivos:** `scripts/dados/build-nomes-ptbr.mjs`, `src/data/capitaisEstados.json`, `src/data/estadosAmerica.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 310 testes). Li a lista das mudanças. Não abri no navegador, porque só mudaram dados.
- **Commit:** "Capitais de estados sem o tipo do município".

### Rodada 94 — Nomes de estados sem tipo misturado
- **O que mudou:** 127 nomes de estados limpos, somando os idiomas. "Prefeitura de Boffa" virou "Boffa", como os vizinhos dela na Guiné; "Absheron Economic Region" virou "Absheron"; "Bicol (Region V)" virou "Bicol".
- **Nomes em inglês no português:** "Kiev City" virou "Cidade de Kiev", "Lima Province" virou "Província de Lima" e "Neutral Zone" virou "Zona Neutra".
- **Digitar:** o estado vale sem o tipo no começo: "Astracã" para "Oblast de Astracã". Se o nome curto já for de outro estado, não vale: "Kiev" continua sendo a região, e a cidade é "Cidade de Kiev".
- **Por quê:** no mesmo país, uns nomes tinham o tipo e outros não, e quem digitava só o nome perdia o ponto.
- **Arquivos:** `scripts/dados/build-nomes-ptbr.mjs`, `src/data/estadosAmericaNomes.json`, `src/game/dominio.ts`, `src/game/dominio.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 310 testes). Li a lista das mudanças em português, inglês e espanhol. No navegador, testei Rússia, Ucrânia e Filipinas no modo Digitar.
- **Ficou de fora:** as regiões das Filipinas continuam em inglês no português ("Central Luzon"), porque a fonte não traz a tradução.
- **Commit:** "Nomes de estados sem o tipo misturado".

### Rodada 95 — Menus arrumados no celular
- **O que mudou:**
  - Em "Mapas", o ícone ficava numa linha e o nome em outra; agora ficam lado a lado.
  - Em "Modo treino", o cabeçalho encostava no primeiro botão; agora há um espaço.
  - O ícone de quebra-cabeça de "Mais quizzes" aparecia cortado embaixo; agora aparece inteiro.
  - Em "Bandeiras" e "Capitais", o cabeçalho e os botões ficavam encolhidos; agora usam a largura da tela, como nas outras.
- **Por quê:** eram defeitos visíveis logo nas primeiras telas do app.
- **Arquivos:** `src/index.css`, `src/components/IconesInicio.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 310 testes). No navegador, em 375x812, vi treino, Mapas, Bandeiras, estudo e desafio diário; em 1024x768, só Bandeiras. "Capitais" usa a mesma tela de Bandeiras, mas não a abri depois do conserto.
- **Achado para a próxima rodada:** as telas de perguntas usam uma letra diferente do resto do app.
- **Commit:** "Menus arrumados no celular".

### Rodada 96 — Seta de voltar nas perguntas e letra certa nos quizzes
- **O que mudou:**
  - As perguntas de bandeiras, de capitais e do desafio diário ganharam a seta de voltar. Antes, na tela, só dava para sair respondendo as 10.
  - No desafio diário, sair pela seta guarda o que já foi respondido, e "Continuar" retoma na pergunta seguinte.
  - Os quizzes de clicar, de digitar e de perguntas usavam a letra do sistema. Agora usam a do app, e a opção de letra para dislexia, que não funcionava dentro deles, passou a funcionar.
  - Com a letra para dislexia, o botão "Enviar" passava da borda no celular; agora cabe.
  - O enunciado das perguntas ficou sempre no centro.
- **Por quê:** a pessoa ficava presa na rodada, e a opção de acessibilidade não valia onde mais importa.
- **Arquivos:** `src/perguntas/Perguntas.tsx`, `src/perguntas/Perguntas.css`, `src/diario/Diario.tsx`, `src/game/ClickGame.css`, `src/game/TypeGame.css`, `src/telas.test.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 311 testes), com um teste novo da seta e do desafio que continua. No navegador, em 375x812, vi bandeiras, capitais e Vizinhos, e as capitais também com a letra para dislexia. Os quizzes de mapa não foram abertos com a letra nova.
- **Commit:** "Seta de voltar nas perguntas e letra do app nos quizzes".

### Rodada 97 — Quizzes de mapa sem peças sobrepostas no celular
- **O que mudou:**
  - A barra do topo quebra em duas linhas com a letra para dislexia e em alguns idiomas (espanhol, francês, indonésio, suaíli e hauçá). Ela cobria a escala do mapa. Agora a escala, o mini-mapa, os botões de zoom e a nota de disputa começam mais abaixo no celular.
  - Com a letra para dislexia, um nome comprido, como "Rio Grande do Sul", cobria um botão de zoom. Agora usa letra menor.
  - A dica do campo de digitar aparecia cortada ("Digite o nome e pressione Ente"). Ficou "Digite o nome", nos 19 idiomas; o botão "Enviar" ao lado já mostra o que fazer.
- **Por quê:** no celular, peças da tela ficavam umas por cima das outras.
- **Arquivos:** `src/game/JogoTela.css`, `src/components/MiniMapa.css`, `src/i18n/*.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 311 testes). No navegador, em 375x812, vi os estados do Brasil em Clicar e Digitar, com as duas letras. A altura da barra foi medida nos 19 idiomas, mas as telas só foram abertas em português. A nota de disputa e o fim de jogo mudaram de altura e não foram abertos.
- **Commit:** "Quizzes de mapa sem peças sobrepostas no celular".

### Rodada 98 — Notas de disputa na rota entre países
- **O que mudou:** ao chegar ao destino, o quiz "Rota entre países" mostra as notas de território em disputa dos países por onde a pessoa passou. O botão "Nova rodada" fica antes delas, porque uma rota pode juntar várias.
- **Por quê:** a nota de disputa deve aparecer depois de cada pergunta sobre um país em disputa, e faltava neste quiz.
- **O que conferi e não mudei:**
  - O fim de jogo e a nota de disputa no mapa, no celular, não têm nada coberto.
  - O quiz de bandeiras de estados não tem território em disputa na lista, então não precisa da nota.
  - Os mapas de continente abrem pequenos no celular em pé (a América do Sul ocupa cerca de três quartos da largura), porque mostram de polo a polo. Isso foi pedido do usuário em 15/12/2026, então ficou como está.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 311 testes). No navegador, em 375x812, joguei rotas até uma passar por países em disputa (Alemanha → Mauritânia) e vi as notas. Não há teste automático novo para isso.
- **Commit:** "Notas de disputa na rota entre países".

### Rodada 99 — Resumo do fim de jogo mais claro
- **O que mudou:**
  - "Pontos: 120 · Fator de recursos: 50%" virou "Pontos: 120 (Com fronteiras: 50%)", em Clicar e Digitar, nos 19 idiomas. O cálculo dos pontos não mudou.
  - No Clicar, a porcentagem de acerto aparece grande, logo abaixo de "Fim de jogo". Antes ficava no meio do texto, do mesmo tamanho do resto.
  - O resumo ficou mais compacto, e o mapa respondido aparece mais.
- **Por quê:** "Fator de recursos" não dizia que a metade dos pontos vem de jogar com as fronteiras visíveis.
- **Arquivos:** `src/game/pontos.ts`, `src/game/pontos.test.ts`, `src/game/ClickGame.tsx`, `src/game/ClickGame.css`, `src/game/TypeGame.tsx`, `src/i18n/*.ts` (texto antigo removido).
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 312 testes), com um teste novo do texto. No navegador, joguei América do Sul e Caribe em Clicar até o fim e vi o resumo no celular e no computador. O fim do Digitar e os outros idiomas não foram abertos na tela.
- **Commit:** "Resumo do fim de jogo mais claro".

### Rodada 100 — Mapa maior no modo Digitar do celular
- **O que mudou:**
  - No celular, o mapa do modo Digitar usa todo o espaço entre a barra do topo e o campo. A América do Sul abre quase duas vezes maior.
  - Ao desistir, a lista de faltantes ocupa até metade da tela, e o mapa encolhe para caber na outra metade.
- **Por quê:** uma regra antiga, de antes da tela cheia, limitava o mapa a 42% da altura. O continente ficava pequeno e sobrava uma faixa de mar vazia embaixo.
- **O que conferi e não mudei:** país acertado de primeira fica branco no mapa. É a cor escolhida pelo usuário (Parte 19), então ficou.
- **Arquivos:** `src/game/TypeGame.css`, `src/game/JogoTela.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 312 testes). No navegador, em 375x812, vi América do Sul, África e Europa abrindo, e a desistência na América do Sul. Também abri em 375x450, para imitar o teclado aberto. Não testei num celular de verdade nem os mapas de estados.
- **Commit:** "Mapa maior no modo Digitar do celular".

