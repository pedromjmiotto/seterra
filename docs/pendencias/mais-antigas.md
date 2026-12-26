# As 100 coisas mais antigas

Pedido do usuário em 2026-12-26: achar o que foi feito há mais tempo e nunca mais mudou, e melhorar da 1ª até a 100ª.

- **Data:** o dia da última mudança do trecho de código, pelo histórico do git em 2026-12-26. O projeto começou em 2026-12-11, então o mais antigo tem 15 dias.
- **Empate no dia:** ordem de importância para quem joga.
- **Escolha:** o git tem uns 2 mil trechos. Entraram os que a pessoa vê ou sente; listas de dados e pedaços internos ficaram fora.
- **Como seguir:** a cada rodada, pegar as próximas sem marca. Olhar na tela, melhorar se houver o que melhorar e marcar com o número da rodada. Se já estiver bom, escrever "vista, sem mudança" e o motivo. Não mudar só por mudar.

| Nº | Parada desde | O que é | Arquivo | Situação |
|---|---|---|---|---|
| 1 | 11/12 | Digitar: como a resposta é conferida | `src/game/typeMode.ts` | 497: vista, sem mudança: aceita sem acento, sem hífen e com "St." |
| 2 | 11/12 | Digitar: avisos de erro e de repetido | `src/game/TypeGame.tsx` | 496: o leitor de tela agora lê o aviso |
| 3 | 11/12 | Digitar: caixa de escrever | `src/game/TypeGame.css` | 496: o celular não corrige mais o nome escrito |
| 4 | 11/12 | Digitar: fim de jogo e lista do que faltou | `src/game/TypeGame.css` | 496: porcentagem, tempo e pontos, mesmo desistindo |
| 5 | 11/12 | Digitar: barra de encontrados e tempo | `src/game/TypeGame.css` | 497: cabe numa linha em 320 px com texto grande |
| 6 | 11/12 | Botão de compartilhar o resultado | `src/components/Compartilhar.tsx` | 497: o aviso "copiado" some e volta no segundo toque |
| 7 | 11/12 | Texto do resultado compartilhado | `src/game/compartilhar.ts` | 497: vista, sem mudança |
| 8 | 11/12 | Clicar: sorteio da ordem das perguntas | `src/game/clickMode.ts` | 497: vista, sem mudança |
| 9 | 11/12 | Clicar: passagem para a próxima pergunta | `src/game/clickMode.ts` | 497: vista, sem mudança |
| 10 | 11/12 | Clicar: caixa com o nome pedido | `src/game/ClickGame.css` | 500: 1.213 nomes longos medidos; em 320 px, nove ocupavam duas linhas altas |
| 11 | 11/12 | Mapa: piscar da resposta certa | `src/components/GeoMap.css` | 497: com "Reduzir movimento", a resposta não ficava vermelha |
| 12 | 11/12 | Mapa: cor de lugar destacado | `src/components/GeoMap.css` | 497: retirada, nenhuma tela usava |
| 13 | 11/12 | Mapa: modo com menos movimento | `src/components/GeoMap.css` | 497: mesmo conserto da 11 |
| 14 | 11/12 | Desafio diário: virada do dia | `src/game/diario.ts` | 497: com o app aberto de um dia para o outro, mostra o dia de hoje |
| 15 | 11/12 | Desafio diário: sorteio igual para todos | `src/game/diario.ts` | 497: vista, sem mudança |
| 16 | 11/12 | Revisão: quando cada item volta | `src/game/leitner.ts` | 497: vista; espera decisão (decidir.md) |
| 17 | 11/12 | Perguntas: de onde saem as opções erradas | `src/game/perguntas.ts` | 497: vista, sem mudança |
| 18 | 11/12 | Estudo: marca de aprendido em cada país | `src/estudo/Estudo.tsx` | 497: vista, sem mudança |
| 19 | 11/12 | Estudo: contagem por região | `src/estudo/Estudo.tsx` | 497: vista, sem mudança |
| 20 | 11/12 | Estudo: rodada de treino | `src/estudo/Estudo.tsx` | 497: campo de escrever sem corretor e aviso de erro lido em voz alta |
| 21 | 11/12 | Estatísticas: cartões de número | `src/estatisticas/Estatisticas.css` | 500: "125 h 00 min" quebrava o cartão; de 100 horas em diante, só as horas |
| 22 | 11/12 | Estatísticas: lista de quizzes | `src/estatisticas/Estatisticas.css` | 500: os quizzes ganharam cartão; estavam soltos no fundo |
| 23 | 11/12 | Estatísticas: conquistas | `src/estatisticas/Estatisticas.css` | 500: vista, sem mudança |
| 24 | 11/12 | Estatísticas: barras de progresso | `src/estatisticas/Estatisticas.css` | 500: vista com dados, sem mudança |
| 25 | 11/12 | Topo da tela inicial | `src/index.css` | 499: medida em 3 tamanhos, claro e escuro; sem mudança |
| 26 | 11/12 | Topo compacto das outras telas | `src/index.css` | 499: medida em 3 tamanhos, claro e escuro; sem mudança |
| 27 | 11/12 | Listas de botões dos menus | `src/index.css` | 499: medida em 3 tamanhos, claro e escuro; sem mudança |
| 28 | 11/12 | Botão verde principal | `src/index.css` | 499: medida em 3 tamanhos, claro e escuro; sem mudança |
| 29 | 11/12 | Botão de voltar | `src/index.css` | 499: medida em 3 tamanhos, claro e escuro; sem mudança |
| 30 | 11/12 | Cabeçalho do jogo | `src/index.css` | 500: vista, sem mudança |
| 31 | 11/12 | Botões da tela inicial | `src/index.css` | 499: medida em 3 tamanhos, claro e escuro; sem mudança |
| 32 | 11/12 | Botões de resposta | `src/index.css` | 500: vista (foto da 498), sem mudança |
| 33 | 11/12 | Sinal de certo e errado | `src/index.css` | 502: vista, sem mudança |
| 34 | 11/12 | Animação de entrada das telas | `src/index.css` | 503: vista, sem mudança |
| 35 | 11/12 | Contorno de quem usa teclado | `src/index.css` | 502: vista; as janelas por cima da tela agora recebem e devolvem o foco |
| 36 | 11/12 | Cores do tema escuro | `src/index.css` | 499: medida em 3 tamanhos, claro e escuro; sem mudança |
| 37 | 11/12 | Títulos grandes | `src/index.css` | 499: medida em 3 tamanhos, claro e escuro; sem mudança |
| 38 | 11/12 | Títulos menores | `src/index.css` | 499: medida em 3 tamanhos, claro e escuro; sem mudança |
| 39 | 11/12 | Computador: programa sem internet | `electron/main.ts` | 503: abrir duas vezes traz a mesma janela; arquivo solto na janela não troca mais o jogo |
| 40 | 12/12 | Computador: janela do programa | `electron/main.ts` | 500: a janela cabe em notebook de 768 px de altura e encolhe até 480 px |
| 41 | 12/12 | Desafio diário: topo do calendário | `src/diario/Diario.css` | 502: vista em 360, 320 e 1280 px, sem mudança |
| 42 | 12/12 | Desafio diário: dia feito | `src/diario/Diario.css` | 503: o dia de hoje já feito ganhou contorno; a borda sumia no verde |
| 43 | 12/12 | Maior sequência de dias | `src/game/estatisticas.ts` | 503: regra lida, sem mudança |
| 44 | 12/12 | Globo do fundo da tela inicial | `src/components/GloboDecorativo.css` | 503: a sequência de dias ganhou fundo; por cima do globo não dava para ler |
| 45 | 12/12 | Botão redondo de voltar | `src/components/VoltarTopo.tsx` | 503: visto, sem mudança |
| 46 | 12/12 | Estudo: progresso do continente | `src/estudo/Estudo.tsx` | 502: vista, sem mudança |
| 47 | 12/12 | Estudo: legenda do mapa | `src/estudo/Estudo.css` | 502: vista, sem mudança |
| 48 | 12/12 | Estudo: ficha do país | `src/estudo/Estudo.css` | 502: margem no celular e dados alinhados; o voltar do Android fecha só a ficha |
| 49 | 12/12 | Estudo: bandeira na ficha | `src/estudo/Estudo.css` | 502: menor em 320 px, para o X não cobrir |
| 50 | 12/12 | Estudo: botão de fechar a ficha | `src/estudo/Estudo.css` | 502: fica no canto quando a ficha rola |
| 51 | 13/12 | Estudo: números da ficha | `src/estudo/Estudo.css` | 502: sempre alinhados à esquerda |
| 52 | 13/12 | Mapa: nomes escritos | `src/components/GeoMap.css` | 504: vistos, sem mudança |
| 53 | 13/12 | Mapa: nomes das cidades | `src/components/GeoMap.css` | 504: vistos, sem mudança |
| 54 | 13/12 | Mapa: nome da resposta revelada | `src/components/GeoMap.css` | 504: o nome do país errado cobria o país certo quando ele era pequeno |
| 55 | 13/12 | Mapa: botões de zoom | `src/components/GeoMap.css` | 503: vistos, sem mudança |
| 56 | 13/12 | Mapa: quadros das ilhas distantes | `src/components/GeoMap.css` | 504: vistos no mapa dos EUA, sem mudança |
| 57 | 13/12 | Mapa: dificuldade sem pistas | `src/components/GeoMap.css` | 503: vista, sem mudança |
| 58 | 13/12 | Mapa: dificuldade sem fronteiras | `src/components/GeoMap.css` | 503: vista, sem mudança |
| 59 | 13/12 | Botão voltar do Android dentro da tela | `src/components/voltaAndroid.ts` | 502: fecha também a ficha e o aviso de bloqueado |
| 60 | 13/12 | Tecla Esc no computador | `src/components/useEsc.ts` | 502: fecha também o aviso de bloqueado |
| 61 | 13/12 | Recordes de tempo | `src/game/recordes.ts` | 503: regra lida, sem mudança |
| 62 | 13/12 | Exportar o progresso | `src/game/backup.ts` | 503: a cópia não voltava para quem abriu país no Domínio; ver 74 |
| 63 | 13/12 | Arquivo do progresso baixado | `src/App.tsx` | 505: o nome do arquivo leva a data |
| 64 | 13/12 | Arquivo das estatísticas baixado | `src/App.tsx` | 505: o nome do arquivo leva a data |
| 65 | 13/12 | Botão de escolher arquivo | `src/index.css` | 505: lido, sem mudança |
| 66 | 13/12 | Sequência de dias seguidos | `src/game/diario.ts` | 503: regra lida, sem mudança |
| 67 | 13/12 | Busca: caixa de escrever | `src/index.css` | 503: vista, sem mudança |
| 68 | 13/12 | Busca: filtros | `src/pesquisa/Pesquisa.tsx` | 503: vistos, sem mudança |
| 69 | 13/12 | Rota entre países: cálculo do caminho | `src/extras/logica.ts` | 503: regra lida, sem mudança |
| 70 | 13/12 | Rota entre países: sorteio | `src/extras/logica.ts` | 503: regra lida, sem mudança |
| 71 | 13/12 | Zerar um quiz | `src/game/zerar.ts` | 503: regra lida, sem mudança |
| 72 | 13/12 | Nomes de cidades amontoadas | `src/components/rotulos.ts` | 504: regra lida, sem mudança |
| 73 | 14/12 | Botão voltar do Android entre telas | `src/components/voltaAndroid.ts` | 502: regra lida, sem mudança |
| 74 | 14/12 | Importar o progresso | `src/game/backup.ts` | 503: aceita o último país do Domínio (a cópia inteira era recusada) e desfaz tudo se o aparelho encher no meio |
| 75 | 14/12 | Domínio: níveis de cidades | `src/dominio/DominioAmerica.tsx` | 504: porcentagem e tempo em linha própria; quebravam no meio da frase |
| 76 | 14/12 | Domínio: cor do progresso no mapa | `src/game/dominio.ts` | 504: vista, sem mudança |
| 77 | 14/12 | Domínio: quanto falta para liberar | `src/game/dominio.ts` | 504: regra lida, sem mudança |
| 78 | 14/12 | Domínio: medalhas | `src/game/dominio.ts` | 504: vistas, sem mudança |
| 79 | 14/12 | Domínio: progresso dos estados | `src/game/dominio.ts` | 504: regra lida, sem mudança |
| 80 | 14/12 | Tela de zerar quizzes | `src/App.tsx` | 504: mostra só os quizzes que têm o que apagar |
| 81 | 14/12 | Zerar a revisão | `src/game/leitner.ts` | 504: regra lida, sem mudança |
| 82 | 14/12 | Domínio: apagar dados de um país | `src/dominio/ApagarDados.tsx` | 504: lido, sem mudança |
| 83 | 14/12 | Domínio: divisão dos estados em grupos | `src/game/grupos.ts` | 504: regra lida, sem mudança |
| 84 | 14/12 | Usuários: criar | `src/game/usuarios.ts` | 504: regra lida, sem mudança |
| 85 | 14/12 | Usuários: trocar | `src/game/usuarios.ts` | 504: regra lida, sem mudança |
| 86 | 14/12 | Pergunta do nome na primeira vez | `src/usuarios/Usuarios.tsx` | 499: refeita com o tutorial |
| 87 | 14/12 | Ícones da tela inicial | `src/components/IconesInicio.tsx` | 503: vistos, sem mudança |
| 88 | 15/12 | Bandeiras: países ou estados | `src/App.tsx` | 505: vista, sem mudança |
| 89 | 17/12 | Aviso do cadeado | `src/components/Bloqueado.tsx` | 502: fecha com o voltar do Android e com Esc |
| 90 | 17/12 | Domínio: liberar as cidades | `src/game/dominio.ts` | 504: regra lida, sem mudança |
| 91 | 19/12 | Nome da divisão de cada país | `src/dominio/divisoes.ts` | 505: em 15 idiomas saía em inglês; traduzido |
| 92 | 19/12 | Estudo: conteúdo da ficha | `src/estudo/Estudo.tsx` | 502: vista |
| 93 | 22/12 | Quiz de forma de governo | `src/extras/governo.ts` | 505: visto, sem mudança |
| 94 | 22/12 | Notas de países em disputa | `src/components/NotasDisputa.tsx` | 502: nota da Antártida sem repetição |
| 95 | 22/12 | Conta dos pontos | `src/game/pontos.ts` | 504: regra lida, sem mudança |
| 96 | 22/12 | Tela Sobre e fontes | `src/components/Sobre.tsx` | 504: um crédito tinha texto em português em todos os idiomas |
| 97 | 22/12 | Estudo: cartão de nomes | `src/estudo/Estudo.tsx` | 502: sem siglas soltas de moeda |
| 98 | 22/12 | Perguntas: enunciado | `src/perguntas/Perguntas.tsx` | 505: visto; o título longo com estrela não quebra mais a palavra |
| 99 | 22/12 | Quizzes de ano: opções | `src/extras/Extras.tsx` | 505: vistas, sem mudança |
| 100 | 22/12 | Perguntas: lista de erros | `src/perguntas/Perguntas.css` | 505: a pergunta igual em todas as linhas aparece uma vez só |
