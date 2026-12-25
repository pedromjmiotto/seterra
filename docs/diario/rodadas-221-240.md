# Diário: rodadas 221 a 240

### Rodada 221 — Títulos longos cabem no celular
- **O que mudou:** no celular, títulos com palavra muito longa, como "Unabhängigkeitsjahr" em alemão, cabem inteiros na faixa azul. O desenho ao lado do título some só nesses casos.
- **Por quê:** em 7 quizzes de "Mais quizzes" (6 em alemão e 1 em húngaro), o título não encolhia. Em 6 deles a tela rolava para o lado em celular estreito com letra grande.
- **Correção da rodada 217:** ali anotei que o calendário em alemão rolava para o lado. Era só 1 pixel de arredondamento.
- **O que ficou de fora:** os títulos dos 70 quizzes foram medidos em alemão, húngaro e holandês, não nos 19 idiomas.
- **Arquivos:** `src/index.css` e `src/components/Cabecalho.tsx`.
- **Verificação:** com letra grande, medi 14 telas principais em 8 idiomas (320 pixels), sem problema. Depois da correção, medi os 70 quizzes em alemão e holandês (360 pixels) e os 6 piores em 5 idiomas (320 pixels): nada cortado nem fora da tela. Todas as etapas do `npm run check` passaram (401 testes).
- **Commit:** "Títulos longos cabem na faixa azul do celular".

### Rodada 222 — "Em qual estado fica Springfield?"
- **O que mudou:** na revisão de cidades do modo estudo, vale qualquer estado que tenha uma cidade com aquele nome. Quem desiste vê todos os estados certos.
- **Por quê:** só valia o estado de onde a pergunta tinha vindo. "Springfield" existe em 7 estados das nossas listas, e 6 respostas certas davam erro. São 4.337 nomes repetidos dentro do mesmo país.
- **O que ficou de fora:** cidades fora das listas do jogo não contam. A pergunta continua dizendo "estado" também em países com províncias ou departamentos.
- **Arquivos:** `src/estudo/Estudo.tsx`, `src/game/revisao.ts`, `src/data/cidadesRepetidas.json` (novo, 46 KB compactado, só carrega no modo estudo), `src/data/partesPaises.test.ts`, `src/game/revisao.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** na tela, "Missouri" valeu para a Springfield guardada como Illinois, "Rio Grande do Norte" valeu para São Gonçalo do Amarante, e "Texas" continuou errado. Todas as etapas do `npm run check` passaram (404 testes).
- **Commit:** "Revisão aceita todos os estados com a cidade perguntada".

### Rodada 223 — Bandeiras iguais
- **O que mudou:** ao digitar o país da bandeira, "Romênia" vale para a do Chade, e "Indonésia" vale para a de Mônaco, e vice-versa. Depois da resposta, o jogo mostra os dois nomes.
- **Por quê:** essas bandeiras são iguais a olho nu. Quem digitava o outro país levava erro sem ter como saber.
- **O que ficou de fora:** pares só parecidos, como Austrália e Nova Zelândia, continuam valendo um só, porque dá para distinguir. Nas perguntas de escolha nada mudou: as opções vêm da mesma região, e esses pares são de regiões diferentes. A lista de erros do fim mostra só o país sorteado.
- **Arquivos:** `src/game/perguntas.ts`, `src/perguntas/Perguntas.tsx` e `src/game/perguntas.test.ts`.
- **Verificação:** comparei por computador todas as bandeiras de países e as 116 de estados e regiões; nas de estados, nenhum par é igual. Teste novo nos 19 idiomas. Na tela, "Romênia" valeu para a bandeira do Chade. Todas as etapas do `npm run check` passaram (405 testes).
- **Commit:** "Bandeiras iguais aceitam os dois países ao digitar".

### Rodada 224 — Revisão de cidades guarda na hora
- **O que mudou:** a revisão de cidades do modo estudo guarda o resultado assim que a pessoa acerta ou desiste. Ela também ganhou som, ✓ verde, ✗ vermelho e o aviso de acerto depois de erro.
- **Por quê:** o resultado só era guardado ao tocar em "Próxima". Quem desistia e saía da tela perdia o registro. A tela também respondia diferente das outras perguntas digitadas.
- **O que ficou de fora:** um palpite errado sem acertar nem desistir ainda não é guardado, igual às outras perguntas digitadas. A revisão de cidades continua sem lista de erros no fim.
- **Arquivos:** `src/estudo/Estudo.tsx` e `src/telas.test.tsx`.
- **Verificação:** teste novo com três cidades, conferindo o registro antes de "Próxima" e a ordem das perguntas. Vi na tela o acerto depois de erro e a desistência, em 360 px. Não ouvi os sons. Todas as etapas do `npm run check` passaram (406 testes).
- **Commit:** "Revisão de cidades guarda a resposta na hora".

### Rodada 225 — Rios que as pessoas conhecem
- **O que mudou:** o quiz de rios passou de 48 para 116 rios. Entraram Reno, Tejo, Tigre, Ural, Don, Pó, São Francisco, Tocantins, Negro, Uruguai, Paraguai e outros. Saíram 9 pouco conhecidos, como Madison e St. Clair. A opção de mostrar rios no mapa usa a mesma lista.
- **Por quê:** era o único quiz de lugares sem filtro de fama, e faltavam rios famosos porque o gerador só olhava os 48 que a fonte põe no topo e casavam pelo nome.
- **Erro antigo corrigido:** o traçado do Paraná incluía o Rio Paraguai inteiro, porque a fonte dá o mesmo nome aos dois. O Snake também vinha com o nome de Columbia.
- **O que ficou de fora:** Tapajós, Mamoré e outros com menos de 50 Wikipédias. O São Lourenço só tem 106 km de traçado na fonte. Em filipino não há nomes na fonte, então aparecem em inglês; em iorubá e hauçá, quase todos.
- **Antes disso:** sorteei todos os quizzes 60 vezes à procura de perguntas com duas respostas certas, e não achei nenhuma.
- **Arquivos:** `scripts/dados/build-rios.mjs`, `scripts/dados/build-nomes-lugares.mjs`, `src/data/rios.json`, `src/data/nomesLugares.json`, `data/fontes/wikidata-rios.json` (novo), `data/fontes/wikidata-lote3/nomes-lugares.json` e `src/extras/nomesLugares.test.ts`.
- **Verificação:** desenhei todos os rios num mapa e conferi os traçados; foi assim que apareceu o erro do Paraná. Joguei três perguntas na tela antes de separar o Paraguai. Todas as etapas do `npm run check` passaram (407 testes). O arquivo pesa cerca de 130 KB compactado (antes, 100 KB).
- **Commit:** "Quiz de rios com 116 rios conhecidos".

### Rodada 226 — Oceanos inteiros e uma cordilheira trocada
- **O que mudou:** no quiz de oceanos e mares, o Atlântico e o Pacífico aparecem inteiros, e as opções erradas de um oceano são outros oceanos. A "Cordilheira Branca" saiu dos dois quizzes de cordilheiras. Em inglês, o Lago Vitória deixou de se chamar "Nyanza".
- **Por quê:** o mapa só pintava a metade norte dos dois oceanos. Com mares como opções, a única resposta com a palavra "Oceano" entregava a certa. E a fonte dava o nome de Cordilheira Branca a duas faixas da Cordilheira Central, uma delas na Colômbia; a verdadeira fica no Peru e é bem menor.
- **O que ficou de fora:** a verdadeira Cordilheira Branca não tem contorno na fonte. Nos dois oceanos aparece uma linha fina no equador, onde as metades se juntam, e outra no Pacífico, em 180°.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `src/data/fisica.json`, `src/data/lugares.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** desenhei num mapa todos os desertos, mares, cordilheiras, penínsulas, golfos e lagos que viram pergunta. Vi os dois oceanos na tela; a troca das opções veio depois e só foi conferida pelo teste. Todas as etapas do `npm run check` passaram (408 testes).
- **Commit:** "Oceanos inteiros no quiz e cordilheira errada fora".

### Rodada 227 — Ilhas do Caribe: de 7 para 31
- **O que mudou:** o quiz de ilhas do Caribe ganhou 24 ilhas, como Barbados, Aruba, Curaçau, Martinica e Santa Lúcia. No fundo do mapa aparecem também as ilhas vizinhas que são territórios, como Porto Rico e Guadalupe. O quiz de ilhas do Pacífico ganhou o mesmo fundo.
- **Por quê:** com 7 ilhas, a rodada tinha só 7 perguntas, sempre as mesmas. E o mapa de fundo só trazia países: uma ilha vizinha que é território sumia.
- **O que ficou de fora:** Guadalupe, Ilhas Virgens e Grande Caimão só aparecem no mapa, sem virar pergunta. Bonaire, Martinica, Porto Rico e Anguilla entraram por escolha minha, porque a fonte as cadastra como território.
- **Arquivos:** `scripts/dados/build-ilhas-caribe.mjs`, `data/fontes/wikidata-ilhas-caribe.json`, `src/data/ilhasCaribe.json`, `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** desenhei as ilhas dos quatro quizzes de ilhas num mapa. Conferi por programa até 20 cidades de cada estado: nenhuma das 58.442 cai a mais de 8 km do estado dela. Vi Saba e Porto Rico na tela do celular simulado; o fundo novo do Pacífico não vi na tela. Todas as etapas do `npm run check` passaram (410 testes).
- **Commit:** "Ilhas do Caribe com 31 ilhas e vizinhas no mapa".

### Rodada 228 — Ilhas do Pacífico conhecidas
- **O que mudou:** o quiz de ilhas do Pacífico agora pergunta as 36 ilhas mais conhecidas, como Taiti, Guam, Ilha de Páscoa, Nova Guiné, Oahu e Maui. Ilhas obscuras, como Nukufetau, Enewetak e Atol Johnston, deixaram de ser pergunta.
- **Por quê:** a lista antiga vinha da ordem da fonte, e não da fama. Perguntava atóis que quase ninguém conhece e não tinha Taiti.
- **O que ficou de fora:** Moorea, Pohnpei, Rota, Tutuila, Huahine, Aitutaki, Tubuai e Futuna saíram das perguntas por terem menos de 45 artigos; continuam desenhadas no mapa. As ilhas da Indonésia não mudaram.
- **Arquivos:** `scripts/dados/build-ilhas-caribe-pacifico.mjs` (antes `build-ilhas-caribe.mjs`), `data/fontes/wikidata-ilhas-pacifico.json`, `src/data/ilhasPacifico.json`, `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** vi Taiti, Vanua Levu e Ilha de Páscoa na tela do celular simulado. Nenhum nome se repete em nenhum dos 19 idiomas. Todas as etapas do `npm run check` passaram (412 testes). Durante a rodada escrevi por engano por cima de `scripts/dados/build-ilhas.mjs`; o original estava no git e foi restaurado igual.
- **Commit:** "Ilhas do Pacífico só com as conhecidas".

### Rodada 229 — Penínsulas famosas que faltavam
- **O que mudou:** o quiz de penínsulas ganhou a Península Ibérica, a Anatólia, a Jutlândia e a Bretanha. O Cabo Chelyuskin deixou de ser pergunta. São 38 penínsulas.
- **Por quê:** a fonte marca essas quatro como planalto ou região, e por isso o quiz não as pegava. E Chelyuskin é um cabo, dentro da península de Taimir, que já é pergunta.
- **O que ficou de fora:** a Península Itálica e a do Sinai não têm contorno na fonte.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`, `data/fontes/wikidata-relevo.json`, `src/extras/lugares.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** vi a Ibérica, a Jutlândia e a Anatólia na tela do celular simulado; a Bretanha só foi conferida pelo teste. Nenhum nome se repete nos 19 idiomas. Todas as etapas do `npm run check` passaram (412 testes).
- **Commit:** "Penínsulas famosas que faltavam no quiz".

### Rodada 230 — Cordilheiras que não eram cordilheiras (versão 0.100.0)
- **O que mudou:** a geleira Vatnajökull e a região de Hadramaute saíram das perguntas de cordilheira, e o planalto de Tassili n'Ajjer saiu das de deserto. "Monte Wuyi" virou "Montes Wuyi". Em uzbeque, o animal "TAKIN" deixou de aparecer em maiúsculas.
- **Por quê:** a fonte põe esses três lugares na categoria errada, e o quiz perguntava "que cordilheira é essa?" mostrando uma geleira.
- **Versão:** 0.100.0 (código 129 no Android), com APK e exe novos.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `scripts/dados/build-nomes-simbolos.mjs`, `src/data/lugares.json`, `src/data/fisica.json`, `src/data/nomesSimbolos.json`, `src/extras/lugares.test.ts`, `DATA_SOURCES.md` e os arquivos de versão.
- **Verificação:** li as listas de cordilheiras, desertos e mares que viram pergunta. Todas as etapas do `npm run check` passaram (412 testes). Não vi a mudança na tela.
- **Commit:** "Cordilheiras e desertos só com o que é (0.100.0)".

### Rodada 231 — Fim da revisão de cidades mostra os erros
- **O que mudou:** a revisão de cidades agora termina com uma tela de resultado: quantas você acertou, quais errou com o estado certo ao lado, e o botão "Treinar só os erros".
- **Por quê:** depois da última cidade, a revisão fechava sem dizer nada. Os outros quizzes já mostravam o placar e os erros.
- **O que ficou de fora:** quem erra o primeiro palpite e acerta depois também entra na lista de erros, porque a resposta não vale ponto. O treino dos erros volta a registrar a resposta, como nos outros quizzes.
- **Arquivos:** `src/estudo/Estudo.tsx` e `src/telas.test.tsx`.
- **Verificação:** joguei três cidades desistindo de todas, na tela do celular simulado, e vi o placar, a lista e o treino. O teste cobre também uma rodada com um acerto. Todas as etapas do `npm run check` passaram (412 testes).
- **Commit:** "Revisão de cidades mostra os erros no fim".

### Rodada 232 — Museu e hotel não são cidade
- **O que mudou:** 83 lugares saíram dos quizzes de cidades, em 39 países, porque o próprio nome diz que não são cidades. Exemplos: "Museum" (Líbia), "Solti Hotel" (Nepal), "Maqin County" (China), nove resorts do Egito e distritos de Almaty e Zurique. Entraram 14 cidades no lugar.
- **Por quê:** o jogador precisava achar no mapa um museu ou um distrito como se fosse cidade.
- **O que ficou de fora:** os distritos de Budapeste continuam, porque ali o estado é a própria cidade, como em Berlim. Campos de refugiados, missões e fazendas que viraram vila também continuam. Taher (Argélia) só existia na lista como "District of Taher" e ficou sem a cidade. Um nome estranho sem palavra que o denuncie ainda pode ter escapado.
- **Arquivos:** `scripts/dados/build-estados-america.mjs`, 39 arquivos de `src/data/estadosAmerica/`, `src/data/partesPaises.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** comparei as listas de antes e depois e li todos os nomes que saíram e entraram. Todas as etapas do `npm run check` passaram (413 testes). Não abri na tela.
- **Commit:** "Museu, hotel e distrito fora dos quizzes de cidades".

### Rodada 233 — Treinar só os erros nos quizzes de ordem
- **O que mudou:** no fim de "Ordem por população" e "Ordem por área" aparece o botão "Treinar só os erros". Ele repete só os grupos de quatro países que saíram com erro, embaralhados.
- **Por quê:** os quizzes de escolha já tinham esse botão, e estes dois só mostravam a lista de erros.
- **O que ficou de fora:** os quizzes de tocar no mapa, como os membros da União Europeia. Ali o erro é um país que não pertence ao grupo, então não há pergunta para repetir.
- **Arquivos:** `src/extras/Extras.tsx` e `src/telas.test.tsx`.
- **Verificação:** o teste dos dois quizzes agora joga até o fim e abre o treino dos erros. Todas as etapas do `npm run check` passaram (413 testes). Vi "Ordem por população" na tela, em tamanho de celular.
- **Commit:** "Treinar só os erros nos quizzes de ordem".

### Rodada 234 — Erro da revisão de cidades guardado na hora
- **O que mudou:** na revisão de cidades, o primeiro palpite errado já fica guardado como erro. Antes, só ficava se o jogador acertasse depois ou tocasse em "Desistir".
- **Por quê:** quem errava e saía da tela não tinha o erro contado na revisão.
- **O que ficou de fora:** nada mudou na contagem. Acertar depois de errar continua valendo como erro.
- **Arquivos:** `src/estudo/Estudo.tsx` e `src/telas.test.tsx`.
- **Verificação:** o teste da revisão agora erra uma cidade, confere o registro, acerta e confere de novo. Todas as etapas do `npm run check` passaram (413 testes). Não abri na tela, porque a aparência não mudou.
- **Commit:** "Erro da revisão de cidades guardado na hora".

### Rodada 235 — O aviso de erro diz qual foi o erro
- **O que mudou:** quando uma tela quebra, embaixo do botão "Tentar de novo" aparece a mensagem do erro, como "TypeError: ...".
- **Por quê:** o aviso não dizia nada, e quem joga no celular não tinha o que copiar ou fotografar para relatar o problema.
- **O que ficou de fora:** a mensagem vem do navegador, quase sempre em inglês, e não é traduzida. Erros que não derrubam a tela continuam sem aviso.
- **Arquivos:** `src/components/Protecao.tsx` e `src/telas.test.tsx`.
- **Verificação:** o teste do aviso agora confere a mensagem. Provoquei um erro de propósito no app compilado e vi o aviso em tamanho de celular. Todas as etapas do `npm run check` passaram (413 testes).
- **Commit:** "O aviso de erro diz qual foi o erro".

### Rodada 236 — Segunda limpeza dos nomes de cidade
- **O que mudou:** 43 registros que não são cidade saíram dos quizzes. Entre eles, 14 centros de detenção do Uruguai, uma loja de empilhadeiras no Vietnã, uma torre de celular no Butão e siglas soltas na Rússia. Outras 56 cidades tiveram o nome arrumado, quase todas porque começavam com minúscula, como "les Escaldes" e "tobruk city". Nenhuma cidade nova entrou.
- **Por quê:** a rodada 232 tirou museus e hotéis, mas sobravam registros assim, alguns entre os 20 maiores do estado.
- **O que ficou de fora:** aldeias numeradas de Papua-Nova Guiné ("Gena Number 2") e nomes duplos como "Biel/Bienne", que são nomes de verdade. Alguns nomes arrumados continuam estranhos, como "Tobruk city". A fonte não traz população para muitos deles.
- **Arquivos:** `scripts/dados/build-estados-america.mjs`, 30 arquivos de `src/data/estadosAmerica/`, `src/data/partesPaises.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** li a lista de tudo que saiu e entrou, e conferi que nenhuma tradução perdeu a cidade dela. O teste agora confere que nenhum nome começa com minúscula. Todas as etapas do `npm run check` passaram (413 testes). Não abri na tela.
- **Commit:** "Segunda limpeza dos nomes de cidade".

### Rodada 237 — A pesquisa acha cidades
- **O que mudou:** a pesquisa agora encontra 1.918 cidades com 300 mil habitantes ou mais, em 148 países. Quem digita "Campinas" vê "Brasil · Quiz das cidades" e abre a tela das cidades do Brasil.
- **Por quê:** antes, a busca só conhecia países, capitais e estados, e uma cidade comum não trazia nada.
- **O que ficou de fora:** cidades menores, para o app não carregar uma lista enorme na abertura. A busca usa o nome que o quiz mostra, então "Munich" acha e "München" ou "Munique" não. Se o quiz de cidades do país estiver bloqueado, a tela abre com o cadeado e a explicação de como liberar.
- **Arquivos:** `src/App.tsx`, `src/data/cidadesGrandes.json` (novo, 23 KB), `src/data/partesPaises.test.ts`, `src/telas.test.tsx` e `DATA_SOURCES.md`.
- **Verificação:** dois testes novos ou ampliados: a lista em dia com os dados, e a busca por "Guarulhos". Todas as etapas do `npm run check` passaram (415 testes). Na tela, em tamanho de celular, busquei Santos, Cali, Osaka, Munich e Campinas, e abri o resultado de Campinas.
- **Commit:** "A pesquisa acha cidades".

### Rodada 238 — Antártida vista do polo e cordilheiras inteiras
- **O que mudou:** os Montes Transantárticos e os Gates Ocidentais, que vinham em dois pedaços, agora são uma cordilheira só. Os lugares da Antártida (cordilheiras, penínsulas e mares) aparecem num mapa visto do polo sul, com o continente inteiro e a ponta da América do Sul.
- **Por quê:** os Transantárticos podiam cair duas vezes na mesma rodada, cada vez com meio desenho, e os Gates Ocidentais estavam sem a ponta sul. No mapa comum, a Antártida virava um risco no pé da tela.
- **O que ficou de fora:** os mares do Ártico continuam no mapa comum, onde aparecem achatados no alto. No Mar de Ross ainda se vê uma linha fina na emenda dos 180°.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`, `src/data/fisica.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** comparei os dados de antes e depois: só as três cordilheiras mudaram. Um teste novo confere que nenhuma vem repetida. Todas as etapas do `npm run check` passaram (415 testes). Vi na tela os Transantárticos, os Gates Ocidentais e o Mar de Ross.
- **Commit:** "Antártida vista do polo e cordilheiras inteiras".

### Rodada 239 — Ártico sem achatar e oceanos sem riscos
- **O que mudou:** nos quizzes de mapa, todo lugar acima de 60° de latitude norte aparece num mapa centrado nele, com a forma de verdade. Vale para mares, baías, lagos, penínsulas e cordilheiras, como o Mar de Kara, a Baía de Baffin e os Montes Chersky. Os oceanos e mares perderam o contorno, e com ele os riscos que apareciam no meio.
- **Por quê:** o mapa comum achatava o norte, e o Oceano Ártico virava uma faixa fina no alto da tela.
- **O que ficou de fora:** os recortes retos dos mares, como o do Ártico, vêm assim da fonte.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** desenhei os 24 lugares mais ao norte e olhei um por um. No app, em tamanho de celular, vi o Mar de Laptev, o Oceano Ártico e o Atlântico. Todas as etapas do `npm run check` passaram (415 testes).
- **Commit:** "Ártico sem achatar e oceanos sem riscos".

### Rodada 240 — A pesquisa não repete o mesmo estado (0.101.0)
- **O que mudou:** quando a pesquisa acha um estado, mostra o nome dele uma vez só, no idioma do jogo. Antes, "osaka" trazia "Osaka, Ōsaka Prefecture", e "bavaria" mostrava o nome em inglês. A versão subiu para 0.101.0.
- **Por quê:** o nome em inglês e a sigla entravam na lista como se fossem outros estados.
- **O que ficou de fora:** nada mudou no que a pesquisa encontra. Sigla e nome em inglês continuam valendo.
- **Arquivos:** `src/data/nomesEstadosAmerica.ts`, `src/App.tsx`, `src/data/estadosPorPais.test.ts` e os quatro arquivos com o número da versão.
- **Verificação:** o teste agora confere "osaka", "bavaria" e "california". Todas as etapas do `npm run check` passaram (415 testes). O APK e o exe são gerados depois deste commit.
- **Commit:** "A pesquisa não repete o mesmo estado (0.101.0)".

