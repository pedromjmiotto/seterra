# Diário: rodadas 141 a 160

### Rodada 141 — Mais pontos turísticos e sítios do Patrimônio Mundial
- **O que mudou:**
  - "Ponto turístico famoso por país" passou de 20 para 59 lugares, como Portão de Brandemburgo, Burj Khalifa, Moais e Montanha da Mesa.
  - "Patrimônio Mundial por país" passou de 20 para 80 sítios, como Persépolis, Timbuktu, Baía de Ha Long e Delta do Okavango.
  - No Parque Nacional do Iguaçu, a Argentina nunca aparece como opção errada, porque tem um parque de mesmo nome do outro lado das cataratas.
- **Por quê:** com 20 lugares e 10 perguntas por rodada, os dois quizzes se repetiam já na segunda partida.
- **O que ficou de fora:** lugares divididos entre países ou em território disputado (Cataratas Vitória, Muro das Lamentações) e sítios que a Wikidata não confirmou como Patrimônio Mundial.
- **Arquivos:** `scripts/dados/build-lote3-memoria.mjs` e `build-nomes-vias.mjs`, `data/fontes/wikidata-lote3/nomes-vias.json`, `src/data/lote3Memoria.json` e `nomesVias.json`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** o país de cada lugar novo, e a condição de Patrimônio Mundial de cada sítio novo, foram conferidos na Wikidata. Uma rodada de cada quiz foi jogada no navegador em 360 px, em português, sem texto cortado. Todas as etapas do `npm run check` passaram (341 testes). A escolha dos lugares e os nomes em português são meus e pedem revisão.
- **Commit:** "Mais pontos turísticos e sítios do Patrimônio Mundial".

### Rodada 142 — Esportes, instrumentos e danças
- **O que mudou:**
  - "Esporte nacional" passou de 12 para 24 países, "Instrumento típico" de 12 para 35 e "Dança típica" de 7 para 35.
  - Os nomes aparecem no idioma do app quando a Wikidata tem o nome; sem ele, aparecem em inglês. Antes ficavam sempre em português.
  - Nas Filipinas, a resposta certa agora é Arnis, o esporte nacional por lei. Antes era Sepak takraw, que passou para a Malásia.
  - A Índia saiu do quiz de esportes, porque não tem esporte nacional oficial. "Sapateado irlandês" saiu das danças, porque o nome já dizia o país.
  - Uma opção que também combina com o país não aparece mais como errada. Exemplo: Cueca não aparece para a Argentina.
- **Por quê:** as danças tinham só 7 perguntas, havia uma resposta errada, e quem joga em outro idioma via nomes em português.
- **Arquivos:** `scripts/dados/build-lote3-memoria.mjs` e `build-nomes-vias.mjs`, `data/fontes/wikidata-lote3/nomes-vias.json`, `src/data/lote3Memoria.json` e `nomesVias.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em 360 px, em português, sem texto cortado. Um teste novo confere os três quizzes nos 19 idiomas. Todas as etapas do `npm run check` passaram (342 testes). A ligação de cada item com o país vem do meu conhecimento (exceção autorizada) e pede revisão.
- **Commit:** "Esportes, instrumentos e danças: mais países e nomes traduzidos".

### Rodada 143 — Nomes antigos, fronteiras e países extintos
- **O que mudou:**
  - "Nome antigo de país" e "Países que mudaram de nome" passaram para 24 nomes (eram 13 e 14) e usam a mesma lista. Suazilândia e Macedônia saíram, para as duas listas ficarem iguais.
  - "País que surgiu de outro" passou de 9 para 23 países, com no máximo três da mesma origem em cada rodada. O Sudão do Sul não é perguntado, porque o nome já dá a resposta.
  - "Países que deixaram de existir" passou de 7 para 13. O Zaire saiu, porque o país só mudou de nome.
  - Tudo aparece no idioma do app, ou em inglês quando falta tradução. Antes ficava em português.
  - Os títulos perderam "(últimos 50 anos)" e "(após 1990)" nos 19 idiomas, porque não batiam com as listas: Pérsia virou Irã em 1935.
- **Por quê:** listas curtas, nomes sem tradução e títulos com informação errada.
- **O que ficou de fora:** as moedas antigas continuam com 4 perguntas e em português.
- **Arquivos:** `scripts/dados/build-lote3-memoria.mjs` e `build-nomes-vias.mjs`, `data/fontes/wikidata-lote3/nomes-vias.json`, `src/data/lote3Memoria.json` e `nomesVias.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`.
- **Verificação:** uma rodada dos quatro quizzes foi jogada no navegador em 360 px, em português, sem texto cortado. Um teste novo confere os quatro nos 19 idiomas. Todas as etapas do `npm run check` passaram (343 testes). As listas vêm do meu conhecimento (exceção autorizada) e pedem revisão, assim como as traduções de Ceilão, Birmânia, Sião, Pérsia e Daomé.
- **Commit:** "Nomes antigos, fronteiras e países extintos: listas maiores e traduzidas".

### Rodada 144 — Moedas antigas
- **O que mudou:**
  - O quiz passou de 4 para 25 países, como Marco (Alemanha), Peseta (Espanha), Sucre (Equador) e Cruzeiro real (Brasil).
  - A pergunta agora é "qual era a moeda antes da atual?". Antes, falava da mudança de nome do país, e só 4 países cabiam nela. A pergunta e o título mudaram nos 19 idiomas.
  - Os nomes são curtos ("Lira", não "Lira italiana"), para não entregar o país, e estão traduzidos onde o nome muda.
  - Dólar rodesiano, Rúpia do Ceilão e Libra da Costa do Ouro saíram, porque não respondem à pergunta nova.
- **Por quê:** com 4 perguntas e as mesmas 4 opções, o quiz se resolvia por eliminação.
- **Arquivos:** `scripts/dados/build-lote3-memoria.mjs` e `build-nomes-vias.mjs`, `src/data/lote3Memoria.json` e `nomesVias.json`, `src/i18n/*.ts` (19), `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada foi jogada no navegador em 360 px, em português, sem texto cortado. O teste dos quizzes históricos agora cobre este também, nos 19 idiomas. Todas as etapas do `npm run check` passaram (343 testes). A lista e as traduções vêm do meu conhecimento (exceção autorizada) e pedem revisão.
- **Commit:** "Quiz de moedas antigas com 25 países".

### Rodada 145 — Pratos e animais símbolo traduzidos
- **O que mudou:**
  - Os quizzes "Prato típico por país" e "Animal símbolo por país" mostravam as opções em português em todos os idiomas. Agora usam o nome no idioma do app.
  - A ficha do país no modo de estudo usa os mesmos nomes.
  - Uma pergunta não aparece se o nome traduzido entregar o país.
  - Em inglês, o javali aparecia como "Pig". Agora é "Wild boar" ("Jabalí" em espanhol).
- **Por quê:** o resto do jogo é traduzido, e quem joga em outro idioma não entendia as opções.
- **O que ficou de fora:** onde a Wikidata não traz um nome comum, aparece o nome em inglês. São 377 nomes no total: francês, alemão e polonês têm uns 170 traduzidos, italiano 76, romeno 65, suaíli 44, hauçá 28, iorubá 22 e filipino 6. Parte dos que faltam são pratos com o mesmo nome em todo lugar, como "Sushi".
- **Arquivos:** `scripts/dados/build-nomes-simbolos.mjs` (novo), `data/fontes/wikidata-simbolos.json` (novo), `src/data/nomesSimbolos.json` (novo), `src/extras/Extras.tsx`, `src/estudo/Estudo.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em 360 px, em alemão, sem texto cortado. Um teste novo confere os dois nos 19 idiomas. Todas as etapas do `npm run check` passaram (345 testes). A ficha do país não foi aberta na tela.
- **Commit:** "Pratos e animais símbolo traduzidos".

### Rodada 146 — Pratos e animais símbolo corrigidos
- **O que mudou no prato principal, usado no quiz:**
  - Eram de outro país ou não combinavam: Lituânia (Cepelinai), Guiné (arroz com molho de folhas), Mali (Maafe), Guiné Equatorial (frango com molho de amendoim), Burundi (Ibiharage), Ilhas Salomão (pudim de mandioca), Antígua e Barbuda (Fungie com pepperpot), Lesoto (Papa de milho).
  - Era um animal, e não um prato: Dominica, que mostrava uma rã ameaçada (agora Callaloo), e Ilhas Marshall, que mostrava um peixe (agora Bwiro).
  - Trocados por um mais característico: Nepal (Dal bhat), Líbia (Bazin), Tajiquistão (Qurutob), Islândia (Hákarl), Irlanda (ensopado irlandês), Letônia (ervilhas cinzentas com bacon), Gâmbia (Domoda), Bahrein, Catar e Kuwait (Machboos).
- **Na ficha do país:** o segundo prato da Rússia era o frango à Kiev, da Ucrânia. Agora é Pelmeni.
- **Animais:** Dinamarca (cisne-branco), Papua-Nova Guiné (ave-do-paraíso) e Áustria (águia). A "águia-preta" da Áustria era traduzida como uma águia da Malásia.
- **Por quê:** o quiz ensinava respostas erradas.
- **Arquivos:** `data/fontes/simbolos-revisao.json`, `data/fontes/wikidata-simbolos.json`, `scripts/dados/build-nomes-simbolos.mjs`, `src/data/simbolosPaises.json`, `lote3.json` e `nomesSimbolos.json`, `src/extras/Extras.tsx`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em 360 px, em português, e a ficha da Dinamarca foi aberta. Todas as etapas do `npm run check` passaram (345 testes). As trocas vêm do meu conhecimento (exceção autorizada) e pedem revisão, principalmente Guiné Equatorial, Ilhas Salomão e Ilhas Marshall.
- **Commit:** "Pratos e animais símbolo corrigidos em 24 países".

### Rodada 147 — Nomes dos vulcões no idioma do app
- **O que mudou:** os dois quizzes de vulcões mostravam o nome em inglês em todos os idiomas. Agora 172 dos 396 vulcões têm nome próprio em pelo menos um idioma, como Vesúvio, Krakatoa e Teide em português, e Ätna em alemão. Os outros têm o mesmo nome em todo lugar ou não têm tradução na fonte.
- **Por quê:** quem joga em português conhece "Vesúvio", não "Vesuvius".
- **O que ficou de fora:**
  - Nomes muito diferentes do original, que costumam ser de uma cratera ou apelido local, e nomes que falam da ilha ou do lago.
  - Em todos os idiomas, St. Helens, Fuego, Kerinci e Koryaksky ficam com o nome original: os dois primeiros se confundiam com outro lugar em português, e os dois últimos tinham erro de grafia em português na fonte.
- **Arquivos:** `scripts/dados/build-nomes-vulcoes.mjs` (novo), `data/fontes/wikidata-nomes-vulcoes.json` (novo), `src/data/nomesVulcoes.json` (novo), `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em 360 px, em português, sem texto cortado. Um teste novo confere os nomes em português, húngaro e alemão. Todas as etapas do `npm run check` passaram (347 testes). Os outros idiomas não foram vistos na tela.
- **Commit:** "Nomes dos vulcões no idioma do app".

### Rodada 148 — Mares, montanhas e relevo em mais 8 idiomas
- **O que mudou:** nos quizzes de mares, montanhas, desertos, lagos, cordilheiras, penínsulas, golfos e ilhas (Caribe, Pacífico e Indonésia), os nomes saíam em inglês em romeno, tcheco, suaíli, hauçá, iorubá, azeri, uzbeque e filipino. Agora usam o nome no idioma, onde a Wikidata tem. Alguns nomes que faltavam nos outros idiomas também entraram.
- **Quanto foi coberto:** dos 48 mares e oceanos, têm nome próprio 48 em tcheco, suaíli e azeri, 47 em romeno, 45 em uzbeque, 15 em iorubá, 8 em hauçá e nenhum em filipino. No relevo a cobertura é menor: das 71 montanhas, por exemplo, 58 em tcheco, 44 em romeno e 21 em suaíli.
- **Por quê:** quem joga nesses idiomas via a pergunta traduzida e as respostas em inglês.
- **O que ficou de fora:** onde não há nome na fonte, continua o inglês. Em uzbeque, a Wikidata dá ao Mediterrâneo o mesmo nome do Mar Branco, então o Mediterrâneo fica em inglês.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `data/fontes/wikidata-relevo.json` (novo), `src/data/fisica.json`, `src/data/lugares.json`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** comparei os dados antes e depois: nenhum nome que já existia e nenhuma forma no mapa mudou. Uma rodada de mares, uma de penínsulas e uma de montanhas foram jogadas no navegador em 360 px, em tcheco, sem texto cortado. Um teste novo confere três nomes e que não há dois lugares diferentes com o mesmo nome num quiz. Todas as etapas do `npm run check` passaram (348 testes).
- **Commit:** "Mares, montanhas e relevo em mais 8 idiomas".

### Rodada 149 — Contagem de idiomas oficiais corrigida
- **O que mudou:**
  - Noruega: o jogo contava as duas formas escritas do norueguês como dois idiomas. Agora conta norueguês e sami, então "tem dois idiomas oficiais?" é "sim".
  - Jamaica: o patoá contava como oficial. O país saiu da pergunta de dois idiomas.
  - Etiópia e Lesoto, que reconheceram outros idiomas há pouco tempo, e Peru, Colômbia, Venezuela, Equador, México e Nicarágua, que reconhecem línguas indígenas em parte do território, saíram das perguntas em que a contagem é discutível.
- **Por quê:** o quiz marcava como erradas respostas certas ou discutíveis.
- **O que ficou como estava:** "mais de três idiomas oficiais" continua com só 5 países de resposta "sim" (África do Sul, Zimbábue, Suíça, Bolívia e Singapura), então eles se repetem muito.
- **Arquivos:** `scripts/dados/build-paises-idiomas.mjs`, `src/data/paisesIdiomas.json`, `src/extras/lugares.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** listei as respostas desses países em 150 rodadas de cada quiz. Os dois quizzes de contagem foram jogados no navegador em 360 px, em português. Todas as etapas do `npm run check` passaram (348 testes). O motivo de tirar cada país vem do meu conhecimento e pede revisão.
- **Commit:** "Contagem de idiomas oficiais corrigida".

### Rodada 150 — Religião com maioria folgada e pergunta do mar mais clara
- **O que mudou:**
  - "Religião majoritária": a Bósnia (52,3% e 45,2%) e os Países Baixos (50,6% e 42,1%) saíram. Agora só entra país em que a primeira religião tem mais de 50% e pelo menos 10 pontos de vantagem sobre a segunda. Ficaram 187 países.
  - "Países sem saída para o mar" em suaíli, hauçá e iorubá: a pergunta era "X não tem mar?", e não dava para saber o que "sim" queria dizer. Agora é "X é um país sem mar?".
- **Por quê:** os dados de religião são de 2010, e onde a diferença era pequena a resposta pode ter mudado.
- **O que conferi e estava certo:** as respostas de todos os países em "sem saída para o mar".
- **Arquivos:** `scripts/dados/build-religiao-majoritaria.mjs`, `src/data/religiaoMajoritaria.json`, `src/extras/religiao.test.ts`, `src/i18n/sw.ts`, `src/i18n/ha.ts`, `src/i18n/yo.ts`, `DATA_SOURCES.md`.
- **Verificação:** só esses dois países saíram dos dados. Joguei 5 perguntas em suaíli no navegador, em 360 px; hauçá e iorubá não foram vistos na tela. As três frases são tradução minha e pedem revisão de um falante. Todas as etapas do `npm run check` passaram (348 testes).
- **Commit:** "Religião com maioria folgada e pergunta do mar mais clara".

### Rodada 151 — Quiz de moedas sem entregar o país
- **O que mudou:** a resposta trazia o gentílico ("Moçambique: Metical moçambicano"), e dava para acertar sem saber. Agora a moeda de um país só aparece sem ele: "Metical", "Iene", "Peso", "Libra". Moeda de vários países continua com o nome inteiro: "Dólar americano", "Franco CFA de BEAC", "Dólar do Caribe Oriental".
- **Mais países:** Brasil, Chile, China, México e muitos outros estavam fora porque o nome completo entregava a resposta. Em português, o quiz agora pergunta sobre 181 países.
- **Opções erradas:** nenhuma é do mesmo tipo da certa. Quando a resposta é "Dólar", não aparece "Dólar australiano" ao lado.
- **O que ficou de fora:** azeri, uzbeque, hauçá e iorubá continuam com o nome completo, porque nesses idiomas a palavra muda de forma sem o país.
- **O que conferi e estava certo:** os membros de União Europeia, OTAN, OPEP, Mercosul, ASEAN, Liga Árabe, União Africana e Commonwealth. Os Emirados Árabes não estão na OPEP porque a fonte registra a saída em 1º de maio de 2026.
- **Arquivos:** `scripts/dados/build-moedas-curtas.mjs` (novo), `src/data/moedasCurtas.json` (novo), `src/extras/Extras.tsx`, `src/extras/entrega.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** listei os nomes cortados nos 15 idiomas e as respostas de 300 rodadas em português, alemão, sueco e hauçá. Joguei uma rodada em português no navegador, em 360 px, sem texto cortado. Todas as etapas do `npm run check` passaram (350 testes).
- **Commit:** "Quiz de moedas sem entregar o país".

### Rodada 152 — Quiz de idiomas sem entregar o país
- **O que mudou:** perguntas como "Japão: japonês", "Letônia: letão" e "Uzbequistão: uzbeque" saíram do quiz "Idiomas". O app já barrava "Polônia: polonês", mas só quando as primeiras letras eram iguais no idioma da tela. Agora compara também com o nome do país e o gentílico em inglês, e a regra funciona igual nos 19 idiomas.
- **Moedas:** a mesma regra vale em azeri, uzbeque, hauçá e iorubá, que mostram o nome completo da moeda. Neles o quiz ficou com cerca de 57 países e 7 ou 8 respostas diferentes.
- **Por quê:** dava para acertar só pela semelhança. Em suaíli era pior: o quiz tinha 188 países, quase todos com a resposta à vista, por causa do prefixo "Ki-".
- **Quanto ficou:** de 141 a 143 países em cada idioma. Em português eram 154, agora são 142.
- **O que ainda passa:** nomes muito curtos em alguns idiomas, como o do Laos em suaíli.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/entrega.test.ts`.
- **Verificação:** contei países e opções em 120 rodadas em cada um dos 19 idiomas; todas as perguntas têm 4 opções. Joguei uma rodada em português no navegador, em 360 px, sem texto cortado. Um teste novo cobre português, suaíli e iorubá. Todas as etapas do `npm run check` passaram (351 testes).
- **Commit:** "Quiz de idiomas sem entregar o país".

### Rodada 153 — Mares, montanhas e lagos com nomes do Brasil
- **O que mudou:**
  - "Mar das Caraíbas" virou "Mar do Caribe"; "Mar da Gronelândia", "Mar da Groenlândia"; "Deserto do Sara", "Deserto do Saara"; "Himalaias", "Himalaia"; "Corno de África", "Chifre da África"; "Andes", "Cordilheira dos Andes"; "Arábia", "Península Arábica"; "Monte Quénia", "Monte Quênia".
  - Mais de 80 lagos apareciam sem a palavra que diz o que são ("dos Bosques", "Eduardo", "Superior"). Agora é "Lago dos Bosques", "Lago Eduardo", "Lago Superior".
- **Por quê:** o português da Natural Earth é o de Portugal, e o app é em português do Brasil.
- **O que ficou de fora:** onde a Wikidata não tem rótulo brasileiro, o nome continua o mesmo ("Mar das Laquedivas", "Albufeira de Smallwood"). Ficaram como estavam, por escolha minha: Lago Nicarágua (a Wikidata diz "Cocibolca"), Tarawa, Península da Crimeia e Montanhas Altai.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `scripts/dados/build-nomes-picos.mjs`, `data/fontes/wikidata-relevo.json`, `src/data/lugares.json`, `src/data/fisica.json`, `src/data/nomesPicos.json`, `src/extras/rodadas.test.ts`, `src/extras/picos.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** comparei os dados antes e depois: só o nome em português mudou, sem mexer nas formas nem nos outros idiomas. Joguei uma rodada de mares e uma de lagos no navegador, em 360 px, sem texto cortado. Todas as etapas do `npm run check` passaram (352 testes).
- **Commit:** "Mares, montanhas e lagos com nomes do Brasil".

### Rodada 154 — Lagos desenhados como água nos mapas
- **O que mudou:** nos quizzes que destacam um lugar no mapa (lagos, rios, montanhas, desertos, mares, ilhas e outros), os lagos conhecidos agora aparecem em azul, como o mar.
- **Por quê:** o contorno dos países cobre os lagos. No mapa do Lago Erie, os outros Grandes Lagos apareciam como terra, e faltava a melhor referência para reconhecer o lugar.
- **Limite:** são os 147 lagos que o quiz já usa (Natural Earth); lagos menores continuam sem aparecer.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** vi o mapa do Lago Michigan e o do Rio St. Clair no navegador, em 360 px; os outros quizzes usam o mesmo mapa, mas não foram abertos. O toque na resposta levou de 1 a 16 ms no computador; não medi em celular. Todas as etapas do `npm run check` passaram (352 testes). Depois tirei uma classe sem uso e repeti lint, testes dos quizzes e build.
- **Commit:** "Lagos desenhados como água nos mapas".

### Rodada 155 — Rios com "Rio" no nome e lagos com "Lago" em espanhol
- **O que mudou:** em português, "Congo", "Ucayali" e "Uele" viraram "Rio Congo", "Rio Ucayali" e "Rio Uele", e "Rio Mississípi" virou "Rio Mississippi". Em espanhol, todos os rios levam "Río" e 114 lagos ganharam "Lago". Nomes de pontos turísticos que começavam com letra minúscula foram corrigidos, e "Auschwitz" virou "Auschwitz-Birkenau".
- **Por quê:** as opções misturavam nomes com e sem a palavra, e "Congo" ou "Níger" sozinho parecia o país.
- **O que ficou de fora:** represas, lagunas e nomes chineses com "Hu" seguem como na fonte em espanhol. "Kaliningradskiy Zaliv" continua em russo.
- **Arquivos:** `scripts/dados/build-nomes-lugares.mjs`, `scripts/dados/build-lugares.mjs`, `src/data/nomesLugares.json`, `src/data/lugares.json`, `src/extras/nomesLugares.test.ts`.
- **Verificação:** comparei os dados antes e depois: os outros idiomas não mudaram. Joguei uma rodada de rios em português e uma de lagos em espanhol, em 360 px. Todas as etapas do `npm run check` passaram (353 testes, um novo).
- **Commit:** "Rios e lagos com nome completo em português e espanhol".

### Rodada 156 — Quiz de lagos só com lagos conhecidos
- **O que mudou:** o quiz passou de 147 para 89 lagos. Só entra o lago com artigo em 30 ou mais Wikipédias. Os outros 58 continuam desenhados como água no mapa.
- **Por quê:** apareciam nomes que quase ninguém conhece ("Lago Yarroto Pervoye", "Lago Neyto", "Lago Scott") e lagunas com nome errado ("Lago Madre").
- **Exceções:** o Lago Eyre fica, porque o código dele na fonte é só o da metade norte, com 2 artigos. A represa de Kakhovka sai, porque a barragem se rompeu em 2023 (conhecimento do modelo).
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `data/fontes/wikidata-fama-lagos.json`, `src/data/lugares.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts`.
- **Verificação:** comparei os dados antes e depois: só entrou a marca de lago raro. Joguei uma rodada inteira em português, em 360 px. Todas as etapas do `npm run check` passaram (354 testes, um novo).
- **Commit:** "Quiz de lagos só com lagos conhecidos".

### Rodada 157 — Opções erradas dos lagos e ilhas vêm dos vizinhos
- **O que mudou:** nos quizzes de lagos, ilhas do Pacífico e ilhas da Indonésia, os lugares mais próximos agora podem aparecer como opção errada.
- **Por quê:** o app descartava os vizinhos a menos de uns 950 km, para evitar lugares que se sobrepõem. No Lago Alberto, isso tirava Vitória, Eduardo e Kivu, e sobravam lagos da Ásia, fáceis de descartar.
- **O que ficou de fora:** golfos e baías seguem com a regra antiga, porque uma baía pode ser parte de outra (James e Hudson).
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/lugares.test.ts`.
- **Verificação:** medi que nenhum lago ou ilha desses quizzes se sobrepõe a outro. Joguei uma rodada de cada um dos três, em português, em 360 px. O teste novo falha no código antigo. Todas as etapas do `npm run check` passaram (355 testes).
- **Notado para depois:** no quiz do Pacífico, o mapa de uma ilha isolada (Ua Pou) mostra só mar, sem nenhuma referência.
- **Commit:** "Opções erradas dos lagos e ilhas vêm dos vizinhos".

### Rodada 158 — Mapa do Pacífico com terra em volta
- **O que mudou:** no quiz de ilhas do Pacífico, o mapa agora abre até aparecer terra conhecida, como Austrália, Ásia, Nova Zelândia ou América.
- **Por quê:** o mapa ficava tão perto que, em ilhas isoladas, só se via mar e um círculo. Não havia como responder sem chutar.
- **Correção da rodada 157:** no Pacífico, voltei a tirar das opções as ilhas a menos de uns 950 km da certa. No mapa aberto, elas ficam quase no mesmo ponto. Lagos e ilhas da Indonésia seguem com os vizinhos.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** medi que as 46 ilhas têm terra grande no mapa. Vi três delas na tela, em 360 px. Todas as etapas do `npm run check` passaram (355 testes); não há teste automático para a escala do mapa.
- **Commit:** "Mapa do Pacífico com terra em volta".

### Rodada 159 — Cordilheiras, penínsulas e ilhas do Pacífico só com lugares conhecidos
- **O que mudou:** a medida dos lagos (artigo em 30 ou mais Wikipédias) passou a valer aqui também. Cordilheiras: de 222 para 115. Penínsulas: de 68 para 35. Ilhas do Pacífico: de 46 para 28. O título "Cordilheiras (todas)" virou "Cordilheiras" nos 19 idiomas.
- **Nomes corrigidos:** os Apeninos usavam, fora do português, o nome só do trecho da Ligúria. Em inglês, foram corrigidas as Montanhas Grampian, a Serra do Espinhaço, a Serra da Mantiqueira e as Montanhas de Hoggar.
- **Por quê:** apareciam nomes que quase ninguém conhece ("Cordilheira Yam-Alin'", "Península de Taygonos").
- **Exceções:** 13 lugares conhecidos ficam mesmo sem o número, porque a fonte os liga ao código errado ou a nenhum. A escolha é minha e fica para revisão.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `data/fontes/wikidata-fama.json` (antes `wikidata-fama-lagos.json`), `data/fontes/wikidata-relevo.json`, `src/data/lugares.json`, `src/data/fisica.json`, `src/extras/lugares.test.ts`, `src/i18n/*.ts`.
- **Verificação:** joguei uma rodada de penínsulas e uma de cordilheiras em português, em 360 px. Todas as etapas do `npm run check` passaram (356 testes). Depois mudei só o título e repeti lint, testes e build; o título novo não foi visto na tela.
- **Commit:** "Cordilheiras, penínsulas e ilhas do Pacífico só com lugares conhecidos".

### Rodada 160 — Desertos e principais cordilheiras só com lugares conhecidos; versão 0.93.0
- **O que mudou:** o critério de 30 Wikipédias vale também para os desertos (de 33 para 24) e as principais cordilheiras (de 71 para 55). A versão do app subiu para 0.93.0, com as melhorias das rodadas do branch.
- **Por quê:** apareciam nomes como "Sarïr Kalanshiyu ar Ramli al Kabi" e "‘Erg Chech". A versão nova é a do APK e do exe pedidos a cada 10 rodadas.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `src/data/fisica.json`, `src/extras/lugares.test.ts`, `package.json`, `package-lock.json`, `android/app/build.gradle`, `README.md`.
- **Verificação:** joguei uma rodada de cada quiz em português, em 360 px. Todas as etapas do `npm run check` passaram (356 testes). O APK e o exe são gerados depois deste commit.
- **Publicação:** nada foi enviado ao GitHub. O APK abre o site publicado, que continua na 0.92.0.
- **Commit:** "Desertos e principais cordilheiras só com lugares conhecidos (0.93.0)".

**Entrega da rodada 160 — APK e exe 0.93.0**
- **Correção:** `npm run dist` falhava, porque o `package.json` apontava para `scripts/dados/build-electron.mjs`. O arquivo tinha ido para `scripts/release/` numa reorganização antiga.
- **Exe:** `release/PeTerra-0.93.0-portable.exe` (143 MB). Abri o app empacotado (`win-unpacked`) num perfil separado, criei um usuário e entrei no quiz de desertos.
- **APK:** `PeTerra-0.93.0.apk`, versionCode 122, com o certificado igual ao de `assetlinks.json`. Não foi instalado em celular.
- **Commit:** "Caminho do script do exe corrigido".

