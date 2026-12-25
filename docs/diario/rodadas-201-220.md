# Diário: rodadas 201 a 220

### Rodada 201 — Mesmo nome na nota de disputa e no mapa
- **O que mudou:** a nota sobre as regiões da Ucrânia em conflito usa agora os nomes do mapa. Em português, "Quérson" virou "Kherson". Também mudou em francês, italiano, romeno, indonésio, azeri e uzbeque. Em húngaro, corrigi a grafia de Zaporizzsja.
- **Por quê:** a nota aparece junto da pergunta, e a mesma região tinha dois nomes.
- **O que ficou de fora:** em tcheco, polonês e húngaro o mapa traz o nome como adjetivo ("Donecki terület"), então a nota segue com o nome da cidade. Suaíli, hauçá, iorubá e filipino não têm nome próprio no mapa. Só comparei essa nota e a da Crimeia, que já estava certa.
- **Arquivos:** `scripts/dados/build-disputas.mjs`, `scripts/dados/disputas-traducoes.mjs`, `src/data/disputas.json` (gerado de novo) e `src/extras/disputas.test.ts`.
- **Verificação:** ao gerar o arquivo, só esses 8 nomes mudaram. Um teste novo compara a nota com o mapa em 12 idiomas. Todas as etapas do `npm run check` passaram (379 testes).
- **Commit:** "Nota de disputa com os nomes do mapa".

### Rodada 202 — Pesquisa por capital e nomes com apóstrofo
- **O que mudou:** buscar uma capital que também é nome de estado mostra agora os quizzes do país da capital e os de estados. Nomes com apóstrofo são aceitos com ou sem ele ("Ndjamena", "Ozbekiston"), na pesquisa e no modo digitar.
- **Por quê:** a pesquisa só procurava capitais quando nenhum estado tinha o texto. Em português, isso escondia o país de 111 capitais: "Berlim" só dava os estados da Alemanha, e "Sucre" levava à Colômbia e à Venezuela, nunca à Bolívia. No modo digitar, escrever sem o apóstrofo contava como erro.
- **O que ficou de fora:** cidades que não são capitais continuam sem aparecer na pesquisa.
- **Arquivos:** `src/App.tsx`, `src/pesquisa/buscar.ts`, `src/game/normalizar.ts`, `src/game/typeMode.ts` e os testes `src/telas.test.tsx`, `src/pesquisa/buscar.test.ts` e `src/game/typeMode.test.ts`.
- **Verificação:** contei as capitais escondidas nos 19 idiomas (de 84 a 121 em cada um). No navegador, em português, busquei Berlim, Paris, Califórnia, França, Nukualofa e Sucre. Três testes novos. Todas as etapas do `npm run check` passaram (382 testes).
- **Commit:** "Pesquisa acha a capital que também é estado".

### Rodada 203 — "Trinidad & Tobago" e "St. Lucia" valem
- **O que mudou:** no modo digitar e na pesquisa, "&" vale no lugar do "e" de cada idioma, e "St.", "St" e "Saint" são a mesma coisa no começo do nome.
- **Por quê:** são formas comuns, e contavam como erro. "Trinidad & Tobago" era recusado em 18 dos 19 idiomas.
- **Também corrigido:** a rodada 202 podia quebrar um quiz se a forma sem apóstrofo de um nome fosse igual ao nome de outro item. Agora os nomes de verdade entram primeiro.
- **O que ficou de fora:** nome pela metade, como "Bósnia" ou "Trinidad", continua recusado, porque o jogo pede o nome completo.
- **Arquivos:** `src/game/normalizar.ts`, `src/game/typeMode.ts`, `src/game/typeMode.test.ts` e `src/pesquisa/buscar.ts`.
- **Verificação:** testei essas formas em todos os países que as têm, nos 19 idiomas, e nenhuma é mais recusada. Dois testes novos. Todas as etapas do `npm run check` passaram (384 testes).
- **Commit:** "Aceita & e St. ao digitar nomes".

### Rodada 204 — Digitar o estado sem o tipo, em todos os idiomas
- **O que mudou:** o modo digitar aceita o nome sem o tipo do lugar em todos os idiomas: "Adana" para "Adana ili" (azeri), "Aysén" para "Regiunea Aysén" (romeno), "Buenos Aires" para "Mkoa wa Buenos Aires" (suaíli). Vale também na revisão do modo estudo.
- **Por quê:** a regra só conhecia os tipos em português, inglês e espanhol, e nem todos. Nos outros idiomas, o nome sozinho contava como erro.
- **Cuidado:** se duas regiões do mesmo país ficarem com o mesmo nome curto, ele não vale, como já era.
- **O que ficou de fora:** em polonês, tcheco e húngaro, muitos nomes vêm como adjetivo ("Kaunaský kraj"). Vale "Kaunaský", mas não o nome da cidade. Tipos raros, com menos de 6 casos num idioma, podem ter escapado.
- **Arquivos:** `src/game/dominio.ts`, `src/game/dominio.test.ts` e `src/estudo/Estudo.tsx`.
- **Verificação:** montei os quizzes de estados e de capitais de todos os países nos 19 idiomas: nenhum quebra, e todo nome completo continua valendo. Um teste novo. Todas as etapas do `npm run check` passaram (385 testes).
- **Commit:** "Digitar o estado sem o tipo em todos os idiomas".

### Rodada 205 — Quiz novo "Densidade de população"
- **O que mudou:** "Mais quizzes" ganhou "Densidade de população": dois países do mesmo continente, e a pergunta "Qual tem mais habitantes por km²?". Depois da resposta, aparece o número de cada um.
- **Por quê:** o projeto já guardava população e área, e a densidade ensina algo que nenhuma das duas mostra sozinha.
- **Cuidado com os dados:** os dois números vêm de fontes diferentes, então o par tem pelo menos 30% de diferença. Saara Ocidental, Marrocos, Chipre e Vaticano ficam de fora.
- **O que ficou de fora:** as frases novas não foram revisadas por falantes nativos. Na tela, só vi o quiz em português.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, os 19 arquivos de `src/i18n/` e `DATA_SOURCES.md`.
- **Verificação:** li a lista de densidade de todos os países, sem achar valor absurdo. Um teste novo refaz a conta e confere a resposta e a diferença. Joguei quatro perguntas no navegador, em tamanho de celular. Todas as etapas do `npm run check` passaram (386 testes).
- **Commit:** "Quiz novo: densidade de população".

### Rodada 206 — Dados estragados no histórico, no domínio e nos ajustes
- **O que mudou:** se um dado salvo no aparelho estiver estragado, só ele é ignorado. No histórico dos 10 últimos resultados, sai o item ruim. No domínio, o nível conta como não jogado. Nos ajustes, a opção ruim volta ao padrão e as outras continuam.
- **Por quê:** a rodada 197 protegeu estatísticas, desafio diário e estudo, mas essas três leituras tinham ficado de fora. Um item vazio no histórico, por exemplo, passava direto para a tela.
- **O que ficou de fora:** não abri o app no navegador com esses dados; a conferência foi pelos testes.
- **Arquivos:** `src/config.ts`, `src/game/usuarios.ts`, `src/game/dominio.ts` e os testes, com `src/config.test.ts` novo.
- **Verificação:** três testes novos, que falham sem a correção. Todas as etapas do `npm run check` passaram (389 testes).
- **Commit:** "Ignora dados estragados no histórico, no domínio e nos ajustes".

### Rodada 207 — Nomes de lugares em maiúsculas ou trocados
- **O que mudou:** 116 nomes de cordilheiras, desertos, penínsulas e ilhas foram corrigidos em espanhol, alemão, polonês, húngaro e indonésio: "MONTES ELBURZ" virou "Montes Elburz". Em espanhol, dois estavam errados: o Planalto das Guianas aparecia como "Guinea", e o Deserto de Chihuahua, como "Desierto de monterrey". "Transjordânia" saiu dos quizzes de nomes antigos, porque entrega "Jordânia".
- **Por quê:** uma varredura de 64 mil perguntas, nos 19 idiomas, mostrou esses defeitos. Os nomes já vinham assim da fonte.
- **O que ficou de fora:** alguns nomes continuam em inglês ou francês dentro de outro idioma ("Chaîne Annamitique" em húngaro), porque a fonte não traz outro. Em "Países que deixaram de existir", a resposta certa é a mais longa em 68% das perguntas; não mexi. Os quizzes que usam o mapa não entraram na varredura.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `build-lote3-memoria.mjs` e `build-nomes-vias.mjs`; `src/data/fisica.json`, `lugares.json`, `lote3Memoria.json` e `nomesVias.json`; `data/fontes/wikidata-relevo.json`; `src/extras/rodadas.test.ts`.
- **Verificação:** li as 116 trocas uma a uma e conferi que nada mais mudou nos dados. Um teste novo barra nome em maiúsculas. A varredura não achou opções iguais. Todas as etapas do `npm run check` passaram (390 testes).
- **Commit:** "Corrige nomes de lugares em maiúsculas ou trocados".

### Rodada 208 — O tamanho do nome entregava o país extinto
- **O que mudou:** em "Países que deixaram de existir", as opções erradas agora são países atuais com nome de tamanho parecido. "Vietnã do Sul" aparece ao lado de "Coreia do Sul" e "Nova Zelândia".
- **Por quê:** a resposta certa era a mais comprida em 68% das perguntas. Dava para acertar sem saber nada de história.
- **O que ficou de fora:** em azeri e uzbeque, a certa ainda é a mais comprida em 32% e 38% das vezes, um pouco acima do acaso.
- **Arquivos:** `src/extras/Extras.tsx` e `src/extras/rodadas.test.ts`.
- **Verificação:** medi 80 rodadas em cada um dos 19 idiomas: a certa é a mais comprida em 7% a 38% das perguntas (9% em português). Um teste novo vigia isso. Todas as etapas do `npm run check` passaram (391 testes).
- **Commit:** "Tamanho do nome não entrega mais o país extinto".

### Rodada 209 — Nomes de estados e capitais impossíveis de digitar
- **O que mudou:** 121 nomes de estados e capitais foram consertados. Em azeri, 11 regiões da Estônia e 12 capitais tinham letras do alfabeto russo no meio, iguais às nossas na tela. Duas capitais da Indonésia apareciam em letras árabes. Quase todos os outros traziam o país ou uma nota colada, como "Saint James, Barbados", em romeno, suaíli, uzbeque e outros.
- **Por quê:** no modo digitar, quem escrevia o nome certo desses lugares em azeri errava sempre. E o país colado só atrapalhava a leitura.
- **Erro da fonte:** em iorubá, a província Oriental de Ruanda se chamava "região Oeste". O nome saiu, e o app usa o inglês.
- **O que ficou de fora:** quatro lugares mantêm a nota porque ela separa dois nomes iguais ou faz parte do nome, como Vientiane (província e prefeitura). As cidades dos quizzes de domínio têm notas parecidas ("Zürich (Kreis 11)") e não foram mexidas.
- **Arquivos:** `scripts/dados/build-nomes-regioes.mjs`, `src/data/estadosAmericaNomes.json`, `src/data/capitaisEstados.json` e `src/data/estadosAmerica.test.ts`.
- **Verificação:** li as trocas uma a uma. O gerador, rodado de novo, não muda mais nada. Um teste novo barra letra de outro alfabeto. Todas as etapas do `npm run check` passaram (392 testes).
- **Commit:** "Conserta nomes de estados e capitais impossíveis de digitar".

### Rodada 210 — Nomes de estados em minúscula ou cortados, e versão 0.98.0
- **O que mudou:** cerca de 700 nomes de estados e capitais ganharam inicial maiúscula ("dipartimento di Oruro" virou "Dipartimento di Oruro"). Outros 81 perderam uma preposição solta ou saíram: "del Beni" virou "Beni", "d'Omsk" virou "Omsk".
- **Por quê:** nas opções e no mapa, esses nomes destoavam dos outros. As preposições eram sobra de um corte antigo, que tirava a palavra "departamento" ou "província".
- **Também saíram:** "uz", que aparecia como nome de Trnava em uzbeque, e um nome em alemão com a flexão errada. Nesses dois, o app usa o inglês.
- **O que ficou de fora:** em polonês e francês, alguns estados continuam como adjetivo solto ("Brzeski", "Central"), porque a fonte só traz assim.
- **Arquivos:** `scripts/dados/build-nomes-regioes.mjs`, `src/data/estadosAmericaNomes.json`, `src/data/capitaisEstados.json`, `src/data/estadosAmerica.test.ts` e os arquivos de versão.
- **Verificação:** li as 81 trocas uma a uma. O teste agora também barra nome em minúscula. Todas as etapas do `npm run check` passaram (392 testes).
- **Commit:** "Nomes de estados com maiúscula e sem preposição solta (0.98.0)".

### Rodada 211 — Bairros misturados com cidades
- **O que mudou:** os quizzes de cidades de 379 estados foram limpos de bairros, distritos e nomes estragados, como "Zürich (Kreis 11)" e "Paris 15 Vaugirard". Saíram 2.257 nomes e entraram 1.704 outros lugares, das mesmas fontes. Em Île-de-France, por exemplo, Montreuil e Saint-Denis entraram entre as 10 maiores.
- **Por quê:** o quiz pede cidades, e em alguns estados quase todas as maiores eram bairros da mesma cidade.
- **Nomes estragados que saíram:** "Sangau ?E?", "El # Emboque" e "17", por exemplo.
- **Efeito colateral:** 140 estados ficaram com menos cidades que antes. O maior corte foi em Dubai, de 50 para 10.
- **O que ficou de fora:** onde há menos de 10 cidades de verdade, como Berlim e Budapeste, os bairros continuam, senão o quiz acabaria. Bairros que a fonte marca como cidade também ficaram, como Sant Martí, em Barcelona. Nomes em maiúsculas ("AL AMERYA") ou com duas grafias juntas ("Biel/Bienne") não foram mexidos.
- **Arquivos:** `scripts/dados/build-estados-america.mjs`, `src/data/estadosAmerica/*.json`, `src/data/partesPaises.json`, `src/data/estadosAmerica.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** comparei os dados antes e depois: nenhum estado sumiu, nenhum contorno mudou e os grupos onde o progresso é salvo são os mesmos. A Crimeia e Sevastopol continuam na Ucrânia. Um teste novo barra os nomes estragados e os distritos numerados. Todas as etapas do `npm run check` passaram (393 testes). Não abri os quizzes no navegador.
- **Commit:** "Quizzes de cidades sem bairros nem nomes estragados".

### Rodada 212 — Cidades de nome duplo no modo digitar
- **O que mudou:** no modo digitar, cidade de nome composto aceita cada forma: "Biel" ou "Bienne", "Donostia" ou "San Sebastián", "Frankfurt" para "Frankfurt (Oder)". São 217 formas novas.
- **Por quê:** antes era preciso escrever o nome inteiro, com as duas formas ou com a nota entre parênteses.
- **Erro corrigido:** o quiz das regiões pequenas de São Cristóvão e Névis travava no modo digitar com todas as cidades. "Bayford's" existe em duas regiões, escrito com apóstrofos diferentes. Agora cada um leva o nome da região ao lado.
- **O que não vale:** forma que serve para duas cidades do mesmo quiz, igual ao nome de outra cidade ou com menos de 3 letras. O nome antes da nota vale só em cidades; "Bósnia" para o país continua esperando a decisão do usuário.
- **Arquivos:** `src/game/dominio.ts`, `src/game/pequenas.ts`, `src/dominio/DominioAmerica.tsx` e os testes `src/game/dominio.test.ts` e `src/data/estadosAmerica.test.ts`.
- **Verificação:** um teste novo abre as listas completas de cidades no modo digitar, menos as dos EUA, e confere se cada nome é aceito; ele falhava antes da correção. Em Berna, na Suíça, digitei "Bienne" e o jogo aceitou. Todas as etapas do `npm run check` passaram (395 testes).
- **Commit:** "Digitar aceita cada forma do nome da cidade".

### Rodada 213 — Cidades no mesmo ponto do mapa
- **O que mudou:** duas cidades do mesmo estado não ficam mais a menos de 500 m uma da outra no quiz. Saíram 2.382 lugares, sempre o menor de cada par, e entraram 94 no lugar.
- **Por quê:** 1.539 pares tinham exatamente a mesma posição na fonte. Os dois pontos ficavam um em cima do outro, e acertar no clique era sorte.
- **Efeito colateral:** 786 estados ficaram com menos cidades, a maioria só com uma ou duas a menos. O maior corte foi em Pécs, na Hungria, de 50 para 22. Cinco regiões pequenas, em 4 países, passaram para o quiz que junta as regiões pequenas, e o progresso delas em separado deixa de contar.
- **Cidades dos EUA:** 19 nomes do censo viraram o nome de uso: "Nashville", "Louisville", "Indianapolis", "Augusta" e "Boise", por exemplo. Milford, em Connecticut, aparecia três vezes com nomes diferentes; ficou uma só.
- **Arquivos:** `scripts/dados/build-estados-america.mjs`, `scripts/dados/build-cities.mjs`, `src/data/estadosAmerica/*.json`, `src/data/cities/*.json`, `src/data/partesPaises.json`, `src/data/estadosAmerica.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** um teste novo barra cidades coladas, nos EUA também; foi ele que achou Milford. Conferi 18 dos 19 nomes com o GeoNames. Todas as etapas do `npm run check` passaram (396 testes). Não abri os quizzes no navegador, e não medi cidades coladas de estados vizinhos no quiz que junta regiões pequenas.
- **Commit:** "Cidades do quiz não ficam mais no mesmo ponto do mapa".

### Rodada 214 — Restos da fonte nos nomes de cidades
- **O que mudou:** nomes de cidades em 51 listas perderam restos da fonte. "Mansura, Syria" virou "Mansura", "Dubočak [historical]" virou "Dubočak" e "AL AMERYA" virou "Al Amerya".
- **Por quê:** a vírgula e a nota não fazem parte do nome, e às vezes entregavam onde a cidade fica.
- **Regiões pequenas:** no quiz que junta as regiões pequenas de um país, 5 lugares de divisa apareciam duas vezes no mesmo ponto, como Nendeln, em Liechtenstein. Agora cada um entra uma vez.
- **O que conferi e estava certo:** nenhum estado some dos quizzes por ter nome repetido, em nenhum dos 19 idiomas.
- **O que ficou de fora:** notas entre parênteses ("Frankfurt (Oder)"), porque algumas fazem parte do nome. O modo digitar já aceita sem elas. Lugares que nem parecem cidade, como "Museum", na Líbia, continuam, porque a fonte os marca como povoado.
- **Arquivos:** `scripts/dados/build-estados-america.mjs`, `src/data/estadosAmerica/*.json`, `src/game/pequenas.ts` e os testes `src/game/pequenas.test.ts`, `src/data/estadosAmerica.test.ts` e `src/data/partesPaises.test.ts`.
- **Verificação:** li as 51 listas uma a uma. Os testes agora barram esses restos e olham também as regiões pequenas. Abri o quiz das regiões pequenas de Liechtenstein na tela do celular: 34 cidades, todas separadas. Todas as etapas do `npm run check` passaram (397 testes).
- **Commit:** "Nomes de cidades sem restos da fonte".

### Rodada 215 — Mar em volta de país sem mar
- **O que mudou:** no modo domínio, os mapas de estados e cidades de 42 países sem litoral não mostram mais faixas azuis nas fronteiras. Em Liechtenstein elas eram largas e pareciam mar.
- **Por quê:** os vizinhos vêm de um mapa menos detalhado que o dos estados. Entre os dois sobrava um vão, e por ele aparecia o azul do fundo. Agora a forma simples do próprio país fica por baixo e tapa o vão.
- **O que ficou de fora:** países com litoral, porque a forma simples passaria da costa. Neles o vão continua, mas quase não se nota nos dois que olhei, Eslovênia e Croácia. Azerbaijão, Cazaquistão e Turcomenistão também ficaram como eram: testei o Azerbaijão, e apareciam manchas verdes na costa do mar Cáspio.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`.
- **Verificação:** vi Liechtenstein na tela do celular, na lista de estados e no jogo, antes e depois. Não abri os outros 41 países. Todas as etapas do `npm run check` passaram (397 testes).
- **Commit:** "Tira o mar falso em volta de país sem litoral".

### Rodada 216 — Palavras cortadas no meio
- **O que mudou:** no celular, as abas "Países / Estados / Modo domínio" não cortam mais palavras. Em alemão saía "Länd/er", "Bundeslän/der" e "Fortschrittsm/odus".
- **Por quê:** o ajuste para telas estreitas só valia abaixo de 360 pixels de largura, e quase todo celular tem 360 ou mais. Agora vale até 480.
- **Botões do modo domínio:** estados e países com palavra de 14 letras ou mais, como "Osrednjeslovenska", saem em letra um pouco menor e cabem inteiros. O "—" e a porcentagem também ficam sempre na mesma linha.
- **O que ficou de fora:** as raríssimas palavras com mais de 17 letras, como "Hauptstadtterritorium" em alemão, ainda podem quebrar. O navegador põe hífen quando sabe separar as sílabas do idioma.
- **Arquivos:** `src/index.css` e `src/dominio/DominioAmerica.tsx`.
- **Verificação:** medi as abas de Mapas nos 19 idiomas, em telas de 360 e 320 pixels: nenhuma palavra cortada e nada fora da tela. As abas de Bandeiras usam o mesmo estilo e não foram medidas. Vi os botões da Eslovênia na tela e medi os da Hungria. Todas as etapas do `npm run check` passaram (397 testes).
- **Commit:** "Abas e botões sem palavra cortada no celular".

### Rodada 217 — Calendário do Desafio diário no idioma certo
- **O que mudou:** o calendário mostrava "M12 2026" no lugar do mês em azerbaijano e uzbeque, com os dias em inglês. Em hauçá e iorubá, mês e dias saíam em português. Agora os quatro mostram os nomes no próprio idioma, como "Dekabr 2026".
- **Por quê:** o app pedia esses nomes ao navegador, que não traz esses idiomas. Os nomes agora ficam guardados no projeto e vêm do CLDR 48.0.
- **Suaíli:** o calendário passava da borda direita da tela, porque os dias não têm forma curta na fonte. As colunas agora têm largura igual, e os nomes longos saem em letra menor.
- **O que ficou de fora:** números grandes ainda usam a pontuação do navegador nesses quatro idiomas. Em tela de 320 pixels com letra grande, um dia em suaíli ainda fica apertado e a tela em alemão rola um pouco para o lado.
- **Arquivos:** `src/diario/Diario.tsx`, `src/diario/Diario.css`, `src/data/nomesDatas.json` (novo), `scripts/dados/build-nomes-datas.mjs` (novo), `src/data/nomesDatas.test.ts` (novo) e `DATA_SOURCES.md`.
- **Verificação:** medi 17 telas principais nos 19 idiomas, em 360 pixels, e 23 telas em 10 idiomas com letra grande: só o calendário em suaíli saía da tela. Depois da correção, medi o calendário nos 19 idiomas com letra grande e vi iorubá e suaíli na tela. Todas as etapas do `npm run check` passaram (399 testes).
- **Commit:** "Calendário do desafio diário no idioma certo".

### Rodada 218 — Pontuação dos números nos 19 idiomas
- **O que mudou:** população, área, porcentagens e os outros números saem com a pontuação certa em azerbaijano, uzbeque, hauçá e iorubá. Em azerbaijano, a Costa Rica mostrava "5,152,950" e agora mostra "5.152.950".
- **Por quê:** o navegador não conhece a pontuação desses idiomas. Usava a do inglês nos dois primeiros e a do idioma do aparelho nos outros dois.
- **Como:** cada um usa o formato de um idioma que o navegador conhece e que é igual ao seu no CLDR: alemão, tcheco e inglês. Um teste novo compara os 19 idiomas com o CLDR que vem no Node.
- **O que ficou de fora:** as datas do histórico de recordes seguem o formato do navegador nesses quatro idiomas.
- **Arquivos:** `src/i18n/idiomas.ts`, `src/textos.ts`, `src/i18n/numeros.test.ts` (novo) e as telas que mostram números.
- **Verificação:** vi a ficha da Costa Rica em azerbaijano. Nos outros três, conferi só o formato no navegador, sem abrir a ficha. Todas as etapas do `npm run check` passaram (400 testes).
- **Commit:** "Números com a pontuação certa nos 19 idiomas".

### Rodada 219 — Treinar os erros do Desafio diário
- **O que mudou:** no fim do Desafio diário aparece o botão "Treinar só os erros", que abre uma rodada só com as perguntas erradas. O mesmo botão aparece na revisão do dia (países e capitais) e no Desafio rápido do modo estudo.
- **Por quê:** esses três eram exceção; nos outros quizzes de perguntas o botão já existia.
- **A nota do dia não muda:** o treino é uma rodada à parte. O calendário e o placar continuam iguais.
- **O que ficou de fora:** quem sai do desafio no meio e continua depois, ou volta à tela mais tarde, não vê a lista de erros nem o botão, porque o app guarda só o placar. Os quizzes de ordem, os mapas de países-membros e a revisão de cidades continuam sem o botão.
- **Arquivos:** `src/perguntas/Perguntas.tsx`, `src/diario/Diario.tsx` e `src/telas.test.tsx`.
- **Verificação:** joguei o desafio na tela de celular: 7 erros viraram uma rodada de 7, a nota ficou igual e o voltar retornou ao calendário. Um teste novo faz o mesmo caminho até o fim. Não abri a revisão do dia nem o Desafio rápido. Todas as etapas do `npm run check` passaram (401 testes).
- **Commit:** "Treinar só os erros também no desafio diário".

### Rodada 220 — Erros do Desafio diário guardados (versão 0.99.0)
- **O que mudou:** a lista de perguntas erradas e o botão "Treinar só os erros" continuam no Desafio diário quando a pessoa sai da tela, fecha o app ou para no meio e continua depois.
- **Por quê:** antes o app guardava só o placar, e os erros sumiam ao sair.
- **Como:** o app guarda a posição das perguntas erradas. O mesmo dia gera sempre as mesmas perguntas.
- **O que ficou de fora:** desafios feitos antes desta versão continuam só com o placar. A lista vale para o dia de hoje, não para dias passados.
- **Versão:** 0.99.0 (código 128 no Android), com APK e exe novos.
- **Arquivos:** `src/diario/Diario.tsx`, `src/game/diario.ts`, `src/perguntas/Perguntas.tsx`, `src/telas.test.tsx` e os arquivos de versão.
- **Verificação:** joguei 4 perguntas, saí, continuei até o fim e recarreguei a página: os 7 erros estavam lá, na mesma ordem. Todas as etapas do `npm run check` passaram (401 testes).
- **Commit:** "Erros do desafio diário ficam guardados (0.99.0)".

