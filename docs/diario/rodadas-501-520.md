# Rodadas 501 a 520

### Rodada 501 — Programa do servidor, ainda sem publicar

- **O que é:** o programa que vai rodar na Cloudflare e guardar o placar on-line, as sugestões e o progresso de quem entrar com o Google. Nada muda no app ainda.
- **Dois aparelhos:** quem grava depois de outro aparelho recebe a versão mais nova para juntar; nenhum apaga o outro.
- **Privacidade:** o banco não guarda e-mail, nome da conta nem endereço de internet.
- **Arquivos:** `servidor/`, `tsconfig.servidor.json`, `tsconfig.json`, `.gitignore`, docs.
- **Verificação:** 7 testes contra um banco de verdade, com credenciais falsas de vários tipos recusadas; fluxo inteiro no simulador da Cloudflare, com 1,4 MB de progresso; todas as etapas do `npm run check`. Não testado com uma credencial verdadeira do Google.
- **Commit:** "Servidor do placar, das sugestões e do progresso, sem publicar".

### Rodada 502 — Ficha do país no Modo estudo

- **Voltar do Android:** com a ficha do país ou o aviso de "bloqueado" abertos, o voltar saía da tela de baixo. Agora fecha só a janela. A tecla Esc também fecha o aviso.
- **Ficha:** tem margem no celular (encostava nas bordas), os dados ficam sempre alinhados à esquerda e o X continua no canto quando a ficha rola.
- **Cartões dos países:** os da mesma linha têm a mesma altura; em tela larga cabem mais por linha (eram dois, de 484 px cada).
- **Moeda:** Kiribati e Tuvalu mostravam as siglas "KID" e "TVD" soltas, sem nome na fonte; ficou só o dólar australiano.
- **Antártida:** a nota repetia "reivindicações sobrepostas", já dito no título; tirado nos 19 idiomas.
- **Teclado:** ao abrir, o foco vai para a janela; ao fechar, volta ao botão de antes.
- **Arquivos:** `src/estudo/Estudo.tsx` e `.css`, `src/components/{useEsc,focar}.ts`, `src/components/Bloqueado.tsx`, `src/data/disputas.json`, `scripts/dados/{build-disputas,disputas-traducoes}.mjs`, `src/telas.test.tsx`.
- **Verificação:** todas as etapas do `npm run check` (554 testes, um novo); fotos em 360, 320 e 1280 px, claro e escuro. Não testado num celular de verdade.
- **Commit:** "Ficha do país: voltar fecha só a ficha, margem no celular e cartões iguais".

### Rodada 503 — Importar o progresso voltou a funcionar

- **Importar o progresso:** quem já tinha aberto um país no Modo domínio recebia "arquivo inválido" com a própria cópia, desde a 0.50.1. O último país aberto é texto simples, e a conferência só aceitava JSON. As cópias já salvas voltam a servir. Se o aparelho encher no meio, tudo volta como estava.
- **Programa do computador:** abrir duas vezes traz a janela que já existe; antes eram dois jogos gravando no mesmo progresso. Um arquivo solto em cima da janela não abre mais no lugar do jogo.
- **Tela inicial:** "5 dias seguidos" ganhou fundo; ficava em cima do globo, sem leitura.
- **Desafio diário:** o dia de hoje, já feito, tem contorno amarelo visível.
- **Modo domínio:** o texto dos cartões não encosta mais na borda; o rodapé passou de 9,6 para 12 px.
- **Arquivos:** `src/game/backup.ts` (+teste), `electron/main.ts`, `src/index.css`, `src/diario/Diario.css`, docs.
- **Verificação:** todas as etapas do `npm run check` (556 testes, dois novos); fotos em 360, 320 e 1280 px, claro e escuro; programa aberto de verdade no computador, duas vezes seguidas. Não testado num celular de verdade.
- **Commit:** "Importar o progresso aceita a cópia de quem usou o Modo domínio".

### Rodada 504 — O país certo não fica mais escondido

- **Resposta revelada:** depois de três erros, o nome do país errado podia cobrir o país certo. Na África, "República Democrática do Congo" escondia Uganda inteira. Agora o nome do erro desvia do lugar certo.
- **Zerar progresso de um quiz:** lista só os quizzes que têm progresso; antes vinham todos.
- **Níveis de cidades:** porcentagem e melhor tempo em linha própria.
- **Configurações:** o acento de "Áudio" saía cortado na aba.
- **Sobre:** o crédito dos vulcões tinha um pedaço em português em todos os idiomas.
- **Arquivos:** `src/components/{rotulos.ts,Abas.css,Sobre.tsx}`, `src/game/zerar.ts`, `src/App.tsx`, `src/dominio/DominioAmerica.tsx`, `src/maiores/MaioresCidades.tsx`, `src/index.css`, testes, docs.
- **Verificação:** todas as etapas do `npm run check` (557 testes, um novo); fotos em 360 e 320 px, claro e escuro. Não testado num celular de verdade.
- **Commit:** "O nome do país errado não cobre mais o país certo".

### Rodada 505 — Fim da lista das 100 coisas mais antigas

- **Nome da divisão:** em 15 idiomas, "estados", "províncias" e os outros saíam em inglês no meio da frase ("Quiz: states" em alemão). Traduzidos; em suaíli, a frase mudou para concordar com qualquer um deles.
- **Lista de erros:** quando a pergunta é igual em todas as linhas ("Qual é o país desta bandeira?"), aparece uma vez só, no alto. Cabem nove erros na tela, eram oito.
- **Título longo:** "Ano de independência do país" quebrava como "independênc-ia". Com a estrela ao lado, o ícone dá lugar à palavra.
- **Usuários:** o campo pergunta o nome, em vez de repetir o texto do botão.
- **Domínio:** a porcentagem sem o traço, que ficava solto no começo da linha.
- **Arquivos baixados:** o nome leva a data, para não confundir uma cópia com outra.
- **Arquivos:** `src/dominio/divisoes.ts` (+teste), `src/i18n/sw.ts`, `src/perguntas/Erros.tsx`, `src/components/Cabecalho.tsx`, `src/usuarios/`, `src/dominio/DominioAmerica.tsx`, `src/App.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check` (558 testes, um novo); fotos em 360 e 320 px, claro e escuro. As traduções não foram revisadas por quem fala os idiomas.
- **Commit:** "Nome da divisão dos países em todos os idiomas e fim da lista das mais antigas".

### Rodada 506 — Regiões do Modo estudo abrem com menos trava

- **Placa de vídeo:** a primeira ligação do WebGL parava a página por até 67 ms (4x mais lento), bem na abertura do primeiro mapa; as seguintes levam 5 ms. Agora ela é feita antes, com a tela parada, no fim de `adiantarPaises`.
- **Cartões dos países:** entravam no mesmo quadro que o mapa. Agora esperam três quadros e vêm de quatro em quatro (`AosPoucos` ganhou `porVez` e `espera`).
- **Medido (pior parada, 4 aberturas, 4x mais lento, antes → depois):** América Central 65–119 → 42–76 ms; Sudeste Asiático 50–79 → 26–31 ms; Domínio América 44–53 → 48–56 ms (sem ganho).
- **Arquivos:** `src/components/{mapaGl.ts,GeoMap.tsx,AosPoucos.tsx}` (+teste), `src/estudo/Estudo.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check` (558 testes); fotos da região em 360 e 320 px. Não medido num celular de verdade.
- **Commit:** "Regiões do Modo estudo abrem com menos trava".

### Rodada 507 — Níveis de habilidade, botões que reagem e tela inicial com destaque

- **Pedido do usuário:** app mais bonito e humano, pequenas animações ao tocar, níveis de habilidade com divisões, e uma rodada de conteúdo a cada cinco de melhora (512, 518...).
- **Níveis:** Bronze, Prata, Ouro, Platina, Diamante e Mestre, cada um com III, II e I. Quiz terminado vale 1 ponto; sem errar, ou digitando tudo, mais 2; repetir não soma. Quem já jogou recebe o nível na hora. Medalha na tela inicial, caminho até o próximo nas Estatísticas e aviso ao subir.
- **Animações:** botão afunda no toque; resposta certa pula, errada treme; placar final cresce. Param com "Reduzir movimento".
- **Tela inicial:** "Começar" em dourado, nomes em negrito.
- **Tentativa desfeita:** cartões do Modo domínio de quatro em quatro não reduziram a pior parada (48 a 57 ms antes, 49 a 55 depois).
- **Arquivos:** `src/game/{nivel.ts,estatisticas.ts}` (+teste), `src/components/Nivel.{tsx,css}`, `src/App.tsx`, `src/estatisticas/Estatisticas.tsx`, `src/index.css`, `src/perguntas/Perguntas.css`, `src/i18n/*`, docs.
- **Verificação:** todas as etapas do `npm run check` (560 testes, dois novos); fotos em 360, 320 (alemão, letra grande, escuro) e 1280 px. Não visto num celular de verdade; traduções sem revisão de quem fala os idiomas.
- **Commit:** "Níveis de habilidade, botões que reagem ao toque e tela inicial com destaque".

### Rodada 508 — O fim do quiz reage ao resultado e as listas mostram o progresso

- **Fim do quiz:** a frase muda conforme os acertos ("Perfeito!", "Mandou bem!", "Quase lá!", "Cada partida ajuda a lembrar."). Sem nenhum erro, aparece um carimbo de passaporte. Vale para mapas (clicar e digitar), perguntas, Mais quizzes e Modo estudo.
- **Listas:** cada quiz mostra ✓ se foi terminado e estrela se foi dominado; o continente mostra quantos foram terminados ("1/3"). Vale em Começar, Mapas, continentes, Bandeiras, Capitais, Mais quizzes e Favoritos.
- **Favoritos vazio:** ganhou um botão para o Modo treino.
- **Arquivos:** `src/components/{Reacao,Marca}.{tsx,css}`, `src/game/nivel.ts` (+teste), `src/App.tsx`, telas de quiz, `src/i18n/*`, docs.
- **Verificação:** todas as etapas do `npm run check` (561 testes, um novo); fotos em 360, 320 (escuro, letra grande) e 1280 px (só o fim dos quizzes de mapa). Não visto: o fim do Modo estudo por foto, celular de verdade. Traduções sem revisão de quem fala os idiomas.
- **Commit:** "O fim do quiz reage ao resultado e as listas mostram o progresso".

### Rodada 509 — Tela inicial do computador com o globo ao lado

- **Computador e tablet deitado:** a tela inicial tem a lista à esquerda e o globo inteiro à direita. Antes a lista ficava no meio, com vazio dos lados e o globo cortado embaixo. No celular não muda.
- **Desafio diário:** o resultado do dia mostra a mesma frase e o mesmo carimbo dos quizzes.
- **Estatísticas de quem nunca jogou:** um convite com o botão "Começar", no Resumo e em Seus quizzes.
- **Arquivos:** `src/components/GloboDecorativo.css`, `src/diario/Diario.tsx`, `src/estatisticas/Estatisticas.{tsx,css}`, `src/App.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check` (561 testes); fotos em 360, 320, 900, 960, 1280 e 1920 px. O fim do Desafio diário foi visto com um resultado colocado pelo robô, não jogando as 10 perguntas. Não visto num celular de verdade.
- **Commit:** "Tela inicial do computador com o globo ao lado".

### Rodada 510 — Painel do computador, coração nos favoritos e versão 0.121.0

Pedido do usuário em 2026-12-26.

- **Favoritos:** a estrela virou coração, branco com contorno preto; fica vermelho quando o quiz está guardado. A estrela agora só quer dizer "dominado".
- **Tela inicial:** saiu o botão "Começar", que repetia Modo treino, Mapas. "Modo treino" passou a ser o primeiro, em dourado.
- **Computador (1100 px ou mais):** painel à direita em todos os menus, com o nível e o caminho até o próximo, a semana do Desafio diário, o **país do dia** (novo; abre a ficha completa), os **últimos quizzes jogados** (novo) e os favoritos. As listas ficam em duas colunas, com cartões maiores. Em monitor de 1700 px ou mais, os menus crescem 28%. Durante os jogos o painel some.
- **País do dia:** usa a lista e as fichas que o app já tem; passa pelos 198 países antes de repetir.
- **Últimos quizzes:** guardados em `seterra:recentes`, a partir desta versão.
- **Fluidez:** abertura de oito telas medida 4 vezes mais lenta, antes (506) e depois (509): sem diferença que passe da variação entre medidas; pior parada entre 18 e 36 ms, contra 18 a 46 ms.
- **Arquivos:** `src/components/{PainelLado.tsx,PainelLado.css,useLargo.ts,Cabecalho.tsx,IconesInicio.tsx}`, `src/game/{recentes,paisDoDia,favoritos,salvar,estatisticas}.ts`, `src/diario/{semana.ts,Diario.tsx}`, `src/estudo/Estudo.tsx`, `src/App.tsx`, `src/i18n/*`, testes, robôs, docs.
- **Verificação:** todas as etapas do `npm run check` (563 testes, dois novos); fotos em 1100, 1366 e 1920 px, e em 360 px. Não visto num celular de verdade. Traduções sem revisão.
- **Commit:** "Versão 0.121.0: níveis, painel do computador e coração nos favoritos".

### Rodada 511 — Telas de pergunta maiores no computador

- **Antes:** no computador, a pergunta e as respostas ficavam pequenas no alto da tela, como no celular. **Agora** (1100 x 740 px ou mais): enunciado e respostas com letra maior, botões mais altos, bandeira da pergunta com o dobro da largura e bandeiras das respostas com 220 px em vez de 120. Pergunta só de texto desce um pouco.
- **Mapa das perguntas:** mede-se pela altura da tela, para o botão "Próxima" caber sempre.
- **Bandeiras e Capitais:** a tela de escolher o jeito de jogar também ganhou o painel, com os dois jeitos em cartões lado a lado.
- **Favoritos:** o painel não repete a lista que já está na tela.
- **Fluidez do painel:** sete aberturas no computador 4 vezes mais lento, três vezes cada: pior quadro entre 18 e 39 ms.
- **Arquivos:** `src/perguntas/Perguntas.css`, `src/components/{PainelLado.tsx,PainelLado.css}`, `src/App.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`; robô respondeu 135 perguntas em cinco quizzes, em 1440x810, 1366x768 e 1280x740 com texto grande e letra para dislexia: "Próxima" sempre dentro da tela e o enunciado parado ao responder. O celular não muda: as regras só valem em tela larga.
- **Commit:** "Telas de pergunta maiores no computador".

### Rodada 512 — Sete quizzes novos (rodada de conteúdo)

- **Novo, de tocar no mapa:** Linha do Equador, Trópico de Câncer, Trópico de Capricórnio e Meridiano de Greenwich: achar os países com terras cortadas pela linha.
- **Novo, de escolher:** País pelos vizinhos (três vizinhos que só um país tem), Quem não é vizinho e Capital mais próxima (mostra a distância depois da resposta).
- **Dados:** tudo calculado com fontes que o projeto já tinha; nada foi baixado. Caso discutível fica fora do toque ou do sorteio (`DATA_SOURCES.md`).
- **Fluidez:** Capital mais próxima parava 136 a 161 ms ao abrir, e País pelos vizinhos, 56 (celular 4 vezes mais lento). Agora só as dez perguntas da rodada são montadas: 22 a 43 e 19 a 21 ms. O mapa do Equador levou 67 ms na primeira abertura e de 27 a 38 nas outras.
- **Arquivos:** `src/extras/{Extras.tsx,tipos.ts,mapaDosMembros.ts}`, `src/data/{linhasImaginarias.json,paises.ts}`, `scripts/dados/build-linhas-imaginarias.mjs`, `src/i18n/*`, testes, docs.
- **Verificação:** todas as etapas do `npm run check`, com três testes novos; fotos em 360 px, em 320 px com texto grande em alemão e em 1440 px. Traduções sem revisão. Não testado num celular de verdade.
- **Commit:** "Sete quizzes novos: linhas imaginárias, vizinhos e capitais próximas".

### Rodada 513 — Rios, mares e lagos abrem sem parada no toque

- **Medido:** 12 aberturas no celular 4 vezes mais lento. As piores: Mundo inteiro (51 a 102 ms), Oceanos, Rios e Lagos (41 a 60 ms) e Busca (34 a 47 ms).
- **Oceanos, Rios e Lagos:** a parada no quadro do toque sumiu: o centro de cada lugar vem pronto em arquivo. O pior quadro da abertura costuma ficar entre 21 e 34 ms, contra 41 a 60; em 4 de 18 aberturas ainda houve um quadro de 41 a 63 ms, no primeiro mapa. Ilhas do Pacífico: sem diferença.
- **Busca:** os nomes de todos os estados só são lidos quando a lista precisa deles. A parada no toque (cerca de 35 ms) sumiu; a que vem 0,1 s depois, ao carregar o "Mais quizzes", continua (32 a 48 ms).
- **Mundo inteiro:** visto no perfil, sem mudança. O que pesa é montar as formas e medi-las.
- **Arquivos:** `src/extras/{Extras.tsx,rodadas.test.ts}`, `src/data/centrosLugares.json`, `scripts/dados/build-centros-lugares.mjs`, `src/App.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`, com um teste novo; a Busca dá os mesmos resultados de antes em seis textos; fotos em 360 px. Não testado num celular de verdade.
- **Commit:** "Rios, mares e lagos abrem sem parada no toque".

### Rodada 514 — Quizzes de estados abrem sem travar

- **Medido** (celular 4 vezes mais lento, três aberturas de cada, pior quadro), pela Busca:
  - Estados da Rússia: 203 a 251 ms antes; 39 a 42 depois, com uma abertura de 82 logo ao ligar o navegador.
  - Estados do Brasil: 95 a 160 antes; 36 a 48 depois.
  - Cidades do Brasil: 98 a 101 antes; 35 a 40 depois.
- **Como:** ler o arquivo, simplificar os contornos, preparar os vizinhos e medir o país vão em pedaços, com a tela livre entre eles.
- **Mundo inteiro:** 51 a 60 ms antes; 39 a 43 depois. Os tons dos países eram calculados de novo no toque em "Jogar", mesmo já prontos. Continentes: diferença pequena.
- **Tentado e desfeito:** esconder as formas até a placa de vídeo assumir (não ajudou).
- **Arquivos:** `src/components/{GeoMap.tsx,mapaGeometria.ts,simplificar.ts,folga.ts,enquadrarPais.test.ts}`, `src/dominio/DominioAmerica.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`, com um teste novo; o desenho de nove países é o mesmo de antes (diferença menor que 0,000001 pixel), e o mapa aparece quase no mesmo tempo (de 82 ms antes a 67 ms depois); fotos em 360 px. Não testado num celular de verdade.
- **Commit:** "Quizzes de estados abrem sem travar".

### Rodada 515 — Canadá, Japão e outros países grandes abrem sem travar

- **Medido** (celular 4 vezes mais lento, três aberturas de cada, pior quadro), quiz de estados pela Busca:
  - Canadá: 270 a 287 ms antes; 39 a 41 depois, com uma abertura de 91 logo ao ligar o navegador.
  - Japão: 74 a 75 antes; 32 a 34 depois. Cidades do Japão: 78 a 121 antes; 32 a 38 depois.
  - Noruega: 99 a 100 antes; 52 a 61 depois.
  - Chile: 70 a 75 antes; 29 a 40 depois. Indonésia: 64 a 69 antes; 26 a 37 depois.
  - Estados Unidos: sem mudança (53 a 82).
- **Como:** a fronteira só é procurada nos vizinhos que podem encostar, e o resto das medidas vai em pedaços.
- **Mundo inteiro no Pacífico:** conferido; é a pergunta 5 de `docs/pendencias/decidir.md`, à espera do usuário. Nada mudou.
- **Arquivos:** `src/components/{mapaGeometria.ts,GeoMap.tsx,enquadrarPais.test.ts}`, `src/dominio/DominioAmerica.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`, com um teste novo; o desenho de doze países é o mesmo de antes; fotos em 360 px. Não testado num celular de verdade.
- **Commit:** "Canadá, Japão e outros países grandes abrem sem travar".

### Rodada 516 — Estados Unidos e Noruega abrem mais leves

- **Medido** (celular 4 vezes mais lento, quatro aberturas de cada, pior quadro; entre parênteses, a primeira ao ligar o navegador):
  - Estados dos Estados Unidos: 58 a 60 ms antes (59); 31 a 44 depois (68).
  - Cidades dos Estados Unidos: 36 a 38 depois (42). Na rodada 515, outra versão do código deu 57 a 66.
  - Estados da Noruega: 49 a 57 antes (83); 30 a 37 depois (40).
- **Como:** cada parte do mapa é medida uma vez só, nas folgas antes do toque em "Jogar".
- **Jogando:** com o mesmo celular lento, errar (Mundo inteiro, Rússia, Brasil e cidades do Brasil), acertar, terminar e jogar de novo (Áustria e Brasil) ficam em 17 a 20 ms por quadro, o ritmo normal da tela. Três quadros isolados passaram disso: 30, 33 e 42. Nada a mudar.
- **Arquivos:** `src/components/{mapaGeometria.ts,GeoMap.tsx}`, docs.
- **Verificação:** todas as etapas do `npm run check`; o desenho de nove mapas é o mesmo de antes; fotos em 360 px. Não medido: acertar no Mundo inteiro (o robô passou do tempo) e num celular de verdade.
- **Commit:** "Estados Unidos e Noruega abrem mais leves".

### Rodada 517 — A primeira abertura do mapa para menos

- **O que mudou:** o botão de recentrar o mapa, os cadeados e o aviso de fronteira em disputa agora são desenhos do jogo, iguais em todo aparelho. O "✗" do erro e o "✕" de fechar viraram "×", que a fonte do jogo tem.
- **Medido** (celular 4 vezes mais lento, navegador recém-ligado a cada vez, três aberturas, pior quadro):
  - Mundo inteiro: 89 a 100 ms antes; 65 a 75 depois.
  - Estados do Brasil: 78 a 88 antes; 49 a 59 depois.
  - Estados do Canadá: 70 a 92 antes; 49 a 69 depois.
- **Conferido e já liso:** jogar no modo realista (Mundo, Brasil e Rússia; quase sempre 18 a 20, com um 33 e um 41), digitar a resposta (17 a 20, com um 39) e as opções dos Ajustes (18 a 21; "Ponto de vista do mapa", 25 a 26).
- **Modo realista ao abrir:** Brasil, Rússia, Suíça, Canadá, Estados Unidos e Mundo, 27 a 53 depois da primeira abertura, no nível do modo normal.
- **Arquivos:** `src/components/{IconesInicio.tsx,GeoMap.tsx,GeoMap.css,NotasDisputa.tsx}`, `src/App.tsx`, `src/index.css`, `src/dominio/DominioAmerica.tsx`, `src/estudo/Estudo.tsx`, `src/extras/Extras.tsx`, `src/perguntas/Perguntas.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos em 360 px no tema claro e no escuro. Não testado num celular de verdade.
- **Commit:** "A primeira abertura do mapa para menos".

### Rodada 518 — Seis quizzes novos (rodada de conteúdo)

- **Novo, em "Mais quizzes":** Capital mais ao norte, Distância entre capitais, País da cidade (as 100 maiores do mundo), Cidade mais populosa (mostra a população depois da resposta), País do estado (1.628 estados de 91 países) e Nome na língua local ("Magyarország" é a Hungria).
- **Dados:** só fontes que o projeto já tinha; nada foi baixado. Regiões disputadas ficam fora (`DATA_SOURCES.md`).
- **Corrigido antes de salvar:** na distância, a certa quase sempre era a maior opção; as notas de disputa apareciam sem relação com a pergunta; "País do estado" abria em 38 a 41 ms.
- **Fluidez** (celular 4 vezes mais lento, pior quadro ao abrir): os seis ficam entre 18 e 28 ms.
- **Arquivos:** `src/extras/{Extras.tsx,tipos.ts,rodadas.test.ts}`, `src/data/estadosDoQuiz.json`, `scripts/dados/build-estados-do-quiz.mjs`, `src/i18n/*`, docs.
- **Verificação:** todas as etapas do `npm run check`, com dois testes novos; fotos em 360 px e, em alemão com texto grande, em 320 px. Traduções sem revisão. Não testado num celular de verdade.
- **Commit:** "Seis quizzes novos: capitais, cidades, estados e nomes locais".

### Rodada 519 — Nomes dos países na língua local corrigidos

- **O que mudou:** a opção que mostra o nome também na língua do país, e o quiz "Nome na língua local", trazem San Marino (era "San Marco"), Mongólia em letras legíveis e Eritreia, Sri Lanka, Taiwan e Jamaica corrigidos. Catorze países que não tinham nome local ganharam, como China (中国) e Dinamarca (Danmark). Só falta o Butão.
- **Como:** os 183 nomes que já existiam foram comparados com o Unicode CLDR, que vem no Node. Em 11 deles, de língua rara, o CLDR não tinha nome para comparar.
- **Fluidez ao mexer no mapa** (celular 4 vezes mais lento, tela 3x; Mundo, Rússia, Noruega e cidades do Brasil; Mundo e Brasil no realista): arrastar rápido, aproximar e afastar ficam em 18 a 20 ms. Em três das seis medições houve um quadro isolado de 42 a 46 ms em cerca de 550. É a limpeza de memória do navegador.
- **Correção (rodada 522):** a medida das "cidades do Brasil" foi feita na tela de escolha do estado, porque as cidades estavam trancadas. O quiz de cidades só foi medido na 522.
- **Arquivos:** `scripts/dados/build-nomes-locais.mjs`, `src/data/{nomesLocais.json,nomesLocais.test.ts}`, `src/extras/Extras.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`, com um teste novo. Sem foto dos nomes novos. Não testado num celular de verdade.
- **Commit:** "Nomes dos países na língua local corrigidos".

### Rodada 520 — Botões de zoom soltos no fim do quiz e versão 0.122.0

- **O que mudou:** no fim do quiz de um país, no celular em pé, o quadro do resultado cobria 2 px dos botões de zoom. Agora sobram 8 px entre eles, e o mapa encolhe 10 px para não ficar embaixo dos botões.
- **Conferido:** os nomes locais corrigidos na rodada 519 aparecem certos no mapa (China, Mongólia, Sri Lanka e Taiwan).
- **Versão:** 0.121.0 → 0.122.0, pelos quizzes novos das rodadas 512 e 518. APK e exe gerados; site não publicado.
- **Arquivos:** `src/game/JogoTela.css`, `package.json`, `package-lock.json`, `android/app/build.gradle`, `README.md`, docs.
- **Verificação:** todas as etapas do `npm run check`; medidas e fotos em 360 x 740 (Áustria e Espanha), e medida em 320 x 568 com texto grande. Não testado num celular de verdade.
- **Commit:** "Versão 0.122.0: botões de zoom soltos no fim do quiz".
