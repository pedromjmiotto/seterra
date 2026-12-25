# Diário: rodadas 61 a 80

### Rodada 61 — "Em que país fica": opções melhores e sem segunda resposta certa
- **O que mudou (1):** em ferrovias, canais, estreitos, pontos famosos e patrimônio, as opções erradas agora são do mesmo continente. Antes vinham do mundo todo, e a ferrovia Haramain (Arábia Saudita) aparecia com Kiribati.
- **O que mudou (2):** corrigi um erro de dado. 11 ferrovias e 2 canais passam por mais de um país, mas o projeto guardava um só. A Rail Baltica podia aparecer com Letônia e Estônia, e só a Letônia contava como certa. Os outros países agora ficam guardados e nunca aparecem como opção errada.
- **Por quê:** a mudança 1 sozinha faria o erro da 2 acontecer muito mais vezes, porque os países vizinhos estão no mesmo continente.
- **Fonte:** os países extras já estavam no arquivo do Wikidata guardado no projeto; o script é que ficava só com o último. O resto do `lote3.json` ficou idêntico.
- **Arquivos:** `scripts/dados/build-lote3.mjs`, `src/data/lote3.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts` (teste novo), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (47 arquivos, 264 testes). Não vi na tela.
- **Limite:** o arquivo da fonte foi cortado em 200 linhas na consulta, então pode faltar algum país de alguma ferrovia.
- **Commit:** "Em que país fica: opções do continente e lugares que cruzam fronteira".

### Rodada 62 — Montanhas, vulcões e pontos turísticos sem segunda resposta certa
- **Montanha mais alta:** 11 registros estavam repetidos, então o mesmo país podia cair duas vezes na rodada. As Maldivas tinham até uma cidade ("Cidade Addu", 2,4 m) como montanha mais alta. Agora há um pico por país, o de maior altitude na fonte. A Colômbia tem dois picos empatados: o segundo nunca aparece como opção errada. As opções erradas agora são montanhas do mesmo continente.
- **Vulcões:** "Cerro Azul" existe no Equador e no Chile. Os dois não aparecem mais juntos.
- **Pontos turísticos:** já vinham filtrados para um só país. Só mudei os lugares de Israel e Palestina: um nunca aparece como opção errada do outro, porque Jerusalém é disputada.
- **Arquivos:** `scripts/dados/build-lote3.mjs`, `src/data/lote3.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts` (3 testes novos), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (47 arquivos, 267 testes). Conferi que os registros de montanha vieram da fonte e que o resto do arquivo ficou idêntico. Não vi na tela.
- **Commit:** "Montanhas, vulcões e pontos: sem segunda resposta certa".

### Rodada 63 — Quiz "Forma de governo" refeito
- **O problema:** as opções eram os valores crus da fonte. Apareciam "apartheid" para a África do Sul, "império" para o México e "Democracia Herrenvolk" para a Libéria. "República" e "república parlamentarista" vinham juntas, então podia haver várias respostas certas. E tudo saía em português nos 19 idiomas.
- **O que mudou:** agora são sempre cinco opções que se excluem: monarquia constitucional, monarquia absoluta, república presidencialista, semipresidencialista e parlamentarista. A pergunta virou "Qual é a forma de governo de X?".
- **Países:** 92, só os que têm uma única categoria na fonte. 12 ficaram de fora porque o valor da fonte parece errado, antigo ou discutível (lista em `DATA_SOURCES.md`, para revisão).
- **Como:** o Opus definiu as categorias e os países de fora; o Sonnet programou e traduziu; o Opus revisou e trocou a pergunta em húngaro, que estava estranha.
- **Traduções para revisar:** principalmente iorubá, hauçá e suaíli.
- **Arquivos:** `src/extras/governo.ts` e `governo.test.ts` (novos), `src/extras/Extras.tsx`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (48 arquivos, 271 testes). Vi na tela em português, em tamanho de celular.
- **Commit:** "Forma de governo: cinco categorias que se excluem, traduzidas".

### Rodada 64 — Quiz de religião traduzido e equilibrado
- **Tradução:** as respostas ("Cristãos", "Muçulmanos"...) apareciam em português em todos os idiomas. Agora as 7 estão nos 19 idiomas e usam o nome da religião ("Cristianismo", "Islamismo"), que combina melhor com a pergunta. Escritas por mim; precisam de revisão nativa, principalmente hauçá, iorubá e suaíli.
- **Equilíbrio:** cerca de dois terços dos países têm maioria cristã, então chutar sempre a mesma resposta quase bastava. Agora cada rodada tem 4 países de maioria cristã, 3 de maioria muçulmana e 3 de outras.
- **Limite:** só 19 registros da fonte são de outras religiões ou sem religião, então esses 3 se repetem mais de uma rodada para outra.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/religiao.test.ts` (novo), `src/i18n/*.ts` (19), `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (49 arquivos, 273 testes). Não vi na tela.
- **Levantamento:** comparei as opções de todos os quizzes em português, inglês e alemão. Ainda ficam em português ou em grafia única: montanha mais alta, pico do continente, prato típico, animal símbolo, esportes, instrumentos, danças, moedas antigas, nomes antigos, países que mudaram de nome, fronteiras que mudaram, lagos, golfos e várias ilhas.
- **Commit:** "Religião: respostas traduzidas e rodada equilibrada".

### Rodada 65 — Nomes de montanhas no idioma do app
- **O problema:** nos quizzes "Montanha mais alta" e "Pico do continente", os picos apareciam em português em todos os idiomas ("Evereste" em alemão). A pergunta do continente também ("Ásia", "Europa").
- **O que mudou:** 195 picos ganharam o nome em cada idioma, tirado do Wikidata, a mesma fonte do quiz. O continente da pergunta agora é traduzido.
- **Limite:** onde o Wikidata não tem o nome no idioma, aparece em inglês. É comum em hauçá, iorubá, filipino, azerbaijano e uzbeque.
- **Escrito por mim:** só o nome "Antártida" nos 19 idiomas; precisa de revisão.
- **Arquivos:** `scripts/dados/build-nomes-picos.mjs`, `src/data/nomesPicos.json`, `data/fontes/wikidata-lote3/nomes-picos.json`, `src/extras/picos.test.ts` (novos), `src/extras/Extras.tsx`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (50 arquivos, 276 testes). Vi os dois quizzes na tela em alemão, e também o de religião da rodada 64.
- **Commit:** "Montanhas: nomes dos picos no idioma do app".

### Rodada 66 — Lagos e golfos com nome em português e no idioma do app
- **O problema:** em português, o quiz mostrava "Bay of Bengal" e "Great Bear Lake". O script lia o campo `NAME_PT`, mas nos lagos e golfos ele se chama `name_pt`.
- **Nomes:** lagos e golfos agora têm nome em português. Lagos, golfos, cordilheiras, penínsulas e ilhas também saem em francês, alemão, italiano, holandês, polonês, sueco, húngaro e indonésio. Nos outros 8 idiomas aparece o inglês.
- **Menos lagos:** eram 743, muitos desconhecidos. Ficaram os 147 mais importantes segundo a fonte, sem repetidos. O arquivo caiu de 2,7 MB para 1,8 MB.
- **Limite:** a fonte escreve alguns lagos sem a palavra "Lago" ("Grande Urso", "Vitória"). Deixei como está.
- **Falta:** montanhas, desertos, mares, rios e ilhas gregas usam outros scripts e continuam só em português, inglês e espanhol, ou em grafia única.
- **Erro no caminho:** rodei o `build-extras.mjs` antes de ler, e ele também consulta a internet e reescreve arquivos. Parei no meio; só o `src/data/pontos.json` tinha mudado, e voltei à versão commitada.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`, `src/extras/lugares.test.ts`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (50 arquivos, 277 testes). Vi os quizzes de golfos e lagos na tela em português.
- **Commit:** "Lagos e golfos: nomes traduzidos e só os lagos conhecidos".

### Rodada 67 — Montanhas, desertos e mares; códigos no lugar dos nomes em indonésio
- **Erro grave corrigido:** em indonésio, 12 quizzes (rios, lagos, montanhas, ilhas, pontos turísticos e outros) mostravam códigos como "Q200952" e "lago-51" no lugar dos nomes. O código do idioma indonésio é `id`, o mesmo nome do campo identificador do lugar. O erro é antigo.
- **Erro da rodada 66 corrigido:** pelo mesmo motivo, os nomes em indonésio tinham sobrescrito o identificador de parte dos lugares. Agora ficam em `nomeId`.
- **Mais idiomas:** montanhas, desertos e mares saem também em francês, alemão, italiano, holandês, polonês, sueco, húngaro e indonésio (Natural Earth).
- **Quiz de mares:** pergunta "Que mar ou oceano é esse?", mas tinha 24 golfos, baías, estreitos e canais. Saíram; ficaram 48.
- **Quiz de desertos:** saíram Punjab e Caatinga, que não são desertos; ficaram 33.
- **Script mais seguro:** essa parte saiu do `build-extras.mjs`, que usa a internet, e foi para o `build-lugares.mjs`, que não usa.
- **Falta:** rios e pontos turísticos continuam só em português, inglês e espanhol. Em indonésio, os nomes dos países aparecem em inglês.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `scripts/dados/build-extras.mjs`, `src/data/fisica.json`, `src/data/lugares.json`, `src/extras/Extras.tsx`, `src/i18n/idiomas.ts`, `src/textos.ts`, `src/extras/indonesio.test.ts` (novo), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** lint, testes (51 arquivos, 279 testes), validações e build passaram. Vi mares, lagos, rios e pontos turísticos na tela em indonésio.
- **Commit:** "Indonésio sem códigos no lugar dos nomes; mares e desertos revistos".

### Rodada 68 — Nomes de países em todos os idiomas
- **O problema:** só português, inglês e espanhol tinham nomes de países. Nos outros 16 idiomas, todos os países apareciam em inglês no app inteiro: quizzes, mapas, modo estudo e pesquisa.
- **O que mudou:** os 16 idiomas agora têm os nomes do CLDR, a base aberta do consórcio Unicode. Ficam num arquivo do projeto (74 KB), então funcionam sem internet e em qualquer aparelho.
- **Por que não o pacote já instalado:** ele traz nomes longos ou errados em alguns idiomas e não tem iorubá nem filipino.
- **Limite:** em filipino, 84% dos nomes são iguais aos do inglês na própria fonte.
- **Falta:** no modo de digitar, os apelidos aceitos (como "EUA") só existem em português, inglês e espanhol.
- **Arquivos:** `scripts/dados/build-nomes-paises.mjs` e `src/data/nomesPaisesCldr.json` (novos), `src/data/nomesPaises.ts`, `src/data/nomesPaises.test.ts`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (51 arquivos, 282 testes). Vi dois quizzes na tela em indonésio.
- **Commit:** "Nomes de países traduzidos nos 19 idiomas".

### Rodada 69 — Digitar nomes de países em todos os idiomas
- **O problema:** no modo digitar, os 16 idiomas que ganharam nomes de países na rodada 68 só aceitavam o nome exato. Em alemão, "Elfenbeinküste" e "USA" eram recusados. Em francês era preciso digitar "Myanmar Birmanie". Em polonês, "Bialorus" sem o ł não valia.
- **Outros nomes:** 15 dos 16 idiomas agora aceitam nomes alternativos, tirados de fontes abertas. Em iorubá não há fonte com outros nomes.
- **Letras especiais:** ł, ø, đ, ß, æ, œ, ı, ə, ɓ, ɗ, ƙ e ƴ valem também como letra simples. Isso vale para todos os idiomas e para as pesquisas.
- **Congo:** "Congo" sozinho não é aceito como apelido, porque há dois países. Em polonês e hauçá continua valendo para a República do Congo, que tem esse nome na fonte.
- **Capitais:** conferi a cobertura. Há entre 166 e 193 países com capital traduzida em cada idioma; onde falta, aparece em inglês ou português.
- **Arquivos:** `src/game/normalizar.ts`, `src/data/nomesAceitos.json`, `src/data/nomesAceitos.test.ts` (novos), `src/game/typeMode.ts`, `src/data/aliases.ts`, `scripts/dados/build-nomes-paises.mjs`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (52 arquivos, 286 testes). Não vi na tela; os testes usam as mesmas funções do jogo.
- **Commit:** "Digitar: outros nomes e letras simples em todos os idiomas".

### Rodada 70 — Rios e pontos turísticos no idioma do app
- **O problema:** rios e pontos turísticos só tinham nome em português, inglês e espanhol. Nos outros 16 idiomas apareciam em inglês.
- **O que mudou:** os 230 lugares usam agora o nome do Wikidata em cada idioma ("Donau", "Freiheitsstatue").
- **Limite:** onde o Wikidata não tem o nome, aparece em inglês. Isso vale para todos em filipino e para muitos em iorubá, hauçá, suaíli e uzbeque.
- **Respostas entregues:** alguns pontos tinham o nome do país na pergunta, como "Grande Zimbabwe" e "Ilha de Moçambique". Saíram do quiz.
- **Arquivos:** `scripts/dados/build-nomes-lugares.mjs`, `src/data/nomesLugares.json`, `data/fontes/wikidata-lote3/nomes-lugares.json`, `src/extras/nomesLugares.test.ts` (novos), `src/extras/Extras.tsx`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (53 arquivos, 289 testes). Vi os dois quizzes na tela em alemão.
- **Commit:** "Rios e pontos turísticos no idioma do app".

### Rodada 71 — Perguntas que entregavam a resposta
- **O problema:** em português, 59 de 168 perguntas de moedas e 47 de 169 de idiomas traziam o país na própria resposta ("Chile" → "Peso chileno", "Polônia" → "polonês"). Havia casos isolados em montanhas, canais, ferrovias, vulcões, pontos turísticos, sítios, pratos e animais ("Canal do Panamá", "Monte Camarões").
- **O que mudou:** uma regra única compara o começo das palavras e tira essas perguntas do sorteio, em todos os idiomas.
- **Moedas:** restam cerca de 80 países em português. As opções erradas agora só vêm de moedas que são resposta de algum país, para "Euro" não se destacar. País em que uma das moedas entrega a resposta sai inteiro, para uma moeda secundária não virar resposta.
- **Limites:** gentílico de raiz diferente ainda passa ("Iene japonês"). Euro e franco CFA aparecem mais vezes do que antes. Esportes, danças e nomes antigos não usam a regra, porque têm poucas perguntas.
- **Arquivos:** `src/extras/entrega.ts` e `entrega.test.ts` (novos), `src/extras/Extras.tsx`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (54 arquivos, 291 testes). Li uma amostra das rodadas de moedas e idiomas, mas não vi na tela.
- **Commit:** "Perguntas não entregam mais o país no nome da resposta".

### Rodada 72 — Canais, ferrovias e estreitos no idioma do app
- **O problema:** os nomes só existiam em português, e a pergunta em inglês saía "In which country is the do Panamá railway?".
- **O que mudou:** 97 dos 98 lugares usam o nome do Wikidata em cada idioma ("Nord-Ostsee-Kanal", "Ligne de Semmering").
- **Pergunta:** os três quizzes usam agora "Em que país fica: …?", que já existia nos 19 idiomas. Evita artigo errado e "Railway railway". Os três moldes antigos foram apagados.
- **Segunda resposta certa:** há um "Canal du Centre" na França e outro na Bélgica. Um não aparece mais como erro do outro.
- **Limite:** onde o Wikidata não tem o nome, aparece em inglês (quase todos em filipino, iorubá, hauçá e suaíli). O "Canal through Walcheren" saiu, por não ter sido achado. Estreitos continua com 3 perguntas.
- **Arquivos:** `scripts/dados/build-nomes-vias.mjs`, `src/data/nomesVias.json`, `data/fontes/wikidata-lote3/nomes-vias.json`, `src/extras/nomesVias.test.ts` (novos), `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, os 19 arquivos de `src/i18n/`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (55 arquivos, 293 testes). Li amostras em português, inglês, polonês e suaíli, mas não vi na tela.
- **Commit:** "Canais, ferrovias e estreitos no idioma do app".

### Rodada 73 — Pontos famosos e Patrimônio Mundial no idioma do app
- **O problema:** os dois quizzes mostravam os nomes em português em todos os idiomas.
- **O que mudou:** 35 lugares usam o nome do Wikidata em cada idioma ("Eiffelturm", "Wieża Eiffla"). A pergunta também é agora "Em que país fica: …?", e os dois moldes antigos foram apagados.
- **Centros históricos:** nos outros idiomas, vários aparecem com o nome da cidade ("Edinburgh"), porque o oficial fica vago ("Old Town").
- **Erro meu corrigido:** desde as rodadas 65 e 70, Monte Fuji, Olímpia e Nessebar podiam aparecer em japonês, grego ou cirílico em suaíli, hauçá, iorubá, filipino, azerbaijano e uzbeque. Agora aparecem em inglês, e um teste impede a volta.
- **Teste instável corrigido:** o teste da rodada 70 falhava ao acaso, por sortear poucas rodadas. Agora sorteia até achar o nome.
- **Limites:** ficam 19 pontos e 17 sítios, por causa da regra da rodada 71. Onde falta o nome no idioma, aparece em inglês.
- **Arquivos:** `scripts/dados/nome-wikidata.mjs` (novo), `build-nomes-vias.mjs`, `build-nomes-lugares.mjs`, `build-nomes-picos.mjs`, os três arquivos de nomes em `src/data/`, `data/fontes/wikidata-lote3/nomes-vias.json`, `src/extras/Extras.tsx`, `nomesVias.test.ts`, `nomesLugares.test.ts`, os 19 arquivos de `src/i18n/`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (55 arquivos, 294 testes), e os testes de nomes passaram 8 vezes seguidas. Li todas as perguntas em português, inglês, alemão e filipino, mas não vi na tela.
- **Commit:** "Pontos famosos e Patrimônio Mundial no idioma do app".

### Rodada 74 — Perguntas sem artigo errado
- **O problema:** saía "Qual é o prato típico de Estados Unidos?" e "símbolo de Sudão". Francês e italiano tinham o mesmo erro ("de Soudan", "di Sudan"). As fontes dos nomes não trazem o artigo.
- **O que mudou:** as perguntas põem o país na frente, como o quiz de moedas já fazia: "Estados Unidos: qual é o prato típico?". São 31 frases em português e 32 em francês e italiano. Evita também "Bolívia foi criado".
- **Rota e fronteira:** agora dizem "Vá pelos vizinhos: Suécia → Jordânia" e "Toque em um vizinho deste país: Brasil".
- **Limites:** alemão, romeno e outros idiomas não foram mexidos. As frases em francês e italiano são minhas e pedem revisão de um falante nativo.
- **Arquivos:** `src/i18n/pt.ts`, `fr.ts`, `it.ts`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (55 arquivos, 294 testes). Vi na tela, em tamanho de celular e em português, 21 quizzes com as frases novas e os 10 das rodadas 71 a 73.
- **Commit:** "Perguntas sem artigo errado antes do país".

### Rodada 75 — Nome do quiz durante a partida
- **O problema:** ao abrir um dos "Mais quizzes", a tela só tinha uma seta solta no topo. Não dava para saber qual quiz estava aberto.
- **O que mudou:** a partida usa a mesma faixa azul das outras telas, com o nome do quiz e o botão de voltar.
- **Repetições retiradas:** o título dobrado em "Ordem por população" e a segunda seta de voltar em "Bandeiras > Estados", que já tem cabeçalho e abas.
- **Código:** o cabeçalho fica num só lugar, em vez de sete setas espalhadas.
- **Arquivos:** `src/extras/Extras.tsx`, `src/App.tsx`, `src/perguntas/Perguntas.css`, os 19 arquivos de `src/i18n/`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (55 arquivos, 294 testes). Vi cinco telas em tamanho de celular e uma em tela larga, e o voltar funcionou.
- **Commit:** "Nome do quiz no cabeçalho durante a partida".

### Rodada 76 — Membros errados de organizações
- **O problema:** o quiz aceitava como certos cinco países que não são membros: Reino Unido (União Europeia), México (Mercosul), Angola, Indonésia e Emirados Árabes (OPEP). O script nunca olhou a data de saída.
- **O que mudou:** os membros foram baixados de novo do Wikidata, com a data de saída, e quem já saiu ficou de fora.
- **Pergunta sem sentido:** "Organização de cada país" perguntava "A qual destas organizações este país pertence?" sem dizer o país. Agora o nome vem na frente.
- **Duas respostas certas:** a Venezuela está no Mercosul e na OPEP, e só uma era aceita. Saiu desse quiz.
- **Para revisar:** a Venezuela está suspensa do Mercosul, mas o quiz do mapa ainda a aceita como membro.
- **Arquivos:** `scripts/dados/baixar-organizacoes.mjs`, `data/fontes/wikidata-lote3/organizacoes.json`, `src/extras/organizacoes.test.ts` (novos), `scripts/dados/build-quiz-paises.mjs`, `src/data/quizPaises.json`, `src/extras/Extras.tsx`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (56 arquivos, 296 testes). Nenhum outro dado dos países mudou. Vi o quiz de organizações na tela.
- **Commit:** "Só membros atuais nos quizzes de organizações".

### Rodada 77 — Quizzes de tocar no mapa
- **Mapa pequeno:** os quizzes de membros (União Europeia, Mercosul, OPEP) e de fronteiras (Brasil, China, Rússia, Índia, Alemanha) mostravam o mundo inteiro bem pequeno, sem zoom. Agora usam o mesmo mapa do resto do app, com zoom, e abrem no continente quando quase todas as respostas são dele. A OPEP continua no mundo.
- **Resposta repetida:** dava para tocar no mesmo país nas 10 rodadas e acertar tudo. Agora cada país vale uma vez e fica marcado. A rodada termina com 10 países, ou com todos, se forem menos (Mercosul 6, vizinhos do Brasil 9).
- **Nome do país tocado:** aparece no acerto e no erro. Antes, o erro não dizia em que país a pessoa tocou.
- **Textos apagados:** as frases "Isso mesmo…" e "Esse país não é membro…" saíram dos 19 idiomas, porque ficaram sem uso.
- **Fora da contagem:** a Guiana Francesa (vizinha do Brasil), Hong Kong e Macau (vizinhos da China) não são países do app. Tocar na Guiana Francesa não faz nada.
- **Arquivos:** `src/extras/mapaDosMembros.ts` e `src/extras/mapaDosMembros.test.ts` (novos), `src/extras/Extras.tsx`, `src/i18n/*.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (57 arquivos, 298 testes). Joguei a rodada do Brasil até o fim no tamanho de computador; no celular, vi Mercosul, União Europeia e OPEP abertos. China, Rússia, Índia e Alemanha não foram abertos na tela.
- **Commit:** "Mapa com zoom e sem repetição nos quizzes de tocar no mapa".

### Rodada 78 — O mapa abre no lugar certo
- **O problema:** no celular, o quiz da Europa abria em cima da Rússia, e o da América do Norte e Central abria na costa oeste, com a América Central fora da tela. O mapa abria no meio entre as duas pontas, e um país muito comprido ou um território distante puxava tudo.
- **O que mudou:** quando o quiz não cabe na largura da tela, o mapa abre onde os países se concentram, com cada país pesando igual. Quando cabe, nada muda.
- **Fronteiras da Rússia:** abria no mundo inteiro, bem pequeno. Agora abre na Europa e na Ásia, onde estão todos os vizinhos dela.
- **Fronteiras da Alemanha e União Europeia:** a Europa ficou no centro do mapa.
- **Ainda falta:** o cartão com o nome do país cobre o sul do mapa na abertura (por exemplo, Grécia e Panamá).
- **Arquivos:** `src/components/GeoMap.tsx`, `src/extras/mapaDosMembros.ts`, `src/extras/mapaDosMembros.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (57 arquivos, 298 testes). Vi no celular Europa, América do Norte e Central, Ásia, África e Oceania, e no tamanho de computador as duas primeiras. Os mapas de estados e o modo estudo usam o mesmo código e não foram abertos.
- **Commit:** "Mapa de continente abre onde os países se concentram".

### Rodada 79 — Nada escondido embaixo no mapa
- **Quiz de clicar:** o cartão com o nome do país cobria o sul do mapa (Grécia, sul da Itália, Panamá), e no zoom inicial não dava para arrastar para cima. Agora o mapa se ajusta ao espaço acima do cartão.
- **Quiz de digitar:** no celular, os botões de zoom ficavam por baixo do botão "Enviar". Foram para o topo, à direita.
- **Conferido da rodada 78:** o quiz de estados do Brasil e o modo estudo da Europa Ocidental abrem no lugar certo.
- **Para uma próxima rodada:** no celular, o Brasil abre pequeno no quiz de estados.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (57 arquivos, 298 testes). Depois tirei duas linhas repetidas do CSS e refiz só o build. Vi no celular Europa, as duas Américas, mundo, digitar, estados do Brasil e estudo; no tamanho de computador, a Europa.
- **Commit:** "Mapa do quiz não fica escondido pelo cartão nem os botões pelo Enviar".

### Rodada 80 — Mapas de estados abrem no país certo
- **O problema:** os mapas de estados abriam de polo a polo, sempre centrados no equador. A Áustria abria na costa da África, sem aparecer na tela; El Salvador e Chile ficavam minúsculos.
- **O que mudou:** o mapa abre ajustado ao próprio país, com um pouco dos vizinhos em volta. Vale para o quiz de estados, o de capitais, a escolha do estado e o quiz de cidades (ajustado ao estado). Os Estados Unidos, a Espanha e Portugal já abriam assim.
- **Toque duplo:** nos mapas que já abriam aproximados, ele nunca aproximava. Agora aproxima, e o toque duplo seguinte volta ao início.
- **Limite:** países de ilhas muito espalhadas (Bahamas, Maldivas, Seicheles) mostram todas as ilhas, então cada uma continua pequena.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/GeoMap.tsx`, `src/dominio/DominioAmerica.tsx`, `src/components/enquadrarPais.test.ts` (novo).
- **Verificação:** todas as etapas do `npm run check` passaram (58 arquivos, 299 testes). O teste novo confere que todos os estados ficam dentro da tela em todos os países com arquivo de estados, menos Espanha e Portugal, que têm teste próprio. Vi no celular Áustria, El Salvador, Chile, Brasil, França, Rússia e as cidades do Tirol; no tamanho de computador, o Brasil.
- **Commit:** "Mapas de estados e cidades abrem ajustados ao país".

