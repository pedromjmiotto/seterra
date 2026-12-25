# Diário: rodadas 121 a 140

### Rodada 121 — Posição das capitais conferida
- **O que mudou:** a posição de Niamei, capital do Níger, foi corrigida nos dados. Ela estava 538 km a leste do lugar certo.
- **Por quê:** a fonte tem duas cidades chamadas "Niamey", e o script pegava a que não é a capital. O jogo ainda não desenha esse ponto, então ninguém via o erro; ele apareceria num quiz que usasse a posição das capitais.
- **O que conferi:** comparei as capitais dos países com a Wikidata. As outras 197 ficam a até 12 km do ponto dela. El Aaiún (Saara Ocidental) ficou sem comparação. Em 7 países a Wikidata lista outro número de capitais, como Colombo no Sri Lanka e Yaren em Nauru; não mudei nenhum.
- **Arquivos:** `scripts/dados/build-world.mjs`, `src/data/world.json`, `src/data/quizzesMundo.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** rodei o script de novo e só Niamei mudou. Teste novo para ela. Todas as etapas do `npm run check` passaram (324 testes).
- **Commit:** "Posição de Niamei corrigida".

### Rodada 122 — Nome embaixo de cada bandeira depois da resposta
- **O que mudou:**
  - No quiz "País → bandeira", depois da resposta cada bandeira mostra o nome do país. O ✓ e o ✗ ficam ao lado do nome.
  - As bandeiras das perguntas ganharam uma borda cinza fina.
  - O treino de capitais mostra o ícone de prédio no cabeçalho, igual ao do menu, no lugar de uma bandeira.
  - No quiz de digitar, quem desiste não lê mais a mesma resposta duas vezes ("Resposta: Asgabate" e "Faltantes: Asgabate").
- **Por quê:** quem errava lia "Resposta: Kuwait", que já estava na pergunta, e não descobria de quem era a bandeira escolhida. O ✓ e o ✗ ficavam por cima da bandeira. A borda que existia era branca, e a parte branca de bandeiras como a do Japão sumia no botão.
- **Arquivos:** `src/perguntas/Perguntas.tsx`, `src/perguntas/Perguntas.css`, `src/perguntas/GruposRegiao.tsx`, `src/App.tsx`.
- **Verificação:** joguei no navegador, em tamanho de celular, os quizzes da Ásia de bandeiras (nos temas claro e escuro) e de "País → capital". A nota de disputa da rodada 120 também apareceu embaixo do botão nos dois. Não abri "Capital → país". Todas as etapas do `npm run check` passaram (324 testes).
- **Commit:** "Nome embaixo de cada bandeira depois da resposta".

### Rodada 123 — Estados dos EUA: nomes aceitos e bandeiras certas
- **O que mudou:**
  - No modo Digitar do quiz de estados dos EUA, "New York", "Nova York", "New Jersey", "Louisiana" e os outros nomes em inglês agora valem. Antes só valiam o nome em português do jogo e a sigla.
  - Três estados e uma região passaram para a forma brasileira da fonte: New Hampshire, Nova Jérsei, Oregon e Vêneto. As formas antigas dos estados continuam aceitas no Digitar.
  - O quiz "De que estado é esta bandeira?" não usa mais 6 territórios dos EUA, como Guam e Porto Rico, que não são estados. Num deles, a bandeira era a própria bandeira dos Estados Unidos.
  - Depois da resposta, esse quiz mostra o país do estado.
- **Por quê:** quem escrevia "Nova York" recebia erro, e a pergunta da bandeira dos EUA não tinha resposta justa.
- **O que ficou:** "Luisiana" e "Nova Iorque" continuam como nome principal, porque a fonte não traz outra forma brasileira. As imagens dos 6 territórios continuam na pasta do projeto, sem uso.
- **Arquivos:** `src/data/siglasEua.ts`, `src/data/geo.ts`, `src/data/bandeirasEstados.json`, `src/data/bandeirasRegioes.json`, `src/extras/Extras.tsx`, `src/App.tsx`, `src/dominio/DominioAmerica.tsx`, `src/data/nomesAceitos.test.ts`, `scripts/dados/build-extras.mjs`, `scripts/dados/build-bandeiras-regioes.mjs`, `DATA_SOURCES.md`.
- **Verificação:** no navegador, montei 150 rodadas do quiz de bandeiras e nenhuma trouxe território; vi uma pergunta respondida em tamanho de celular. Os nomes aceitos no Digitar foram conferidos por um teste novo, não na tela. Todas as etapas do `npm run check` passaram (325 testes). Não rodei de novo os dois scripts de dados.
- **Commit:** "Mais nomes aceitos nos estados dos EUA e bandeiras sem territórios".

### Rodada 124 — Lista dos erros no fim da rodada
- **O que mudou:** no fim da rodada dos quizzes de bandeiras, de capitais e de escolha em "Mais quizzes", aparece a lista das perguntas erradas com a resposta certa. Nas de bandeira, a bandeira aparece junto. Na tela de fim de bandeiras e capitais, a seta de voltar foi para a esquerda, como no resto do jogo.
- **Por quê:** a tela só dizia "Você acertou 3 de 10", e a pessoa não tinha como rever o que errou.
- **O que ficou de fora:** o Desafio diário vai direto para o calendário no fim, então não mostra a lista. "Rota entre países", "Ordem por população" e os quizzes de tocar no mapa também não mostram.
- **Arquivos:** `src/perguntas/Erros.tsx` (novo), `src/perguntas/Perguntas.tsx`, `src/perguntas/Perguntas.css`, `src/extras/Extras.tsx`.
- **Verificação:** no navegador, em tamanho de celular, joguei rodadas inteiras de "País → bandeira", "Capital → país", "País → capital" e "Moedas"; o número de itens na lista bateu com os erros nas que li inteiras, e a lista some ao começar outra rodada. O título da lista já existia nos 19 idiomas; só vi em português. Todas as etapas do `npm run check` passaram (325 testes). Não há teste automático para a lista.
- **Commit:** "Lista dos erros no fim da rodada".

### Rodada 125 — Erros no Desafio diário e saída da revisão de cidades
- **O que mudou:**
  - Ao terminar o Desafio diário, a lista das perguntas erradas com a resposta certa aparece embaixo do placar.
  - A revisão de cidades ("Em qual estado fica Buffalo?") ganhou a seta de voltar.
  - O botão voltar do Android, durante a Revisão do dia, volta para a tela da revisão.
  - A revisão de cidades aceita o nome do estado em inglês e, nos Estados Unidos, também a sigla e formas como "Nova York".
- **Por quê:** o desafio só pode ser feito uma vez por dia e não mostrava o que a pessoa errou. Na revisão de cidades, só dava para sair respondendo tudo.
- **O que ficou de fora:** a lista só aparece logo depois de jogar. Quem sai da tela, ou para no meio e continua depois, não a vê, porque o jogo guarda só o placar.
- **Arquivos:** `src/diario/Diario.tsx`, `src/estudo/Estudo.tsx`, `src/perguntas/Perguntas.tsx`.
- **Verificação:** no navegador, em tamanho de celular, joguei o desafio inteiro (2 acertos e 8 itens na lista). Na revisão de cidades, respondi "New York", usei a seta e usei o voltar do navegador, que é o mesmo do Android. Usei duas cidades de teste e depois devolvi os dados salvos como estavam. Todas as etapas do `npm run check` passaram (325 testes). Não testei num celular de verdade.
- **Commit:** "Erros no Desafio diário e saída da revisão de cidades".

### Rodada 126 — Pesquisa por apelido e nome em inglês
- **O que mudou:**
  - A Pesquisa acha os quizzes quando a pessoa escreve um apelido do país ou o nome em inglês, como "EUA" ou "Germany". Vale para quizzes de países, de estados e de cidades.
  - Na tela inicial, o primeiro cartão não encosta mais na faixa azul.
  - A lupa do cabeçalho da Pesquisa é a do próprio jogo, no lugar do emoji do sistema.
- **Por quê:** "EUA" não achava nada, embora o jogo aceite esse nome como resposta. A busca agora usa a mesma lista de apelidos do modo Digitar.
- **O que ficou de fora:** procurar pelo nome de um estado ou de uma cidade ("Califórnia", "Campinas") continua sem achar nada.
- **Arquivos:** `src/App.tsx`, `src/pesquisa/Pesquisa.tsx`, `src/components/IconesInicio.tsx`, `src/index.css`.
- **Verificação:** no navegador, em tamanho de celular, pesquisei "EUA" e "Germany" nos quizzes de países e de estados, e joguei até o fim o quiz de contorno da América do Norte. Não repeti a busca com o filtro "Cidade", que usa a mesma lista. Todas as etapas do `npm run check` passaram (325 testes). Não há teste automático novo.
- **Commit:** "Pesquisa por apelido e nome em inglês".

### Rodada 127 — Pesquisa pelo nome de um estado
- **O que mudou:**
  - Escrever o nome de um estado na Pesquisa, como "Califórnia" ou "Baviera", mostra o quiz de estados do país dele. Vale o nome no idioma do jogo e em inglês.
  - Funciona também com o filtro em "País", que é o inicial: se nenhum quiz de países tem aquele texto, aparecem os de estados, como "Estados Unidos · Quiz dos estados".
  - Mônaco, Kiribati e Saara Ocidental saíram dos quizzes de estados da Pesquisa. Eles têm uma região só no mapa, então o quiz tinha uma pergunta com uma resposta possível.
  - Nas estatísticas, as regiões do Sudão do Sul, da Palestina e desses três países passam a mostrar o nome do país. O código delas na fonte é diferente do padrão e o jogo não reconhecia.
- **Por quê:** a busca respondia "0 quizzes" para qualquer estado.
- **O que ficou de fora:** procurar por cidade ("Campinas") continua sem achar nada. Com outro tipo de quiz escolhido, como bandeiras, o nome de um estado também não acha nada.
- **Arquivos:** `src/App.tsx`, `src/data/nomesEstadosAmerica.ts`, `src/game/dominio.ts`, `src/data/estadosPorPais.test.ts`.
- **Verificação:** no navegador, em tamanho de celular, busquei seis lugares e abri o quiz dos Estados Unidos a partir de "california". Um teste novo confere a busca e que todo país com estados é reconhecido. Todas as etapas do `npm run check` passaram (326 testes). Não abri a tela de estatísticas.
- **Commit:** "Pesquisa pelo nome de um estado".

### Rodada 128 — Contagem das conquistas e ajustes nas Estatísticas
- **O que mudou:**
  - As conquistas "Jogue 3 quizzes diferentes" e "Complete 5 quizzes diferentes" agora contam certo. Quem já tinha jogado o bastante ganha a conquista ao abrir a tela.
  - "1 partidas" virou "1 partida", com o singular e o plural certos também nos outros idiomas que fazem essa diferença.
  - O terceiro quadro do resumo dizia "6 / 6 de 12", sem explicar o quê. Agora diz "6/12 Conquistas".
  - A tela de Configurações não desliza mais para o lado no celular.
  - Os ícones do cabeçalho das Estatísticas e do Modo estudo são os do próprio jogo, no lugar de emojis.
- **Por quê:** o jogo contava todos os quizzes de estados, capitais e cidades como um quiz só, e os quizzes por grupo de países como outro.
- **Arquivos:** `src/game/estatisticas.ts` e o teste dele, `src/estatisticas/Estatisticas.tsx`, `src/estudo/Estudo.tsx`, `src/index.css`, os 19 arquivos de idioma em `src/i18n/`.
- **Verificação:** um teste novo confere a contagem. No navegador, em tamanho de celular, abri as Estatísticas com dados de teste e depois devolvi os dados salvos. Conferi também os nomes do Sudão do Sul, da Palestina e de Mônaco, corrigidos na rodada 127. A largura de Configurações foi medida: 375 px numa tela de 375. Todas as etapas do `npm run check` passaram (327 testes). Só vi os textos em português; as formas novas em outros idiomas pedem revisão de falantes nativos.
- **Commit:** "Contagem das conquistas e ajustes nas Estatísticas".

### Rodada 129 — Plurais e telas muito estreitas
- **O que mudou:**
  - "1 itens vencidos" virou "1 item vencido", "Faltam 1 acertos" virou "Falta 1 acerto", e assim nos outros textos com números. Tcheco, polonês e romeno, que têm mais de um plural, também foram corrigidos.
  - Em celulares muito estreitos (320 px), o nome "PeTerra" não passa mais por cima de "Ajuda".
  - Nesses celulares, as abas "Países", "Estados" e "Modo domínio" não quebram mais no meio da palavra.
- **Por quê:** a rodada 128 achou "1 partidas" e um deslize lateral. Esta conferiu o resto do jogo.
- **Arquivos:** `src/index.css`, 14 arquivos de idioma em `src/i18n/`, `src/i18n/plurais.test.ts`.
- **Verificação:** medi a largura de telas do Começar, do Modo treino e do Modo estudo em 320 e 360 px, e nenhuma desliza para o lado. Dos "Mais quizzes", medi os 14 primeiros. Um teste novo confere os plurais em português, tcheco, polonês e romeno. Todas as etapas do `npm run check` passaram (328 testes). Os textos novos não foram vistos na tela, e as formas em outros idiomas pedem revisão de falantes nativos.
- **Commit:** "Plurais e telas muito estreitas".

### Rodada 130 — Ilhas da Indonésia e nomes de vulcões
- **O que mudou:**
  - O quiz "Ilhas da Indonésia" perguntava também por 9 ilhas das Filipinas, como Lução, Mindanau e Palawan. Elas saíram, e ficaram 21.
  - 86 vulcões perderam o "Mount" ou o "Volcano" do nome: "o vulcão Sangay volcano" virou "o vulcão Sangay".
- **Por quê:** a fonte põe as ilhas dos dois países na mesma região, o "arquipélago malaio", e o jogo tratava todas como da Indonésia.
- **O que ficou de fora:** alguns nomes de vulcões ainda são técnicos demais, como "Mariana Back-Arc Segment at 15.5°N". E todas as 71 montanhas do quiz "Montanhas" vêm do mesmo grupo da fonte usado em "Cordilheiras".
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `scripts/dados/build-vulcoes.mjs`, `src/data/lugares.json`, `src/data/vulcoes.json`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** abri em tamanho de celular os 55 quizzes de "Mais quizzes" que faltava medir; nenhum desliza para o lado nem corta texto. Joguei uma rodada de vulcões e uma de ilhas da Indonésia. O script de lugares foi rodado e só mudou as ilhas da Indonésia. O de vulcões não pôde ser rodado, porque a entrada dele não está no projeto, então apliquei a mesma regra direto no arquivo. Dois testes novos. Todas as etapas do `npm run check` passaram (330 testes).
- **Commit:** "Ilhas da Indonésia e nomes de vulcões".

### Rodada 131 — Vulcões que faltavam e respostas ambíguas
- **O que mudou:**
  - Os vulcões da Rússia (35) e da França (9) agora aparecem nos quizzes. Antes, nenhum aparecia.
  - Saíram os vulcões que ficam em mais de um país, como Ojos del Salado (Argentina e Chile). Os dois países podiam aparecer como opção, e só um valia.
  - Saíram os nomes técnicos, como "Mariana Back-Arc Segment at 15.5°N", e "o vulcão Volcán Masaya" virou "o vulcão Masaya".
  - Cada rodada tem no máximo dois vulcões do mesmo país. Só a Indonésia tem 68.
- **Por quê:** os dados usavam códigos antigos de país ("SU", da União Soviética, para a Rússia), que o jogo não reconhecia.
- **O que ficou de fora:** o Reino Unido continua sem vulcão no quiz, porque quase todos os dele na lista ficam nas ilhas Sandwich do Sul, disputadas com a Argentina. O quiz de religião tem o mesmo defeito de códigos, em 14 países, e fica para a próxima rodada.
- **Arquivos:** `scripts/dados/conferir-vulcoes.mjs` (novo), `scripts/dados/build-vulcoes.mjs`, `data/fontes/wikidata-vulcoes.json` (novo), `src/data/vulcoes.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** o país de cada vulcão foi comparado com a Wikidata, pelo número do Smithsonian. Ficaram 396 dos 471. Um teste novo confere os códigos, o limite por país e que os dois quizzes montam 10 perguntas. Todas as etapas do `npm run check` passaram (331 testes). Não abri o quiz no navegador depois da mudança.
- **Commit:** "Vulcões que faltavam e respostas ambíguas".

### Rodada 132 — Países que faltavam no quiz de religião
- **O que mudou:**
  - Entraram 15 países que nunca apareciam: França, Reino Unido, Rússia, Turquia, Sérvia, Macedônia do Norte, Myanmar, Timor-Leste, Benim, Burkina Faso, Trinidad e Tobago, Micronésia, São Cristóvão e Nevis, São Vicente e Granadinas e São Tomé e Príncipe.
  - Saíram 9 em que nenhuma religião passa de 50%: Nigéria, Vietnã, Coreia do Sul, Taiwan, Singapura, Costa do Marfim, Guiné-Bissau, Togo e Maurício.
  - "Religiões populares" deixou de ser opção de resposta, porque não é maioria em nenhum país que ficou.
- **Por quê:** o script trocava o código de alguns países por códigos antigos e não reconhecia outros nomes da fonte. E a pergunta "qual é a religião majoritária?" não tem resposta certa onde ninguém tem maioria.
- **Arquivos:** `scripts/dados/build-religiao-majoritaria.mjs`, `src/data/religiaoMajoritaria.json`, `src/extras/religiao.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** o script foi rodado de novo, e os países que já existiam e ficaram não mudaram. Um teste novo confere que todo país do jogo está na lista, menos os 9. Joguei no navegador uma rodada de religião e uma de cada quiz de vulcões, que não tinham sido abertos na rodada 131. Todas as etapas do `npm run check` passaram (332 testes).
- **Commit:** "Países que faltavam no quiz de religião".

### Rodada 133 — Principais cordilheiras e Cordilheiras (todas)
- **O que mudou:** o quiz "Montanhas" agora se chama "Principais cordilheiras", e "Cordilheiras" virou "Cordilheiras (todas)". Os dois ficam lado a lado no menu. A mudança vale nos 19 idiomas.
- **Por quê:** as 71 "Montanhas" estão todas entre as 222 "Cordilheiras", e as perguntas são praticamente iguais. Pelos nomes, não dava para saber a diferença. Mantive os dois, porque um serve para começar e o outro é a lista completa. Os recordes salvos continuam valendo.
- **O que mais foi conferido:** contei os países em todos os arquivos de dados, atrás do defeito dos vulcões e da religião. Não achei outro código antigo de país, e os países que faltam em algum quiz têm motivo conhecido.
- **Arquivos:** `src/i18n/*.ts` (19 idiomas), `src/extras/Extras.tsx`.
- **Verificação:** o menu e o quiz "Principais cordilheiras" foram abertos no navegador em 360 px, em português. Todas as etapas do `npm run check` passaram (332 testes). Os nomes nos outros idiomas não foram vistos na tela e pedem revisão de falantes nativos.
- **Commit:** "Principais cordilheiras e Cordilheiras (todas)".

### Rodada 134 — Opções dos quizzes de lugares e dois contornos do avesso
- **O que mudou:**
  - Nos quizzes de rios, desertos, cordilheiras, mares, lagos, penínsulas, golfos e ilhas, as opções erradas agora são sorteadas entre os 12 lugares mais próximos do que se pergunta. Antes vinham do mundo inteiro.
  - Um lugar que contém o certo, ou que se cruza com ele, não aparece mais como opção errada. Antes, a pergunta do Grande Erg Oriental podia trazer "Deserto do Sara", e a da Cordilheira Branca podia trazer "Andes".
  - O Grande Deserto de Vitória e os Montes Chugach aparecem no lugar certo. O contorno deles estava do avesso, o que faz o mapa destacar o mundo inteiro.
- **Por quê:** com opções de outros continentes, bastava olhar a região do mapa e descartar. E quem respondia "Andes" para uma parte dos Andes era marcado como errado sem merecer.
- **Arquivos:** `src/extras/Extras.tsx`, `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`, `src/data/fisica.json`, `src/extras/rodadas.test.ts`.
- **Verificação:** o script foi rodado de novo, e só esses contornos mudaram. Um teste novo confere os contornos de todos os lugares de `lugares.json` e `fisica.json` e os dois exemplos acima. O quiz de Desertos foi jogado no navegador em tela de celular, até aparecer o Grande Deserto de Vitória. Os outros quizzes de lugares não foram abertos. Todas as etapas do `npm run check` passaram (333 testes).
- **Commit:** "Opções dos quizzes de lugares e contornos do avesso".

### Rodada 135 — Opções parecidas nos quizzes de códigos
- **O que mudou:**
  - Em "Código ISO", "Domínio de internet" e "Código telefônico", as opções erradas agora começam com a mesma letra ou o mesmo algarismo da certa. Exemplo: Guatemala com GT, GN, GD e GY. Quando há poucos códigos parecidos, como o .ws de Samoa, continuam valendo todos.
  - Vaticano e Saara Ocidental saíram do quiz de código telefônico. O jogo dava "+3" e "+2" como resposta, e esses códigos não existem.
- **Por quê:** com opções de qualquer país, a primeira letra bastava para acertar. E a fonte traz dois números para esses dois países, mas o jogo ficava só com o primeiro algarismo.
- **O que mais foi conferido:** os quizzes que perguntam o país (vulcões, pontos turísticos, canais, ferrovias) já usam opções do mesmo continente. Não precisaram mudar.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`.
- **Verificação:** os três quizzes de códigos foram jogados no navegador em tela de celular, e também Rios, Oceanos e mares e Principais cordilheiras, que mudaram na rodada 134. Um teste novo confere as opções e os dois códigos errados. Todas as etapas do `npm run check` passaram (334 testes).
- **Commit:** "Opções parecidas nos quizzes de códigos".

### Rodada 136 — Mais fusos e mais vizinhos, sem contas discutíveis
- **O que mudou:**
  - A China saiu do quiz de fusos. A conta dava 2, por causa da hora de Urumqi, que não é oficial, e a China podia aparecer como resposta certa contra países de um fuso só.
  - No quiz de vizinhos, a China agora conta 14, sem Hong Kong e Macau. Com 16, ela "ganhava" da Rússia, que também tem 14.
  - França, Reino Unido, Dinamarca, Países Baixos e Ucrânia saíram do quiz de fusos, porque a conta muda com territórios distantes ou com a Crimeia.
  - Cada país é a resposta uma vez só por rodada. As opções erradas têm valor próximo, mas com diferença de pelo menos 2 (ou são de países com só 1).
- **Por quê:** o sorteio era livre, e o mesmo país podia ser a resposta várias vezes. Com diferença de 1, o horário de verão ou uma fronteira em disputa podia mudar a resposta.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em tela de celular. Um teste novo confere as repetições, a China e a Rússia. Todas as etapas do `npm run check` passaram (335 testes). A lista de países retirados vem do meu conhecimento e está marcada para revisão.
- **Commit:** "Mais fusos e mais vizinhos sem contas discutíveis".

### Rodada 137 — Anos de criação e de independência sem datas duvidosas
- **O que mudou:**
  - O quiz "Ano de criação do país" só pergunta sobre os 140 países em que a Wikidata e a lista de independência do projeto dão o mesmo ano. Saíram 42.
  - Nos dois quizzes de ano, as opções erradas agora ficam perto da certa, a pelo menos 3 anos de distância.
  - A outra data do mesmo país nunca aparece como opção errada na pergunta de independência. A Lituânia (1918) podia trazer 1990, que também dá para defender.
- **Por quê:** a Wikidata às vezes traz outro marco no lugar da criação, como Kuwait 1991, Afeganistão 2021 e Trinidad e Tobago 1976, e o jogo cobrava isso como certo. E, com anos de qualquer época, 1822 entre 1960, 1975 e 1991 era fácil demais.
- **O que ficou de fora:** com essa mudança, os dois quizzes têm as mesmas respostas em muitos países. Não apaguei nenhum, porque os dois foram pedidos.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em tela de celular. Um teste novo confere a distância entre os anos, a outra data e alguns países retirados. Todas as etapas do `npm run check` passaram (336 testes).
- **Commit:** "Anos de criação e independência sem datas duvidosas".

### Rodada 138 — Oito organizações no quiz de organizações
- **O que mudou:**
  - O quiz "Organização de cada país" tinha só União Europeia, Mercosul e OPEP. Entraram OTAN, ASEAN, Liga Árabe, União Africana e Commonwealth.
  - Cada rodada passa pelas 8 organizações e não repete país. Agora são quatro opções em vez de três, e só uma está certa.
- **Por quê:** com as mesmas três opções em toda pergunta, bastava saber o continente. E só 42 países podiam aparecer.
- **O que mais foi conferido:** no quiz de forma de governo, passei os olhos nas respostas dos 92 países que ele cobre e não achei nada a mudar.
- **Arquivos:** `scripts/dados/baixar-organizacoes.mjs`, `data/fontes/wikidata-lote3/organizacoes.json`, `src/data/quizPaises.json`, `src/extras/Extras.tsx`, `src/extras/organizacoes.test.ts`, `src/i18n/*.ts` (19 idiomas), `DATA_SOURCES.md`.
- **Verificação:** os membros vêm da Wikidata, e um teste novo confere o total de cada lista: OTAN 32, ASEAN 11, Liga Árabe 22, União Africana 54 e Commonwealth 56. Os outros dados dos países não mudaram. O quiz foi jogado no navegador em 360 px, em português. Todas as etapas do `npm run check` passaram (337 testes). Os nomes nos outros idiomas não foram vistos na tela; em hauçá e iorubá, três ficaram em inglês.
- **Commit:** "Oito organizações no quiz de organizações".

### Rodada 139 — Pratos e animais sem opção equivalente à certa
- **O que mudou:**
  - Nos quizzes "Prato típico por país" e "Animal símbolo por país", o mesmo prato ou animal com outro nome não aparece mais como opção errada. Exemplos: Plov e Pilaf, Ugali e Nshima, Camelo e Dromedário, Águia e Águia-real, Torogoz e Udu.
  - No de pratos, as opções erradas vêm de países de outras regiões. Cuscuz, por exemplo, também se come no Egito, e não pode ser a opção "errada" para ele.
  - "Lémure-de-cauda-anelada" virou "Lêmure-de-cauda-anelada", como se escreve no Brasil.
- **Por quê:** quem escolhia "Pilaf" para um país do Plov era marcado como errado sem merecer.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `src/data/lote3.json`, `src/data/simbolosPaises.json`, `data/fontes/simbolos-revisao.json`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em 360 px, sem texto cortado. Um teste novo confere as opções. Todas as etapas do `npm run check` passaram (338 testes). A lista de nomes equivalentes foi escrita por mim e só serve para evitar opções injustas.
- **Commit:** "Pratos e animais sem opção equivalente à certa".

### Rodada 140 — Kilimanjaro, canais e ferrovias
- **O que mudou:**
  - A montanha mais alta da Tanzânia e da África agora aparece como "Kilimanjaro". Antes aparecia "Kibo", que é o nome do cume.
  - A Austrália saiu do quiz de montanha mais alta. A fonte dá o Pico Mawson, numa ilha distante, e quem conhece o Kosciuszko acharia a pergunta errada.
  - Em canais, ferrovias, estreitos e pontos turísticos famosos, cada rodada tem no máximo dois do mesmo país, como já era nos vulcões. Quase metade dos canais é da França, e chutar "França" funcionava.
  - 14 ferrovias ganharam nome brasileiro, como "Ferrovia de Jungfrau" no lugar de "Caminho de Ferro do Jungfrau" e "Ferrovia Moscou–São Petersburgo" no lugar do nome em inglês.
- **Por quê:** respostas pouco conhecidas ou repetidas demais deixavam os quizzes injustos ou fáceis.
- **O que ficou de fora:** "Mountain of Smoke" (Bahrein) e alguns nomes de canais e ferrovias, como "Tōhoku Shinkansen", continuam como na fonte.
- **Arquivos:** `scripts/dados/build-lote3.mjs`, `build-nomes-picos.mjs` e `build-nomes-vias.mjs`, `data/fontes/wikidata-lote3/nomes-picos.json`, `src/data/lote3.json`, `nomesPicos.json` e `nomesVias.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz (montanha mais alta, ponto mais alto, canais e ferrovias) foi jogada no navegador em 360 px, sem texto cortado. Dois testes novos conferem o limite por país e o Kilimanjaro. Todas as etapas do `npm run check` passaram (340 testes). Os nomes brasileiros das ferrovias foram traduzidos por mim e pedem revisão.
- **Commit:** "Kilimanjaro, canais e ferrovias".

