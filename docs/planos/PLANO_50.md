# PeTerra: próximas 50 coisas

Análise da versão 0.15.0 (13/12/2026), feita lendo o código. **Nada foi alterado no app.**

- **Tipo:** 🔴 corrigir · 🟡 revisar · 🟢 adicionar
- **Esforço:** P (até 1 hora) · M (algumas horas) · G (um dia ou mais)
- Cada item entra como uma parte no `PROGRESS.md`, uma por vez.

## Bloco 1. Bugs que afetam quem joga (versão 0.15.1)

| # | | O que fazer | Onde | Esf. |
|---|---|---|---|---|
| 1 | 🔴 | A revisão do dia quebra para cidades da América: procura o nome do estado só entre os dos EUA e a pergunta fica sem resposta certa. | `Estudo.tsx` (RevisaoCidades) | P |
| 2 | 🔴 | 37 estados da América têm cidades com o mesmo nome entre as 50 maiores (ex.: "San José" em Catamarca). O id é o nome, então as duas se confundem no quiz. | `DominioAmerica.tsx` | P |
| 3 | 🔴 | As fontes `.woff2` não entram no cache offline: sem internet, o app pode trocar de fonte. | `vite.config.ts` | P |
| 4 | 🔴 | "Sem pistas" não tem regra de CSS: o destaque ao passar o mouse continua. | `GeoMap.css` | P |
| 5 | 🔴 | Voltar do Android dentro dos modos Domínio e dos treinos sai do modo inteiro, em vez de voltar uma tela. | `DominioAmerica`, `DominioEua`, `Perguntas` | M |
| 6 | 🔴 | Ao terminar um quiz de mapa, o mapa tende a voltar ao zoom inicial (deduzido do código; confirmar no celular). | `App.tsx` | P |
| 7 | 🔴 | Perguntas digitadas: errar várias vezes e depois acertar conta como acerto na revisão e no desafio do dia. | `Perguntas.tsx` | P |
| 8 | 🔴 | Desafio do dia: sair no meio permite recomeçar as mesmas perguntas, apesar da regra de uma tentativa por dia. | `Diario.tsx`, `game/diario.ts` | P |
| 9 | 🔴 | Nas perguntas, o contador de acertos aparece com o rótulo "Progresso", e o som só toca ao apertar "Próxima". | `Perguntas.tsx` | P |
| 10 | 🔴 | Recorde é o mesmo para as três dificuldades, e conta mesmo com todos os países revelados após 3 erros. | `game/recordes.ts`, `App.tsx` | P |
| 11 | 🔴 | Modo digitar redesenha o mapa a cada 250 ms (o modo clicar já evita isso). | `TypeGame.tsx` | P |

## Bloco 2. Idiomas (versão 0.16.0)

| # | | O que fazer | Esf. |
|---|---|---|---|
| 12 | 🔴 | **Traduzir nomes dos estados da América** (pedido seu, pendente). Precisa baixar uma fonte com nomes em pt/es (a Natural Earth completa ou o Wikidata). | M |
| 13 | 🔴 | Domínio América mostra nomes de países sempre em português, mesmo com o app em inglês ou espanhol. | P |
| 14 | 🔴 | Calendário do desafio não muda de idioma até reabrir o app. | P |
| 15 | 🔴 | Capitais-ponto nos quizzes (ex.: Tuvalu) e a tela de carregamento ficam só em português. | P |
| 16 | 🟢 | Apelidos aceitos em inglês e espanhol no modo digitar ("USA", "UK"), conferidos em fonte. | M |
| 17 | 🟡 | Revisar o que veio do conhecimento do modelo: capitais em pt/en/es, estados dos EUA em espanhol, Taipé, Pristina, El Aaiún. | M |
| 18 | 🟡 | Revisar nomes nativos e moedas: Suíça ("Suisse"), Bolívia, Micronésia sem moeda. | P |

## Bloco 3. Mapas e jogo (versão 0.17.0)

| # | | O que fazer | Esf. |
|---|---|---|---|
| 19 | 🔴 | EUA aparecem em verde escuro e sem clique no mapa das Américas. Torná-los clicáveis e levar ao Domínio EUA. | P |
| 20 | 🔴 | Quizzes dos EUA não mostram Canadá e México em verde escuro (sua regra dos vizinhos). | M |
| 21 | 🟡 | Conferir todos os quizzes de mapa no celular: vizinhos, enquadramento, Fiji, Kiribati e Rússia na linha de data. | M |
| 22 | 🟢 | Botões de aproximar, afastar e centralizar no mapa. | P |
| 23 | 🟢 | Modo digitar no quiz dos estados da América (hoje só tem clicar). | P |
| 24 | 🟢 | Botão "Pular" no modo clicar (o país volta para o fim da fila). | P |
| 25 | 🟢 | "Treinar só os erros" no fim da partida. | M |
| 26 | 🟢 | Confirmar antes de sair de uma partida em andamento. | P |
| 27 | 🟢 | Vibração curta no celular ao errar, junto da opção de som. | P |
| 28 | 🟢 | Lembrar a dificuldade escolhida e valer também nos modos Domínio. | P |
| 29 | 🟢 | Modo contrarrelógio (60 segundos). | M |

## Bloco 4. Telas e usabilidade (versão 0.18.0)

| # | | O que fazer | Esf. |
|---|---|---|---|
| 30 | 🔴 | Há duas entradas para Europa e duas para Américas em "Treino de mapas", com listas diferentes. Unificar, sem perder os recordes. | M |
| 31 | 🟡 | Domínio EUA com o mesmo visual do Domínio América: tela de jogo cheia e lista em duas colunas. | M |
| 32 | 🟢 | Estatísticas e conquistas passam a contar os modos Domínio (hoje ignoram). | M |
| 33 | 🟢 | Acertos dos quizzes de mapa alimentam a revisão do dia (hoje não alimentam). | M |
| 34 | 🟢 | Exportar e importar o progresso em arquivo: hoje, limpar os dados do navegador apaga tudo. | M |
| 35 | 🟢 | Tela "Sobre": versão, créditos e licenças (GeoNames, Natural Earth, mledoze, flag-icons, fontes). | P |
| 36 | 🟢 | Aviso "Nova versão disponível, toque para atualizar". | P |
| 37 | 🔴 | Acessibilidade: jogar o mapa pelo teclado, fechar janelas com Esc e respeitar o modo daltônico nas cores de domínio. | M |
| 38 | 🟢 | Sequência de dias do desafio visível na tela inicial. | P |

## Bloco 5. Conteúdo do modo estudo (versão 0.19.0)

| # | | O que fazer | Esf. |
|---|---|---|---|
| 39 | 🔴 | As abas "Pistas" e "Curiosidades" estão vazias nos **198 países**. Esconder até terem conteúdo. | P |
| 40 | 🟢 | Preencher as curiosidades de um continente, começando pela América do Sul, com texto seu ou de fonte aberta. | G |
| 41 | 🟢 | Ficha do país com população, área, idiomas e vizinhos, vindos de fonte guardada no projeto. | M |

## Bloco 6. Desempenho, publicação e manutenção (versão 0.20.0)

| # | | O que fazer | Esf. |
|---|---|---|---|
| 42 | 🔴 | O arquivo do Domínio América tem 4,9 MB; o limite do cache offline é 5 MB. Dividir por país. | M |
| 43 | 🔴 | O site é publicado mesmo se os testes falharem. Fazer a publicação depender de `npm run check`. | P |
| 44 | 🟡 | Tirar o benchmark, o medidor de FPS e a página `/dev` do app publicado (se você não usar mais). | P |
| 45 | 🟢 | Um comando que atualiza a versão em todos os arquivos (já falhou uma vez). | P |
| 46 | 🟢 | Um comando que gera o APK assinado e apaga o antigo. | M |
| 47 | 🟢 | Testes das telas (abrir cada modo e jogar uma rodada); hoje só a lógica é testada. | G |
| 48 | 🟡 | Atualizar `PROGRESS.md` (lista antiga "Pendente" e versões 0.5 a 0.14 sem registro) e `README.md`; guardar ou descartar a mudança não salva em `docs/planos/REVISAO_MUNDO.md`. | P |
| 49 | 🟡 | Limpar arquivos sobrando: `release/`, `release-novo/`, `capturas/`, imagens sem uso em `src/assets`; decidir se os 85 MB de dados brutos ficam no Git. Só apago com sua autorização. | P |
| 50 | 🟡 | Gerar e testar de novo o `.exe` do Windows com a versão atual. | P |

## Ordem sugerida

1. **Bloco 1** primeiro: são erros que você ou outra pessoa já pode encontrar jogando.
2. Depois os itens **12, 13 e 19** (tradução e mapa das Américas, que você já pediu).
3. Em seguida **42 e 43**, antes que o app cresça e pare de funcionar offline.
4. O resto na ordem dos blocos.

## Decisões suas

- Item 19: os EUA devem abrir o Domínio EUA pelo mapa das Américas?
- Item 40: você escreve o conteúdo ou uso uma fonte aberta?
- Itens 44 e 49: posso remover as ferramentas de teste e os arquivos antigos?

## O que não foi verificado

A análise foi por leitura de código e medição de arquivos. Não testei no seu celular nem rodei o app nesta análise.
