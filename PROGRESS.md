# Progresso

Status das partes do projeto. Atualizar ao fim de cada parte.

- [x] Parte 0 — Base do projeto (Vite + React + TypeScript, dependências, CLAUDE.md, DATA_SOURCES.md, .gitignore)
- [x] Parte 1 — Dados: geo.ts (países e estados), quizzes.ts (europa, america, estados-eua), aliases.ts e validação (npm run validate)
- [x] Parte 2 — Componente GeoMap (SVG, fitExtent, identidade para EUA, zoom/arrastar, marcadores de centroide) e página /dev
- [x] Parte 3 — Modo clicar: lógica em src/game/clickMode.ts (testes), tela ClickGame com progresso, erros, cronômetro e resumo
- [x] Parte 4 — Modo digitar: normalização e correspondência exata em src/game/typeMode.ts (testes), tela TypeGame com contador, cronômetro e Desistir
- [x] Parte 5 — App navegável: tela inicial, escolha de modo, recordes em localStorage (try/catch), tema claro/escuro, layout responsivo, textos em src/textos.ts
- [x] Parte 6 — Dados do mundo: 195 países em src/data/world.json, bandeiras conferidas, nomes das capitais em português, Nauru e Palestina sem capital (inexistente), validate:world passando. Revisar: capitais de Tanzânia, Benin e Costa do Marfim.
- [x] Parte 7 — Mapa-mundo: enquadramento por sub-região (dados), Pacífico, marcadores na capital para países sem forma, /dev mostra as 13 sub-regiões. Pendente: conferência visual de Fiji, Kiribati e Rússia no antimeridiano.
- [x] Parte 8 — Quizzes do mundo: um por sub-região (13), um por continente (5) e um com o mundo inteiro. Menu em níveis: Mundo > continente > sub-região > modo. Mapa dos EUA voltou ao sentido certo. Aliases conferidos na Wikipédia.
- [x] Parte 9 — Domínio EUA: 50 estados com progresso e cor por domínio; níveis 5/10/20/50 com aviso quando o estado tem menos cidades; mapa ampliado com pontos que crescem com o zoom e rótulo no hover/acerto; modos clicar e digitar (com St./Saint e Ft./Fort); progresso por estado e nível; rodapé com a fonte.
- [x] Ajuste do modo clicar: nome nunca aparece no hover; acerto de primeira fica verde, depois de erro fica amarelo; após 3 erros seguidos o alvo pisca cinza claro e vermelho com o nome na frente até ser clicado.
- [x] Parte 10 — Capitais e bandeiras: perguntas capital→país, país→capital (digitar, com aliases), bandeira→país e país→bandeira (4 opções da mesma sub-região); modo misto; dificuldade do mapa (com fronteiras, sem fronteiras, sem pistas). Pendente: dificuldade ainda não se aplica às perguntas de texto.
- [x] Parte 11 — Modo estudo e revisão: 4 etapas por sub-região (identidades com mapa de domínio, pistas e mnemônicos, curiosidades, desafio de 3 perguntas); estrutura vazia em src/data/study/ (conteúdo a escrever pelo usuário); repetição espaçada Leitner com 5 caixas para países, capitais e cidades; Revisão do dia.
- [x] Parte 12 — Polimento visual e desempenho: tokens de design (cores, espaçamento, tipografia) com tema claro, escuro e automático; modo daltonismo (azul e laranja) com sinal além da cor (traço sólido, pontilhado ou tracejado no mapa, ✓ e ✗ nos textos); animações de até 200 ms, desligadas com prefers-reduced-motion; zoom do mapa sem re-render do React; alvos de toque de 44 px e mapa limitado no celular no modo digitar; foco visível; PWA instalável e offline (vite-plugin-pwa); dados geográficos e telas pesadas sob demanda.
- [x] Parte 13 — Acabamento final: estatísticas por quiz e modo (melhor tempo e precisão), cinco conquistas, desafio diário com semente pela data e compartilhamento (Web Share API, com cópia como alternativa); idiomas pt-BR, en e es (textos em src/i18n, nomes de países pelo i18n-iso-countries, estados e cidades dos EUA com nome oficial em inglês); testes de normalização, aliases, caixas Leitner, estatísticas, diário e compartilhamento; npm run check e GitHub Actions; README final com fontes e licenças.
- [x] Parte 14 — Tradução completa: capitais em en e es, estados em pt e es (en pelo Census), testes de cobertura dos nomes. Cidades dos EUA continuam em inglês.
- [x] Parte 15 — Executável para Windows: Electron em electron/main.ts e electron/preload.ts (janela 1280x800, mínimo 900x600, contextIsolation ligado, nodeIntegration desligado, sandbox ligado, pedidos externos bloqueados, links abrem no navegador); build separado com npm run build:electron (base ./, sem service worker, sem módulos ES para funcionar em file://); npm run electron:dev e npm run dist (release/Seterra-0.1.0-portable.exe, portátil, ícone do app). Testado: app renderiza, localStorage sobrevive a fechar e reabrir, exe portátil abre offline. Executável não é assinado.
- [x] Parte 16 — Interface: tipografia (Fraunces e Atkinson Hyperlegible, offline), paleta azul-mar, tela inicial em blocos, mapas de continente centralizados no celular e no computador.
- [x] Parte 17 — Mapas: mapa-múndi com rolagem horizontal infinita (países que cruzam a linha de data aparecem inteiros); quizzes de continente com arraste limitado à área dos países.
- [x] Parte 18 — Zoom dos continentes: área de desenho acompanha o quiz, que abre maior e cabe na tela; altura limitada pela tela no computador; arraste e zoom mínimo não saem da área do quiz.
- [x] Parte 19 — Cores do mapa: verde = não clicado; branco = acertou de primeira; amarelo = acertou de segunda; vermelho = revelado; errado 3 vezes pisca branco e vermelho até clicar, então fica vermelho.
- [x] Parte 20 — Visual novo: marca azul-marinho com dourado e verde de sucesso, bloco de topo na tela inicial, tela de estatísticas em cartões (resumo, lista de quizzes com barra e percentual, conquistas), com layouts para computador, tablet e celular.
- [x] Parte 21 — Ícones por quiz, botão verde de ação principal, cabeçalho comum nas telas de modo, estudo, domínio, perguntas, desafio diário e estatísticas.
- [x] Parte 22 — Testes da geometria do mapa (enquadramento de continente, limite de arraste, repetição do mundo, período); cálculo movido para src/components/mapaGeometria.ts.
- [x] Parte 23 — Domínio EUA: cinza sem progresso, amarelo parcial, verde completo. Aviso de lint no Estudo corrigido. Versão 0.2.1.
- [x] Parte 24 — Continentes: terra de fora do quiz em verde escuro, sem clique (0.3.0).
- [x] Parte 25 — Quizzes de mapa em tela cheia (sem caixa, sem botão de resetar, botão de voltar flutuante); continentes abrem com zoom 1,5 e arrasto livre dentro da área do quiz (0.4.0).
- [x] Parte 26 — Ferramentas temporárias de medição: contador de FPS (?fps) e benchmark de 10 quizzes (?bench). Versão mantida em 0.4.0 (não é release).
- [x] Parte 27 — Desempenho do mapa: cópias do mundo só quando aparecem na tela, uma aplicação de zoom por quadro, hover sem filtro. Medição antes em docs/medicoes/fps-antes.md (0.4.1).

As versões 0.5 a 0.14 não foram registradas aqui; o histórico delas está no Git (`git log`).

## 0.15.0 — Domínio América por país
- Mapa inicial só com países; lista com dois por linha; vizinhos em verde escuro em todos os mapas do modo.
- Corrigidos os mapas de estados e cidades (antes de cabeça para baixo na 0.14.0).
- Pendente: traduzir nomes dos estados.

## 0.15.1 — correções (Bloco 1 do docs/planos/PLANO_50.md)
- Revisão de cidades da América; cidades sem nome repetido por estado; fontes no cache offline; "sem pistas" sem destaque.
- Voltar do Android nos modos Domínio, perguntas e desafio; mapa não volta ao zoom inicial no fim da partida.
- Ponto só para acerto de primeira; desafio do dia pela metade é retomado; recorde por dificuldade e sem itens revelados.

## 0.16.0 — idiomas (Bloco 2 do docs/planos/PLANO_50.md)
- Estados da América, países do Domínio América, capitais-ponto e calendário no idioma escolhido.
- Apelidos em inglês e espanhol conferidos na Wikipédia; nomes nativos e moeda da Micronésia revistos.
- Pendente: capital da Guiné Equatorial (Malabo no projeto, Ciudad de la Paz na Wikidata).

## 0.17.0 — mapas e jogo (Bloco 3 do docs/planos/PLANO_50.md)
- EUA clicáveis no mapa das Américas; Canadá e México nos mapas dos EUA; botões de zoom; digitar no quiz dos estados.
- Pular, treinar erros, confirmar saída, vibração, dificuldade lembrada, contrarrelógio de 60 s.
- Capital da Guiné Equatorial: Ciudad de la Paz.

## 0.18.0 — telas e usabilidade (Bloco 4 do docs/planos/PLANO_50.md)
- Uma entrada só para Europa e Américas; Domínio EUA no mesmo visual; modos Domínio nas estatísticas; quizzes de país alimentam a revisão.
- Exportar e importar progresso, tela Sobre, aviso de nova versão, teclado no mapa, Esc nas janelas, cores de domínio no modo daltonismo, sequência de dias.

## 0.19.0 — estudo (Bloco 5) e mapas dos EUA
- Alasca na posição verdadeira e Havaí num quadro, na mesma escala.
- Ficha do país com população, área, idiomas e vizinhos; aba de pistas escondida quando vazia; curiosidade (ponto mais alto) na América do Sul.

## 0.20.0 — desempenho e manutenção (Bloco 6 do docs/planos/PLANO_50.md)
- Domínio América carrega um país por vez; publicação só depois de `npm run check`; ferramentas de medição fora do app publicado.
- `npm run versao`, `npm run apk`, testes das telas (jsdom), README atualizado, .exe gerado.
- Pendente de autorização: apagar arquivos antigos (item 49).

## 0.20.1 — cidades no celular e Havaí
- Bolinhas e nomes das cidades com tamanho em pixels da tela; nome não herda mais o estilo das estatísticas; hover só com mouse.
- Havaí: 50 cidades (GeoNames) e ilhas visíveis no quiz.
- Os 431 quizzes de cidades dos dois modos Domínio jogados até o fim em tela de celular.

## 0.20.2 — anel em volta da região tocada
- O contorno de foco do navegador (ampliado pelo zoom do SVG) saiu do mapa; ponto respondido mantém o tamanho.

## 0.21.0 — modo clicar
- Botão Pular removido.
- Com o alvo piscando, clique errado continua ficando vermelho por um instante (sem somar erro); o 3º erro também fica vermelho.

## 0.22.0 — tela de mapas
- Seletor Modo treino / Modo domínio no topo; quizzes na ordem Mundo, Américas, Europa, África, Ásia, Oceania, Estados dos EUA.
- docs/planos/PLANO_100.md com as próximas 100 coisas.

## 0.22.1 (PLANO_100, itens 1 a 4)
- Alvo que pisca fora da tela: o mapa vai até ele.
- Cidade coberta por outra bolinha: tocar em cima conta.
- Nomes de cidades não se sobrepõem nem saem da tela; sem espaço, o nome fica oculto até aproximar.

## 0.23.0 (ficha e PLANO_100, itens 5 a 9)
- Ficha do país: animal símbolo e prato típico (Wikipédia); para revisar.
- Falha de carregamento: botão de tentar de novo (mapa e Domínio América, que também ganhou voltar).
- Domínio EUA: lista ordenada no idioma; modo digitar aceita siglas; bandeira dos EUA em imagem.

## 0.23.1
- Animal símbolo e prato típico completados e revisados (de memória, autorizado; para revisão).

## 0.24.0
- Modo domínio: Europa (novo) e Caribe (dentro de América).

## 0.25.0
- Estados completados até 50 cidades com GeoNames completo; modo domínio da África, Ásia e Oceania.

## 0.25.1 (PLANO_200, lote 1)
- Nomes em português do Brasil (itens 251, 252), título e botões do mapa de domínio (139, 140, 201), animais em espanhol (182), aviso quando não salva (232).

## 0.26.0
- Domínio EUA começa pelo quiz dos 50 estados; as cidades abrem com 80%, como nos outros países.

## 0.26.1
- A bolinha não aparece mais em regiões pequenas (Rhode Island) depois de respondidas.

## 0.27.0
- Mais cidades: estados e províncias completados com lugares do OpenStreetMap.

## 0.28.0 (PLANO_200, itens 101-120)
- Feitos: 101, 102, 103, 104, 105, 107, 108, 113 (aviso), 114 (Mônaco, Kiribati, Saara Ocidental), 116, 117, 118, 119, 120.
- Não feitos: 106 (a fonte guardada não diz o tipo do lugar), 109 e 110 (sem fonte de tradução no projeto), 111, 112 e 115 (decisão do usuário).

## 0.28.1
- A porcentagem do modo domínio conta só os acertos de primeira; os feitos depois de errar aparecem à parte. Registro antigo é substituído na próxima partida.

## 0.28.2
- Acerto depois de errar vale metade na porcentagem (ex.: 99 de primeira e 1 de segunda em 100 = 99,5%).

## 0.29.0
- Tela "Pesquisar quiz": tipo (mapa, capitais, bandeiras, contorno), lugar (país, estado, cidade), clicar ou digitar e dificuldade.
- Modo novo: contorno do país.

## 0.30.0
- Aba Códigos nas configurações, com dois personagens desenhados.
- Cidades repostas nas vagas abertas pela limpeza de nomes repetidos (GeoNames e OpenStreetMap). Lista em docs/planos/ESTADOS_ABAIXO_DE_50.md.

## 0.31.0
- Cidades de outros alfabetos com nome em português, inglês ou espanhol, quando o GeoNames traz.

## 0.32.0
- "Mais quizzes" no modo treino: vizinhos, qual é maior, nomear no mapa e rota entre países.

## 0.33.0
- Mais quizzes: montanhas, desertos, oceanos e mares, moedas, idiomas, pontos turísticos e bandeiras de estados (Brasil e EUA, sem Mississippi).
- Falta o quiz de rios: a fonte baixada não traz os nomes em português.

## 0.34.0
- Quiz de rios (48 rios).
- Antártida no mapa-múndi e no fundo dos quizzes.

## 0.35.0
- Chave "Mapa realista" nas Configurações (desligada por padrão): relevo, vegetação, desertos e áreas urbanas.
- Chaves liga/desliga nas Configurações.
- Bandeira do Mississippi no quiz de bandeiras de estados.

## 0.36.0
- 1.034 cidades novas da Wikidata (abaixo de 50: de 505 para 478 unidades).
- Quiz "Regiões pequenas": unidades com menos de 10 cidades jogam juntas (25 países).

## 0.37.0
- Zoom máximo 5x maior.
- Lupa (ligada por padrão): países minúsculos aparecem aumentados, com a mesma forma.
- Seta no país minúsculo revelado; nome no meio da maior ilha.
- Nome do país clicado por engano aparece no mapa.

## 0.38.0
- Ilhas miúdas com traço fino, que engrossa com o zoom.

## 0.39.0
- O app procura atualização também ao voltar para ele.

## 0.40.0
- Corrigido: países pequenos aumentados pela lupa mantêm a forma (sem partes soltas, linhas cruzadas nem áreas vazias); traço igual para todos os países do mesmo tamanho.

## 0.41.0
- Pesquisa: lupa ao lado de Configurações, sem texto; saiu da lista da tela inicial.
- Configurações em grupos (Jogo, Aparência, Dados, Sobre), com linhas de mesma altura e valores alinhados à direita.

## 0.42.0
- Configurações: tamanho do texto (normal/grande), mapa com fundo escuro (opcional, desligado de padrão) e zerar progresso de um quiz com confirmação.

## 0.43.0
- Configurações: vibração ao errar (liga/desliga), reduzir animações, contraste alto, cor da terra no mapa (padrão, bege, cinza) e baixar só as estatísticas.

## 0.44.0
- Configurações: fonte para dislexia (OpenDyslexic, OFL).
- Mapa: ao revelar um país, mostra também o nome oficial no idioma dele (Wikidata, CC0).

## 0.44.1
- Mapa: reposicionar os nomes só quando o zoom ou arraste para, em vez de a cada quadro (menos travamento nos mapas com muitas cidades e fronteiras, como Canadá, Oceania e Europa).

## 0.44.2
- Mapa: removido o círculo vermelho que aparecia em volta do país errado ou revelado; o país continua piscando sozinho.

## 0.44.3
- Crimeia e Sevastopol saem da lista da Rússia e passam para a Ucrânia (decisão do usuário, seguindo a visão da maioria dos países).
- Povoados sem população: nenhuma tela mostra o número zero; conferido, nada a mudar (item 106).

## 0.44.4
- Nomes em português: Sichuan (era Sujuão) e Abu Dhabi (era Emirados Abu Dhabi).

## 0.45.0
- Toque em bolinhas sobrepostas: vale só a mais perto do dedo (item 128).
- Botão ◎ para centralizar o mapa no alvo do quiz, sem mostrar o nome (item 129).

## 0.45.1
- Nomes em português de estados da China, Rússia e países árabes: 61 trocados pelo consenso de GeoNames e Wikidata (item 110).

## 0.46.0
- Zoom máximo sobe para 1000 vezes, para tocar distritos pequenos (item 115).
- Segurar o dedo aproxima no ponto tocado; toque duplo aproxima, com dica na primeira vez (127, 130).
- Rios e lagos no mapa, opcional (134).
- Faixa de progresso não corta mais o norte do mapa (122).

## 0.46.1
- Quiz da Europa abre até o norte da Noruega (122).
- Ilhas pequenas da Oceania e de países espalhados ganham alvo de toque (123).

## 0.47.0
- Celular em pé: continente abre inteiro na largura; a Indonésia não é mais cortada (122).
- Canárias, Açores e Madeira em quadros próprios nos quizzes de regiões de Espanha e Portugal (125).
- Quiz de cidades muito juntas abre aproximado (126).
- Fiji, Rússia e Alasca conferidos: nada partido nas bordas (124).

## 0.48.0
- Quadros de Canárias, Açores e Madeira sobre o mar, na direção verdadeira (125).
- Nome escondido aparece ao tocar na bolinha respondida (131).
- Escala de distância no mapa (132).
- Mini-mapa nos quizzes de dentro de um país (133).

## 0.49.0
- Porcentagem de domínio no menu, selos por país, quantos acertos faltam, filtro "Só o que falta" e "Continuar" no último país (141-143, 146, 147).
- Medalhas por nível, "Todas as cidades" abaixo de 50, nomes dos estados sem cidades, reiniciar o progresso de um país (153-156).
- Estatísticas mostram o país junto do estado (151).

## 0.50.0
- Zoom com dois dedos amplia a imagem e redesenha ao soltar: 48–59 FPS em simulação (antes 9–35) (136).
- Celular só em pé.
- Tons alternados entre estados vizinhos (137), nome certo da divisão (150) e quiz das capitais de estado (149).

## 0.50.1
- Correções da lista de bugs do PLANO_500 (7, 8, 9, 14, 20, 22, 23, 38, 43, 50, 58).

## 0.51.0 (2026-12-14)
- Fontes dos dados em letra pequena no fim da tela; reiniciar país virou lixeira vermelha com aviso, e agora apaga também estatísticas e revisão do país.

## 0.52.0 (2026-12-14)
- Porcentagem do país no modo domínio é a média de todos os quizzes (estados e capitais em clicar e digitar, e cidades); clicar e digitar têm progresso separado; sem selos. Lixeira também nos EUA. Voltar do Android sobe um nível.

## 0.53.0 (2026-12-14)
- Estados Unidos dentro do Domínio América, com as mesmas telas dos outros países e quiz das capitais; a tela separada dos EUA saiu. Progresso antigo mantido.

## 0.54.0 (2026-12-14)
- Itens 144 e 145: países com 20 estados ou mais têm grupos de 10 a 15, com quizzes próprios; 80% no quiz dos estados de um grupo libera as cidades dele. 6 capitais que faltavam, com Juneau.

## 0.54.1 (2026-12-14)
- Grupos mostram o que já foi feito no quiz do país inteiro; países dos quizzes em português do Brasil (Polônia, Romênia, Vietnã...).

## 0.55.0 (2026-12-14)
- Itens 61 a 68: mapas dos estados em TopoJSON no app (36 MB para 25 MB), contornos leves com o mapa afastado.

## 0.56.0 (2026-12-14)
- Itens 69 a 80 (78 não): relevo em pedaços, will-change só no gesto, pré-carregamento com o app parado, vizinhos num desenho só.

## 0.56.1 (2026-12-14)
- Itens 81 a 100: telas pouco usadas carregam sob demanda, bandeiras da lista sob demanda, áudio para em segundo plano.

## 0.57.0 (2026-12-14)
- Itens 101 a 120 (103 pendente): marcador só em país minúsculo, vizinhos escuros nos extras, bússola, coordenadas e ilhas no estudo, legenda recolhida, tamanho do marcador.

## 0.58.0 (2026-12-14)
- Item 103: Saara Ocidental inteiro e Crimeia na Ucrânia por padrão; opção Ponto de vista do mapa (ONU, quem controla, país do idioma).

## 0.59.0 (2026-12-14)
- Usuários: primeiro nome ao abrir, até 5 pessoas (Configurações > Usuários), troca na tela do quiz e os 10 últimos resultados de cada quiz com o nome de quem jogou.

## 0.60.0 (2026-12-14)
- Mapa e visual, itens 121 a 150 (parcial): cor de erro mais suave, relevo apagado no escuro, moldura, traço mais forte no claro, setas do teclado, toque duplo volta ao início.

## 0.61.0 (2026-12-14)
- Mapa e visual, itens 121 a 150: mapa limpo (sem nomes) nas Configurações e posição do usuário no modo estudo (com permissão).

## 0.62.0 (2026-12-14)
- Mapa e visual: mapas polares do Ártico e da Antártida (com aviso de escala), margem maior nos continentes (Amapá sem encostar na borda).

## 0.62.1 (2026-12-14)
- Correção: ao afastar o zoom, o mapa não encolhe mais por CSS (sumia para fora do quadro). Contorno de grupo mais fino (1 px).

## 0.62.2 (2026-12-14)
- Correção: o mapa-múndi não mostra mais mar acima e abaixo do desenho; o zoom mínimo é a faixa do mapa.

## 0.63.0 (2026-12-14)
- Mapa ocupa a tela inteira no quiz de clicar; barra e resposta ficam por cima. O mar aparece só dentro da área do desenho.

## 0.64.0 (2026-12-14)
- Mesmo layout de tela cheia no quiz de digitar e no modo estudo (mapa com a altura da tela).

## 0.64.1 (2026-12-14)
- Correção: o mar é o fundo da tela inteira no quiz (sem faixa), e o zoom mínimo do mundo é a tela de início.

## 0.64.2 (2026-12-14)
- Correção: o arrasto do mapa-múndi para nas cópias desenhadas, sem borda lateral.

## 0.65.0 (2026-12-14)
- Tuvalu, Gibraltar e Ilhas Menores Distantes dos EUA com o contorno real (Natural Earth 10m). Linhas de grupo com a mesma espessura das fronteiras.

## 0.65.1 (2026-12-14)
- Correção: fenda de água entre Índia e Bangladesh no mapa afastado (versão de 110 mil). Índia e Bangladesh usam o desenho detalhado.

## 0.66.0 (2026-12-14)
- Novo quiz "Ordem por população" em Mais quizzes: tocar do país mais populoso ao menos populoso (183).
- Jogar só com teclado no mapa: setas vão para o país seguinte ou anterior; Enter ou espaço escolhe (178).
- Moedas (185) já existia nas listas; nada novo.

## 0.67.0 (2026-12-14)
- Contagem regressiva (152): liberada depois de um quiz completo; o limite é o recorde de tempo do modo clicar.
- Pontuação por recursos usados: 10 pontos por acerto, com fator de fronteiras e dica (exemplo aprovado).
- Ilhas pequenas de 52 países pequenos, do Natural Earth 10m (Tuvalu, Maldivas e outros).
- Modo de estudo: mapa quadrado, para a página rolar; mar cresce com o zoom em tela cheia.

## 0.68.0 (2026-12-14)
- Dica da primeira letra no digitar (155). Dica de região no clicar, 2 por partida (156). Dica usada tira o fator de pontos.

## 0.68.1 (2026-12-14)
- Correção: o botão de dica de região ficava por cima do nome do país no quiz de clicar. Agora fica embaixo.

## 0.68.2 (2026-12-14)
- Mapa em gesto: o desenho não é mais cortado na caixa do svg durante a ampliação. A moldura fina sai da tela cheia.

## 0.69.0 (2026-12-14)
- Quizzes novos de mapa: lagos, cordilheiras, penínsulas, golfos e baías, ilhas do Caribe, do Pacífico e da Indonésia (itens 211, 212, 214, 215, 216, 217 e 219 do plano).

## 0.70.0 (2026-12-14)
- Quizzes novos: capitais de estados brasileiros, províncias do Canadá, estados australianos, regiões russas e províncias argentinas (itens 206 a 210); bandeiras de províncias do Canadá (202) e de regiões da Itália (204); ilhas gregas (218, 14 itens).
- Não feitos: 205 bandeiras da China (sem dados), 213 vulcões, 221 florestas tropicais (fonte com licença pendente).

## 0.71.0 (2026-12-14)
- Quizzes de vulcões: todos (471) e ativos (63, última erupção em 2025 ou depois).

## 0.72.0 (2026-12-14)
- Aba de ajuda: botão "?" ao lado da lupa no menu inicial, com a explicação de cada parte do jogo.

## 0.73.0 (2026-12-14)
- Quizzes de países: forma de governo (225), ano de criação (226), organizações (227), membros da UE, Mercosul e OPEP (228 a 230, em sim/não, sem mapa), sem saída para o mar (231), religião majoritária (224).
- 222 (idioma oficial) já existia como quiz de idiomas.
- 223 não feito: sem fonte.

## 0.74.0 (2026-12-14)
- Quizzes de países: país com mais vizinhos (232), idiomas oficiais português, francês, árabe e espanhol (234 a 237), dois idiomas oficiais (238) e mais de três (239).

## 0.75.0 (2026-12-14)
- Quiz no mapa: clique em um país membro da UE (228), do Mercosul (229) e da OPEP (230). Substitui a versão sim/não.
- Países com mais fusos horários (233), pela tz database da IANA.

## 0.76.0 (2026-12-14)
- Quiz no mapa: toque em um país que faz fronteira com Brasil, China, Rússia, Índia ou Alemanha (266 a 270). Dados de `countries.json` (ODbL).
- Lote 3 (246 a 280): só 266 a 270 feitos. Os outros precisam de fonte que ainda não está no projeto ou de decisão sua (ver docs/planos/PLANO_PENDENTE.md).

## 0.77.0 (2026-12-14)
- Quizzes: montanha mais alta por país (247), ponto mais alto de cada continente (248, sem Oceania), canais artificiais (277), prato típico (251) e animal símbolo (252).
- Lote 3 ainda incompleto: 249, 250, 253 a 276, 278 a 280 pendentes (ver docs/planos/PLANO_PENDENTE.md).

## 0.78.0 (2026-12-14)
- Quizzes: ferrovias famosas (280, 40 linhas, filtradas), estreitos (276, só 3 com um país só), esportes nacionais (253), instrumentos típicos (254), danças típicas (255), moedas antigas (256), nomes antigos (257), países que mudaram de nome (258), países que surgiram após 1990 (259) e países extintos (260). Os itens de 253 a 260 são de memória, para revisão.

## 0.79.0 (2026-12-14)
- Quizzes: pontos turísticos famosos (249) e sítios do Patrimônio Mundial (250), de memória, conferidos em artigos da Wikipedia (40 de 40 com país no texto, exceto Cristo Redentor e Kremlin, para revisão).
- Removida Hula dos EUA dos dados de dança (fonte diz que os EUA não têm dança nacional).

## 0.80.0 (2026-12-14)
- Design, bloco 1 de docs/planos/PLANO_DESIGN.md: botão "Começar" na tela inicial, descrição curta nos modos, rótulos de texto nos ícones do topo.

## 0.81.0 (2026-12-14)
- Design, bloco 2: "Mais quizzes" agrupado em 6 assuntos, com teste de cobertura.

## 0.82.0 (2026-12-14)
- Design, bloco 3: ícones SVG no lugar dos emojis da tela inicial, Treino e quizzes; descrições em 16 px; rótulos do topo em branco.

## 0.82.1 (2026-12-14)
- Correção na tela de mapa: a seta de voltar fica visível, a bússola saiu, a escala e a dica foram para o topo, e o mini-mapa perdeu o anel em volta do país.

## 0.83.0 (2026-12-14)
- Mapas: tiradas as dicas (região no clicar, primeira letra no digitar, dica de zoom) e o botão de centralizar no alvo; a pontuação não depende mais de dica.
- Mapas: o zoom inicial de continente mostra o continente inteiro, com o polo sul reto embaixo e pouco acima do ponto mais alto no topo; sem oceano grande em cima e embaixo.
- Mapas: o anel laranja do mini-mapa e a bússola saíram; a seta de voltar fica visível e a escala fica no topo.

## 0.83.1 (2026-12-15)
- Mapas de continente: o zoom mínimo é o enquadramento inicial (não afasta mais). A altura de polo a polo cabe na tela, a largura pode passar e o jogador arrasta na horizontal. O centro fica no meio dos países do quiz.

## Sem versão ainda (2026-12-17 a 2026-12-19), branch melhorias-noite

- Interface em 16 idiomas novos: fr, de, it, nl, pl, ro, cs, sv, hu, id, sw, ha, yo, az, uz e fil (textos escritos pelo modelo; precisam de revisão de falantes nativos, sobretudo yo, ha, uz, az, sw e fil).
- Capitais dos países, capitais e nomes de estados e notas de disputa traduzidos para esses idiomas (Wikidata CC0 e Natural Earth). Quando falta o nome, o app usa o inglês. Fonte e data em DATA_SOURCES.md.
- Fontes Noto Sans para árabe, hebraico, indianas, tailandesa, etíope, birmanesa e chinesa, japonesa e coreana. Ainda não há dicionário de interface para esses idiomas.
- Repositório reorganizado: dados brutos em `data/fontes/`, insumos do Wikidata em `data/fontes/wikidata-consultas/`, scripts em `scripts/dados`, `scripts/validacao` e `scripts/release`, planos em `docs/planos/`.
- Pendente: dicionários dos idiomas restantes, direção da direita para a esquerda, revisão de nativos, conferência visual das fontes.
- Novo quiz "Ano de independência do país" (Mais quizzes > Países e governo), com 156 países que têm data e nenhuma observação; textos nos 19 idiomas e testes dos dados.
- Correções do loop da noite: seletor de idioma legível no tema claro; ícones de globo na lista de Mapas; anos em ordem nos quizzes de ano; seis nomes de quiz que estavam no idioma errado (pt/en/es) e dois textos em português no inglês e no espanhol.
- Testes novos: rodadas dos quizzes extras (resposta certa, opções únicas, sem texto quebrado), perguntas traduzidas citam o país, nomes de quiz únicos, frases longas não ficam em português em outros idiomas.
- Tudo o que o loop da noite faz está em `docs/DIARIO_DE_MUDANCAS.md`.

## 0.92.0 (2026-12-17) — cidades só com 80% no quiz de todos os estados

- Cidades e país só liberam com 80% no quiz de todos os estados; quiz de grupo é só treino (legenda na tela).
- Aviso de bloqueio ganha o botão "Ir para o quiz de estados" do país.
- Lista de estados das cidades em 2 colunas.
- Notas de disputa depois das perguntas e tradução de disputas, capital da Guiné Equatorial (Cidade da Paz, conhecimento do modelo, para revisão).

## 0.91.2 (2026-12-16) — botões de modo sem recorde
- Os botões de modo mostram só o nome, lado a lado: Clicar, Digitar e Contra o tempo.
- Contra o tempo só aparece depois da primeira conclusão do quiz.

## 0.91.1 (2026-12-16) — lupa só em ilhas isoladas e microestados
- A lupa (aumento de países pequenos) só age em ilha que não encosta em outra terra, e em Vaticano e San Marino (encravados na Itália).
- Países pequenos encostados em vizinhos (Mônaco, Andorra, Liechtenstein) deixam de ser aumentados e voltam ao tamanho real.

## 0.91.0 (2026-12-16) — tela de modos
- Dificuldade sai da tela de modos (continua nas configurações).
- Clicar, Digitar e Contagem regressiva são selecionáveis; o recorde mostrado é o do modo marcado. Jogar começa com o modo marcado (padrão: Clicar).
- Histórico segue o modo marcado, sem seletor próprio.
- Contagem regressiva continua bloqueada até completar o quiz uma vez.

## 0.90.0 (2026-12-16) — ícone novo e disputas
- Ícone de traço do quebra-cabeça no lugar do emoji em Mais quizzes.
- Territórios disputados (29, para revisão): nota na ficha de estudo de cada país envolvido, com o território dividido ou reivindicado.
- Sebastopol incluída nas regiões russas (nota de disputa).
- Dados de disputas são conhecimento do modelo, sem arquivo de fonte.

## 0.89.2 (2026-12-16) — dados pendentes
- Data de independência de 198 países (item 226, conhecimento do modelo, para revisão).
- Licença das bandeiras de Hong Kong e Macau conferida no Commons (domínio público).
- Regiões russas: retirada a república soviética extinta (Gorno-Altaisk). Crimeia, Donetsk, Lugansk, Zaporíjia e Quérson para decisão.
- Item 205 (bandeiras de províncias chinesas) segue bloqueado: sem fonte de imagem confirmada.
- Aviso de escape no script de cidades corrigido.

## 0.89.1 (2026-12-15) — mapas: corte, arraste e margem nos continentes
- Mapas de continente: só o que passa da moldura é cortado (sem Antártida invadindo o quadro); arraste limitado à área do desenho.
- Margem vertical dos mapas de continente subiu para 40 (Canadá não encosta mais no topo).
- Revisados: Domínio América, quiz de países da Ásia e da Europa, estados do Brasil e da França, estudo por subregião.

## 0.89.0 (2026-12-16)
- Domínio, botões de país no modo cidades: antes de liberar, "Libera com 80% dos estados · faltam N" e barra com a marca em 80%; depois, "Cidades — X%" com a barra do próprio quiz de cidades. Dados em partesPaises.json ganham o total de estados (gerado pelo teste).

## 0.88.1 (2026-12-15)
- Mapas: o botão Estados dos EUA saiu da aba Estados, porque o quiz de Domínio América tem o mesmo mapa com capitais, grupos e cidades. Botões bloqueados piscam ao toque e um aviso curto explica o motivo (país, continente ou cidade).

## 0.88.0 (2026-12-15)
- Domínio, modo cidades: país sem nenhuma cidade liberada fica com cadeado e não abre; o continente sem país liberado também fica bloqueado no menu. Países e cidades desbloqueadas aparecem primeiro, cada grupo em ordem alfabética.

## 0.87.0 (2026-12-15)
- Aba de Bandeiras ganha o seletor Países | Estados. Em Estados, o quiz junta bandeiras de estados, províncias e regiões (Canadá e Itália); a opção errada é sempre do mesmo país.

## 0.86.0 (2026-12-15)
- Mapas: o modo treino virou Países. Os quizzes ficam com o nome do grupo + países (Mundo, Europa, África, Ásia, Oceania). As Américas viraram dois quizzes: América do Norte e Central, e América do Sul e Caribe.
- Novo modo Estados (entre Países e Domínio): quizzes de estados, territórios e províncias de cada país. Inclui Estados dos EUA.
- Domínio agora é só cidades. Cada estado tem cadeado até o país passar de 80% nos quizzes de estados.
- Mais quizzes: só curiosidades. Saíram os quizzes de capitais e bandeiras de estados e regiões, que já estão no modo Estados ou ficaram sem lugar.

## 0.85.0 (2026-12-15)
- Treino de bandeiras e capitais: antes de cada quiz, escolha um dos 7 grupos: América do Norte e Central, América do Sul, Caribe, Europa, Ásia, Oceania e África. Grupos gerados por scripts/dados/build-grupos-regiao.mjs (world.json e UN M49).

## 0.84.1 (2026-12-15)
- Mapas de treino: saíram os botões Ártico e Antártida. Eram só imagens estáticas, sem nada para clicar.

## 0.84.0 (2026-12-15)
- Configurações: novo interruptor "Modo complexo" (desligado por padrão). Desligado, o treino mostra só países, continentes e bandeiras; sem estados EUA, domínio e extras. Ligado, mostra tudo.

## 0.83.5 (2026-12-15)
- Mapas: tirado o gelo do Polo Norte da 0.83.4. O Ártico é mar, não terra, então não há forma para pôr em verde como a Antártida; a versão mantém o enquadramento que inclui o polo.

## 0.83.4 (2026-12-15)
- Mapas: o Polo Norte ganha gelo, como a Antártida embaixo. A forma vem do oceano Ártico (Natural Earth, domínio público, em `data/fontes/ne_10m_oceano_artico.json`) e fica branca. O rótulo de texto da 0.83.3 saiu.
- Mapas: o enquadramento do mundo e dos continentes inclui o polo; faixas de latitude vão até 90° N.

## 0.83.3 (2026-12-15)
- Mapas: o Polo Norte entra no enquadramento do mundo e dos continentes. Faixas de latitude dos continentes e sub-regiões vão até 90° N.

## 0.83.2 (2026-12-15)
- Mapas de continente no zoom mínimo: só arrasta na horizontal. Ao aproximar, a vertical volta.
- Mais correções do loop da noite (rodadas 26 a 37): listas de nomes antigos (13) e mudanças de nome (14) ampliadas; opções erradas de estreitos e vulcões só de países com costa/vulcão; pergunta de ferrovias sem a palavra repetida; pergunta "sem saída para o mar" direta em 15 idiomas (faltam sw, ha, yo). Tudo registrado em `docs/DIARIO_DE_MUDANCAS.md`.
- Novo quiz "Domínio de internet" (Mais quizzes > Países e governo): "Qual é o domínio de internet de X?", dados do campo `tld` de `countries.json`; textos nos 19 idiomas.
- Novo quiz "Código telefônico" (Mais quizzes > Países e governo): "Qual é o código telefônico de X?", dados do campo `idd` de `countries.json`; textos nos 19 idiomas.
- Novo quiz "Qual tem maior área" (Mais quizzes > Países e governo): compara dois países do mesmo continente, com a área em km² de `countries.json` mostrada na resposta; textos nos 19 idiomas.
- Novo quiz "Qual fica mais ao norte" (Mais quizzes > Países e governo): compara a latitude de dois países do mesmo continente (`latlng` de `countries.json`), mostrada na resposta; textos nos 19 idiomas.
- Novo quiz "Continente do país" (Mais quizzes > Países e governo): "Em que continente fica X?" com os cinco continentes como opções; textos nos 19 idiomas.
- Novo quiz "Código ISO do país" (Mais quizzes > Países e governo): "Qual é o código ISO de duas letras de X?"; textos nos 19 idiomas.
- Novo quiz "Quantos vizinhos" (Mais quizzes > Países e governo): "Com quantos países X faz fronteira?", opções numéricas em ordem; dados `borders` de `countries.json`; textos nos 19 idiomas.
- "Pesquisar quiz" acha o quiz também pelos países dentro dele ("brasil" → Mundo inteiro, Américas, América do Sul...); antes dava 0 com "País" escolhido.
- Quizzes de Sim ou Não (sem saída para o mar, idiomas oficiais, dois idiomas, mais de três) agora têm de 4 a 6 "Sim" por rodada; antes responder sempre "Não" acertava de 75% a 97%.
- Quizzes de ferrovias, canais, estreitos, pontos famosos e patrimônio: opções erradas do mesmo continente, sem outro país por onde o lugar também passa (campo `tambem` em `lote3.json`).
- Montanha mais alta: um pico por país e opções do mesmo continente. Vulcões de mesmo nome e lugares de Israel/Palestina sem segunda resposta discutível.
- Quiz "Forma de governo" refeito: cinco respostas que se excluem, traduzidas nos 19 idiomas, 92 países. Antes havia várias respostas certas e valores como "apartheid" e "império".
- Quiz de religião: respostas traduzidas nos 19 idiomas e rodada equilibrada (4 de maioria cristã, 3 muçulmana, 3 de outras).
- Quizzes "Montanha mais alta" e "Pico do continente": nomes dos picos no idioma do app (Wikidata, CC0) e continente traduzido na pergunta.
- Lagos, golfos, cordilheiras, penínsulas e ilhas com nome em 11 idiomas (Natural Earth); quiz de lagos só com os 147 mais conhecidos.
- Montanhas, desertos e mares com nome em 11 idiomas; quiz de mares só com mares e oceanos. Corrigido o indonésio, que mostrava códigos ("Q200952") em 12 quizzes.
- Nomes de países traduzidos em todos os 19 idiomas (CLDR). Antes, 16 idiomas mostravam os países em inglês no app inteiro.
- Modo digitar: aceita outros nomes de países nos 16 idiomas novos e a letra simples no lugar da especial ("Bialorus" para "Białoruś").
- Rios e pontos turísticos com nome no idioma do app (Wikidata, CC0). Pontos que traziam o nome do país na pergunta saíram do quiz.
- Perguntas que entregavam a resposta no nome ("Chile: qual é a moeda?" → "Peso chileno") saíram de moedas, idiomas, montanhas, canais, ferrovias, vulcões, pontos, sítios, pratos e animais.
- Canais, ferrovias e estreitos com nome no idioma do app (Wikidata, CC0), usando a pergunta "Em que país fica: …?".
- Pontos famosos e Patrimônio Mundial com nome no idioma do app (Wikidata, CC0).
- Perguntas em português, francês e italiano no formato "Sudão: qual é o prato típico?", que não precisa de artigo antes do país.
- Quizzes extras mostram o nome do quiz no cabeçalho durante a partida.
- Membros da União Europeia, do Mercosul e da OPEP corrigidos (só membros atuais), e o quiz de organizações passou a dizer o país.
- Quizzes de tocar no mapa (membros e fronteiras) com o mapa com zoom do app, aberto no continente certo, e cada país valendo uma vez só.
- Mapas de continente abrem onde os países do quiz se concentram (a Europa abria na Rússia, e a América do Norte e Central, na costa oeste).
- No quiz de clicar, o mapa se ajusta ao espaço acima do cartão com o nome; no de digitar, os botões de zoom saíram de cima do "Enviar".
- Mapas de estados e de cidades abrem ajustados ao próprio país ou estado (antes, de polo a polo: a Áustria abria na África).
- No mapa do quiz, nome comprido, botões de zoom, mini-mapa e barra do topo não se cobrem mais.
- Tela de escolher quantas cidades: saíram duas frases que confundiam; os botões já dizem quantas cidades cada quiz usa.
- Notas de território disputado também em "Mais quizzes" (perguntas de escolha, ordem de população, membros e vizinhos no mapa). Faltam os quizzes principais de clicar e digitar no mapa.
- Resumo do fim do quiz de mapa voltou a aparecer (estava atrás do mapa desde a 0.63.0); no Digitar, campo, avisos, faltantes e botões ficam num painel na frente do mapa.
- Notas de território disputado também nos quizzes principais de clicar e digitar no mapa.
- Regiões da Espanha, França, Itália, Reino Unido (parte), Uganda e Filipinas com nome no idioma do app (Wikidata); o Digitar aceita também o nome local.
- Corrigido: em 22 países, o quiz de digitar os estados travava em alguns idiomas, porque dois estados ficavam com o mesmo nome.
- Corrigidas as capitais trocadas em 34 estados (27 no Irã) e acrescentadas 29, por conferência com a Wikidata. Madagascar ficou sem quiz de capitais.
- Vietnã: três províncias tinham nome de região e seis tinham a capital de depois da fusão de 2025; corrigido. Capitais sem complementos como "(cidade)" em todos os idiomas.
- Corrigidos os nomes trocados entre estados no Equador (2), na Eritreia (4) e na Guiana (8). Cidades com nível de província (Pequim, Seul, Taipé...) saíram do quiz de capitais.
- Forma brasileira em 24 capitais de estados e 7 estados ("Teerã", "Helsinque", "Stuttgart", "Saxônia").
- Digitar estados e capitais aceita também o nome em inglês ("Kharkiv", "Bavaria", "New York"), em qualquer idioma do app.
- Digitar países e a pergunta "país → capital" aceitam também o nome em inglês, nos 19 idiomas.
- Capitais dos países na forma brasileira ("Moscou", "Copenhague", "Madri"), Taiwan no lugar de "Ilha Formosa", e Botsuana, Malaui, Zimbábue e Djibuti; as formas antigas continuam aceitas no Digitar. `build-world.mjs` voltou a rodar.
- Capitais de estados sem palavra sobrando ("Limassol", não "Limassol Municipality"): 181 nomes limpos nos 19 idiomas.
- Nomes de estados padronizados em 12 países ou mais, e o Digitar aceita o estado sem o tipo no começo ("Astracã" para "Oblast de Astracã").
- Telas de menu revisadas no celular: ícone e nome na mesma linha em "Mapas", cabeçalho sem encostar na lista, e Bandeiras e Capitais na largura da tela.
- Perguntas de bandeiras, capitais e do desafio diário com seta de voltar; a letra do app e a letra para dislexia valem também dentro dos quizzes.
- Quizzes de mapa no celular: escala, mini-mapa, zoom e nota de disputa ficam abaixo da barra mesmo quando ela ocupa duas linhas; dica curta no campo de digitar nos 19 idiomas.
- Rota entre países: ao chegar, aparecem as notas de território em disputa dos países do caminho.
- Fim de jogo dos quizzes de mapa: porcentagem em destaque e pontos com o nome da dificuldade, no lugar de "Fator de recursos".
- Digitar no celular: o mapa usa todo o espaço acima do campo (antes, 42% da altura); ao desistir, encolhe para caber acima da lista de faltantes.
- Digitar capitais de estados: o campo diz "Capitais dos estados"; Compartilhar dos quizzes de estados, capitais e cidades leva o título.
- Ajuda em inglês e espanhol sem as dicas que saíram do jogo; textos sem uso removidos dos 19 idiomas, com teste que liga cada nome de quiz a um quiz.
- Cores do mapa explicadas: item "Legenda de cores" na Ajuda (19 idiomas) e bolinha com a cor do mapa em cada item com erro no fim do jogo.
- Tema escuro: resposta certa e errada dos quizzes de pergunta com letra escura sobre o fundo claro (antes, quase ilegível).
- "Contraste alto" passa a valer também no tema automático com o sistema no escuro.
- Quizzes de pergunta jogáveis só com o teclado: depois de responder, Enter vai para a próxima, e o foco volta ao enunciado novo.
- "Rota entre países" jogável pelo teclado, e notas de disputa da "Ordem por população" depois do botão "Próxima".
- "Ordem por população": o placar conta rodadas certas sem erro (de 10), e não cada país tocado.
- População dos países atualizada: Banco Mundial, 2025, o mesmo ano para todos (Vaticano, Taiwan e Saara Ocidental seguem com a Wikidata).
- "Ordem por população" só sorteia países com pelo menos 10% de diferença entre si, como "Qual tem mais habitantes".
- Quiz de maior área sem respostas discutíveis: diferença mínima de 15%, e sem Saara Ocidental, Marrocos e Chipre.
- Fronteiras conferidas com o mapa: Sri Lanka deixou de ser vizinho da Índia em todos os quizzes; "quantos vizinhos" sem os países cuja conta depende de territórios.
- Quiz de moedas só com países de moeda única; moedas conferidas com a Wikidata. Países sem saída para o mar conferidos com o mapa, sem erros.
- Idiomas oficiais cruzados com a Wikidata: nos quizzes de idioma, só conta o que as duas fontes confirmam.
- Alemão da Áustria e da Suíça corrigido na ficha de estudo e nos quizzes de idioma; Áustria e Grécia voltam a ter idioma confirmado.
- Idiomas da ficha de estudo com nome traduzido em arquivo (CLDR e Wikidata), sem depender do navegador.
- Quizzes de moedas e idiomas com nomes em arquivo: voltaram a funcionar em azerbaijano e uzbeque, e não saem mais em português em hauçá e iorubá.
- Quiz de ilhas gregas consertado (só mostrava a resposta certa) e lugares minúsculos com círculo vermelho no mapa.
- Quizzes de membros (UE, Mercosul) e de vizinhos no mapa com mapa mais alto: no celular, os países abrem com mais que o dobro do tamanho.
- Notas de disputa depois do botão "Próxima" em todos os quizzes de pergunta: o botão não é mais empurrado para baixo.
- Posição das capitais comparada com a Wikidata; a de Niamei (Níger) estava errada e foi corrigida.
- Quiz "País → bandeira": depois da resposta, cada bandeira mostra o nome do país. Bandeiras com borda visível e ícone de prédio no treino de capitais.
- Digitar os estados dos EUA aceita o nome em inglês e formas como "Nova York". O quiz de bandeiras de estados não usa mais territórios e mostra o país depois da resposta.
- Fim de rodada dos quizzes de pergunta mostra o que a pessoa errou, com a resposta certa.
- Desafio diário mostra os erros logo depois de jogar. Revisão de cidades com seta de voltar, voltar do Android e nomes em inglês aceitos.
- Pesquisa acha quizzes por apelidos e pelo nome do país em inglês ("EUA", "Germany").
- Pesquisa acha o país pelo nome de um estado ("Califórnia", "Baviera"). Países de uma região só saíram dos quizzes de estados da Pesquisa.
- Conquistas "Explorador" e "Colecionador" contam cada quiz de país como um quiz diferente. Singular e plural de "partida" corrigidos nas Estatísticas.
- Singular e plural certos nos textos com números, e tela inicial e abas ajustadas para celulares muito estreitos (320 px).
- Quiz "Ilhas da Indonésia" sem as 9 ilhas das Filipinas. Nomes de vulcões sem "Mount" e "Volcano".
- Quizzes de vulcões: Rússia e França voltaram a aparecer, saíram os vulcões de fronteira e os de nome técnico, e cada rodada tem no máximo dois por país.
- Quiz de religião majoritária com 15 países que faltavam (França, Reino Unido, Rússia, Turquia...) e sem os 9 em que nenhuma religião passa de 50%.
- "Montanhas" e "Cordilheiras" viraram "Principais cordilheiras" e "Cordilheiras (todas)", lado a lado no menu, nos 19 idiomas.
- Quizzes de lugares (rios, desertos, cordilheiras, mares...): opções erradas próximas do lugar perguntado, sem nenhum que contenha o certo, e contorno corrigido de Montes Chugach e Grande Deserto de Vitória.
- Quizzes de código ISO, domínio de internet e código telefônico com opções que começam igual à certa; Vaticano e Saara Ocidental fora do código telefônico (a fonte não dava um código válido).
- Quizzes "Países com mais fusos horários" e "Países com mais vizinhos" sem contas discutíveis (China, França e outros), sem resposta repetida na rodada e com opções de valor mais próximo.
- Quiz de ano de criação só com os 140 países em que as duas listas do projeto concordam; nos dois quizzes de ano, opções próximas e sem a outra data do mesmo país.
- Quiz "Organização de cada país" com 8 organizações em vez de 3: entraram OTAN, ASEAN, Liga Árabe, União Africana e Commonwealth, nos 19 idiomas.
- Quizzes de prato típico e animal símbolo sem opção errada equivalente à certa (Plov e Pilaf, Águia e Águia-real), e sem pratos de países da mesma região.
- Kilimanjaro no lugar de "Kibo"; Austrália fora do quiz de montanha mais alta; no máximo dois canais e duas ferrovias por país em cada rodada; 14 ferrovias com nome brasileiro.
- Quiz de ponto turístico famoso de 20 para 59 lugares e de Patrimônio Mundial de 20 para 80, com país conferido na Wikidata.
- Quizzes de esporte nacional (12 → 24), instrumento típico (12 → 35) e dança típica (7 → 35), agora com nomes no idioma do app e sem opção errada que também combina com o país.
- Quizzes históricos ampliados e traduzidos: nomes antigos (24), país que surgiu de outro (23, até três por origem em cada rodada) e países extintos (13); títulos sem datas erradas.
- Quiz de moedas antigas refeito: 25 países (eram 4), pergunta "qual era a moeda antes da atual?" e nomes traduzidos.
- Pratos típicos e animais símbolo traduzidos nos quizzes e na ficha do país (nomes da Wikidata; em inglês onde ela não traz o nome).
- Pratos típicos e animais símbolo corrigidos em 24 países (a revisar).
- Nomes dos vulcões no idioma do app (Wikidata, pelo número do Smithsonian).
- Mares, montanhas, desertos, lagos, penínsulas, golfos e ilhas com nomes em mais 8 idiomas (Wikidata, pelo código da Natural Earth).
- Quizzes de idiomas oficiais: contagem da Noruega corrigida, e países de contagem discutível fora da pergunta (a revisar).
- Religião majoritária só com vantagem de 10 pontos ou mais; pergunta "sem saída para o mar" sem dupla negação em suaíli, hauçá e iorubá.
- Quiz de moedas: nome da moeda sem o gentílico em 15 idiomas, e 181 países em português.
- Quiz de idiomas: idioma com o nome do próprio país não vira pergunta, em nenhum dos 19 idiomas.
- Mares, montanhas, desertos, penínsulas e lagos com nomes do português do Brasil (rótulos pt-br da Wikidata), e todo lago com a palavra "Lago".
- Mapas de lagos, rios, montanhas e outros lugares desenham os 147 lagos conhecidos como água.
- Rios com "Rio"/"Río" e lagos com "Lago" em português e espanhol; nomes brasileiros nos rios e pontos turísticos.
- Quiz de lagos com 89 lagos conhecidos (artigo em 30 ou mais Wikipédias); os outros só aparecem como água no mapa.
- Quizzes de lagos, ilhas do Pacífico e da Indonésia usam os vizinhos mais próximos como opções erradas.
- Quiz de ilhas do Pacífico com mapa aberto, que sempre mostra um continente ou terra grande como referência.
- Quizzes de cordilheiras (115), penínsulas (35) e ilhas do Pacífico (28) só com lugares conhecidos; nomes dos Apeninos e de outras quatro cadeias corrigidos.
- Quizzes de desertos (24) e principais cordilheiras (55) só com lugares conhecidos. Versão 0.93.0 (2026-12-22), só no branch `melhorias-noite`: ainda não publicada.
- Quizzes de vulcões só com os conhecidos (211, sendo 44 ativos).
- Quiz de ilhas gregas refeito: 35 ilhas conhecidas, com nomes traduzidos e mapa mais perto.
- Quiz de canais refeito: 44 canais conhecidos, e canais do Canadá voltaram a ser perguntados.
- Inglês e espanhol usam o nome comum dos países ("Syria", "Corea del Sur"); o oficial ainda vale no modo digitar.
- Tela inicial: Ajuda, Buscar e Ajustes dentro do cabeçalho, legíveis no computador e sem corte no celular.
- Continentes e sub-regiões do modo estudo e dos mapas das Américas traduzidos nos 18 idiomas além do português.
- Desafio diário: seta de voltar dentro do cabeçalho também no computador, e título longo sem ficar por baixo dela.
- "Mais quizzes" em duas ou três colunas em tela larga; botão Jogar na largura dos modos.
- Mapas de continente abrem centrados no desenho: o sul da Europa não fica mais embaixo da barra da pergunta.
- Versão 0.94.0: rodadas 161 a 170. Nos quizzes de tocar no mapa, o mapa usa a largura do app em tela larga.
- Modo estudo: o mapa da região cabe na tela do computador, com espaço até os botões.
- Quizzes de lagos, ilhas, penínsulas, golfos e cordilheiras: o mapa chega mais perto dos lugares pequenos.
- Revisão de cidades: mostra o país e as notas de disputa, e as cidades de "regiões pequenas" voltam com o estado certo.
- Modo domínio: os quizzes de estados, capitais e cidades mostram as notas de território em disputa do país.
- Quizzes de tocar no mapa (membros e fronteiras) e "Ordem por população": lista dos erros no fim.
- Pesquisa: o nome de uma capital também acha os quizzes do país dela.
- Contraste: botões verdes, botões bloqueados e linha da versão mais legíveis no tema claro.
- Oceania abre o quiz direto, e o botão do continente inteiro diz isso e aparece no idioma escolhido.
- Revisão do dia vazia explica como os itens chegam até ela, nos 19 idiomas.
- Versão 0.95.0: a pesquisa acha também "Bandeiras", "Capitais" e, com o Modo complexo ligado, os quizzes de "Mais quizzes".
- Com "Cores para daltonismo" ligado, os textos que explicam as cores citam as cores que aparecem no mapa, nos 19 idiomas.
- Mapa do Modo estudo com legenda de bolinhas coloridas (novo, aprendendo, dominado), sempre visível.
- Com texto grande em tela estreita, as respostas ficam uma por linha e a barra de escala comporta "2000 km".
- Quizzes de opções respondem às teclas 1 a 9, com o número visível em computadores.
- Quiz de bandeiras de estados não pergunta mais as 27 bandeiras que trazem o próprio nome escrito.
- "Capital → país" deixa por último as capitais que já dizem o país, como Cidade do México.
- "Mais quizzes": saíram as perguntas que ainda entregavam a resposta, como Tailândia → Pad thai e África do Sul → África.
- A pesquisa oferece a chave do Modo complexo quando só um quiz dele tem o texto digitado.
- "Treinar só os erros" também no fim dos quizzes de bandeiras, capitais e "Mais quizzes".
- Versão 0.96.0 (versionCode 125): "Treinar só os erros" também no modo digitar do mapa.
- A vibração ao errar funciona mesmo com o som desligado; o modo digitar do mapa também dá som e vibra.
- Contraste medido nos temas claro e escuro, com alto contraste e com modo daltônico; cores fracas corrigidas, e o lugar perguntado fica laranja no modo daltônico.
- A pesquisa mostra, embaixo de cada quiz, o país, o estado ou a capital que fez o quiz aparecer.
- "Qual tem mais habitantes?", "Qual tem maior área?" e "Qual fica mais ao norte?" não repetem país na mesma rodada.
- "Ordem por população" usa 40 países diferentes nas 10 rodadas da partida.
- Um erro numa tela mostra "Tentar de novo" em vez de deixar o app em branco; as estatísticas abrem mesmo com um quiz que a versão não conhece.
- O app abre mesmo com o progresso guardado estragado: ignora o registro ruim e mantém os outros.
- Quiz novo "Ordem por área" em "Mais quizzes", nos 19 idiomas.
- "Treinar só os erros" embaralha de novo as opções das perguntas repetidas.
- Versão 0.97.0: Estatísticas em ordem alfabética.
- Nota de disputa das regiões da Ucrânia usa os mesmos nomes do mapa.
- Pesquisa por capital que também é nome de estado acha o país da capital; nomes com apóstrofo valem sem ele na pesquisa e no modo digitar.
- Modo digitar e pesquisa aceitam "&" no lugar do "e" e "St." no lugar de "Saint".
- Modo digitar aceita o estado sem o tipo ("Adana" para "Adana ili") em todos os idiomas, não só em português, inglês e espanhol.
- Quiz novo "Densidade de população" em "Mais quizzes", nos 19 idiomas.
- Histórico de resultados, progresso do domínio e ajustes ignoram dados salvos estragados, sem perder o que está certo.
- Nomes de cordilheiras, desertos e penínsulas não aparecem mais em maiúsculas em espanhol, alemão, polonês, húngaro e indonésio.
- "Países que deixaram de existir": o nome mais comprido não entrega mais a resposta.
- Nomes de estados e capitais sem letra russa escondida (não dava para digitar) e sem o país colado, em todos os idiomas.
- Versão 0.98.0 (versionCode 127). Nomes de estados e capitais com inicial maiúscula e sem preposição solta em todos os idiomas.
- Quizzes de cidades dos estados sem bairros e distritos no meio das cidades, e sem nomes estragados na fonte.
- Modo digitar das cidades aceita cada forma do nome composto ("Biel" ou "Bienne") e não trava mais nas regiões pequenas de São Cristóvão e Névis.
- Quizzes de cidades sem dois pontos no mesmo lugar do mapa, e cidades dos EUA com o nome de uso ("Nashville", "Louisville").
- Nomes de cidades sem restos da fonte (", Syria", "[historical]", tudo em maiúsculas), e sem lugar repetido no quiz das regiões pequenas.
- Mapas de estados e cidades de 42 países sem litoral sem as faixas azuis de "mar" nas fronteiras.
- Abas de Mapas e botões do modo domínio sem palavra cortada no meio no celular, nos 19 idiomas.
- Calendário do Desafio diário no idioma certo em azerbaijano, uzbeque, hauçá e iorubá, e sem passar da tela em suaíli.
- Números com a pontuação certa em azerbaijano, uzbeque, hauçá e iorubá.
- "Treinar só os erros" também no Desafio diário, na revisão do dia e no Desafio rápido do estudo.
- Versão 0.99.0: os erros do Desafio diário ficam guardados e podem ser revistos e treinados mais tarde no mesmo dia.
- Títulos de quiz com palavra muito longa cabem na faixa azul do celular, sem empurrar a tela para o lado.
- Revisão de cidades aceita todos os estados que têm uma cidade com o nome perguntado.
- Digitar o país da bandeira: Chade e Romênia, e Mônaco e Indonésia, valem um pelo outro.
- Revisão de cidades guarda cada resposta na hora, com som e as marcas de certo e errado.
- Quiz de rios com 116 rios conhecidos (eram 48), com Paraná e Paraguai, e Columbia e Snake, separados.
- Atlântico e Pacífico aparecem inteiros no quiz de oceanos e mares, e oceano só disputa com oceano; a "Cordilheira Branca" errada saiu dos quizzes.
- Quiz de ilhas do Caribe com 31 ilhas (eram 7), e as ilhas vizinhas que são territórios aparecem no mapa em verde escuro.
- Quiz de ilhas do Pacífico só com as 36 mais conhecidas, como Taiti, Guam e Ilha de Páscoa.
- Quiz de penínsulas com a Ibérica, a Anatólia, a Jutlândia e a Bretanha, e sem o Cabo Chelyuskin.
- Versão 0.100.0: reúne as rodadas 221 a 230, com os quizzes de rios, oceanos, ilhas, penínsulas e cordilheiras revistos.
- A revisão de cidades termina com o placar, a lista do que foi errado e o botão "Treinar só os erros".
- Os quizzes de cidades perderam 83 lugares que não são cidades, como "Museum", "Solti Hotel" e "Maqin County".
- "Ordem por população" e "Ordem por área" têm o botão "Treinar só os erros" no fim.
- A revisão de cidades guarda o palpite errado na hora, mesmo que o jogador saia antes de acertar.
- Quando uma tela quebra, o aviso com "Tentar de novo" mostra também a mensagem do erro.
- Mais 43 registros que não são cidade saíram dos quizzes, como centros de detenção e uma loja de empilhadeiras, e 56 nomes foram arrumados, quase todos por começarem com minúscula.
- A pesquisa acha cidades de 300 mil habitantes ou mais ("Campinas", "Osaka") e leva ao quiz das cidades do país.
- Montes Transantárticos e Gates Ocidentais aparecem inteiros, e os lugares da Antártida são mostrados num mapa visto do polo.
- Os lugares do Ártico aparecem sem achatamento nos quizzes de mapa, e os oceanos e mares não têm mais riscos no meio.
- Versão 0.101.0: a pesquisa mostra cada estado uma vez só, no idioma do jogo.
- Terceira limpeza dos nomes de cidade: saíram restos do cadastro, como "Inspección de Policía" e "city", e registros que não são cidades.
- Na pesquisa, os resultados aparecem logo abaixo do campo assim que se digita.
- O modo de jogo escolhido (Clicar, Digitar, Contrarrelógio) fica amarelo, como na pesquisa, e a frase que explicava a marca saiu.
- No celular, os mapas abrem com todos os países do quiz na largura da tela (a Rússia, na Europa, só em parte), e arrastar move uma imagem pronta em vez de redesenhar.
- O toque em ilhota é calculado na hora, sem os 1.497 círculos invisíveis do mapa-múndi, e vale também no mundo arrastado para o lado.
- Nos quizzes de regiões, Galápagos (Equador) e as Ilhas Exteriores (Seicheles) ficam num quadro sobre o mar, e o resto do país abre em bom tamanho.
- Mapas abrem em cerca de metade a dois terços do tempo no celular: cada país é medido uma vez só, e o contorno detalhado entra conforme o zoom na tela.
- Na tela inicial, o app já prepara o mapa dos países e as telas pesadas: Modo estudo e Mais quizzes abrem quase na hora no celular.
- Nos quizzes de regiões, Annobón (Guiné Equatorial) e Yap (Micronésia) também ficam num quadro sobre o mar.
- Mais quizzes: os mapas desenham só o que está perto do lugar perguntado e abrem em cerca de metade do tempo (0.102.0).
- Mais quizzes: mapas bem abertos usam o contorno leve, e tocar na resposta não refaz o mapa.
- No celular, o placar do quiz de clicar cabe numa linha, e a nota de disputa não cobre o mini-mapa.
- Modo estudo: o mapa abre na região estudada, com todos os países em volta em verde escuro.
- Mapas de continente e de país: os países de fundo distantes usam o contorno leve, e o mapa abre mais rápido.
- Países de ilhas minúsculas (Kiribati, Micronésia, Tonga) aparecem como pontos na cor do país, em vez de sumir no mar.
- Fundo dos mapas de continente mais leve ao abrir (Oceania e Europa), sem frestas entre os países de fundo.
- Portugal 1,5 vez maior no quiz dos distritos: Açores e Madeira em quadros menores, perto do litoral.
- Ilhas minúsculas visíveis também nos quizzes de estados (Maldivas, Micronésia, Tonga).
- Países de ilhas (Vanuatu, Ilhas Marshall, Maldivas, Fiji) abrem inteiros no quiz de estados.
- 0.103.0: mini-mapa muda de canto quando cobre uma região do quiz (Misiones, na Argentina, ficava escondida).
- 9 nomes de estados com erro de digitação na fonte corrigidos (Charlotte, Marlborough, Shiselweni e outros).
- Mapa do Mundo abre em cerca de 1,1 s no teste com processador lento (antes, 1,9 s): cada país é medido uma vez só.
- América Central e Ásia do Sul: nenhuma ilha do quiz abre escondida embaixo dos botões de zoom.
- Quizzes de estados: corrigido o erro da 0.103.0 que fazia Chile, Japão, Costa Rica, Reino Unido e África do Sul abrirem pequenos por causa de ilhas distantes.
- Tela deitada (navegador e computador; o app instalado fica em pé): nos quizzes de clicar, o mapa abre abaixo da barra do topo, sem esconder o norte dos países.
- Virar a tela ou mudar a largura da janela no meio do quiz refaz o enquadramento do mapa (navegador e computador).
- Modo digitar: com o teclado do celular aberto, o mapa se ajusta e mostra o quiz inteiro.
- Botão "+" do mapa: o primeiro toque aproxima os países do quiz, e não o meio da tela. Versão 0.104.0.
- Desafio diário: a legenda "Dia feito" só aparece com algum dia feito, e o botão de começar cabe no celular pequeno.
- Modo estudo: os botões de zoom ficam embaixo do mapa e não cobrem mais países pequenos do Caribe.
- Rodada 274: a atualização do app baixa vários arquivos ao mesmo tempo (63 s para 23 s na simulação).
- Modo digitar no celular: os botões de zoom ficam no alto, ao lado do mini-mapa, e não cobrem mais Hokkaido.
- O app avisa na tela enquanto baixa uma versão nova (a frase nos outros idiomas precisa de revisão).
- Nova Zelândia: ilhas distantes em quadros, país cerca de 45% maior. No modo digitar, países altos não abrem mais embaixo dos botões.
- Fim do quiz no celular: o mapa encolhe e aparece inteiro acima do resultado; a nota de disputa de um país fica no painel.
- Taiwan: Kinmen num quadro, mapa cerca de um terço maior. Medidos os 195 mapas de estados.
- Quizzes de um país no celular: botões de zoom no canto livre quando o mapa está baixo. Versão 0.105.0.
- Mapas de estados abrem mais rápido (Rússia: de 2,3 s para 1,4 s num celular simulado).
- Modo Estados sem telas vazias: Kiribati, Mônaco e Saara Ocidental (uma região só) saem da lista e da porcentagem do continente.
- Régua de distância embaixo dos mapas pequenos: no Domínio Europa ela cobria Portugal e o sul da Espanha.
- Quizzes de cidades abrem com todas as cidades na tela: em 166 estados com ilhas ou partes separadas alguma ficava de fora (Kiribati era impossível de completar).
- Quizzes de cidades dos EUA: o estado ocupa a largura da tela (a Califórnia usava um terço).
- Rodada 286: Kiribati, Saara Ocidental e Mônaco com um nome só na região e no país; limite de tempo dos testes em 30 s.
- Rodada 287: no Modo domínio, país de uma região só (Kiribati, Mônaco, Saara Ocidental) abre direto na quantidade de cidades.
- Rodada 288: quizzes de estados e cidades abrem uns 20% mais rápido (mini-mapa desenhado depois, em pedaços, e guardado).
- Rodada 289: listas de países com mapa respondem na hora ao filtro, ao aviso de bloqueio e ao voltar (o mapa não é mais recalculado).
- Rodada 290 (0.106.0): menos contas ao abrir mapas de continente; APK e exe gerados, sem publicar.
- Rodada 291: Samoa ampliada nos mapas da Oceania e do mundo (Fiji contava como se desse a volta no mundo).
- Rodada 292: América do Sul maior nos quizzes de fronteira com o Brasil e de membros do Mercosul.
- Rodada 293: mapa da OPEP quase duas vezes maior no celular; nos quizzes de membros e fronteiras, o mapa não pula mais depois da primeira resposta.
- Rodada 294: nos quizzes de ordem, o número aparece no botão e os botões não descem mais a cada acerto.
- Rodada 295: nas perguntas, o botão "Próxima" cabe na tela em celular de 360 × 640, sem encolher mapa nem bandeira.
- Rodada 296: com letra grande, perguntas com mapa ou bandeira usam duas colunas, e as quatro respostas cabem na tela.
- Rodada 297: a tela do quiz aparece na hora do toque (de 0,6–1,0 s para menos de 0,1 s na simulação), e o mapa entra em seguida.
- Rodada 298: com letra grande em celular baixo, a bandeira fica menor e o botão "Próxima" cabe na tela. Abrir as telas de escolha antes do mapa foi testado e desfeito, porque atrasava o mapa.
- Rodada 299: mapas de estados e cidades na proporção certa; Rússia, Canadá e países nórdicos não aparecem mais achatados.
- Rodada 300 (versão 0.107.0): proporção certa também nos 8 países com ilhas em quadros, e o quadro de Kermadec saiu de trás do mini-mapa.
- Rodada 301: o mini-mapa volta a descer quando cobre uma região do quiz (erro da rodada 297). Proporção certa nos continentes foi testada e desfeita, porque diminuía os países.
- Rodada 302: Maurício e Palau abrem grandes no quiz de regiões, com as ilhas distantes em quadros (posição dos quadros para revisar).
- Rodada 303: Antígua e Barbuda abre grande no quiz de regiões, com Barbuda e Redonda em quadros (posição para revisar). Teste de nomes de lugares não depende mais de sorte.
- Rodada 304: no modo digitar, erro e acerto não fazem mais o painel subir sobre o mapa; o aviso de erro some ao voltar a digitar.
- Rodada 305: no computador, o resultado do quiz de clicar fica ao lado do mapa, sem cobrir os países.
- Rodada 306: nos quizzes de vizinhos e de membros, o mapa usa a tela até o fim e os botões de zoom não cobrem mais países no celular.
- Rodada 307: enquadramento medido nos 193 países e nos 17 quizzes de continente, sem regiões escondidas. A nota de disputa dos quizzes de vizinhos fica sobre o mapa.
- Rodada 308: aproximar o mapa com dois dedos trava menos (508–835 ms para 178–400 ms em simulação lenta, na Noruega e no Chile).
- Rodada 309: nos quizzes de cidades, os pontos ainda sem resposta ficaram escuros com borda branca, fáceis de ver.
- Rodada 310 (versão 0.108.0): o nome da cidade ou região errada não sai mais cortado na borda. O exe desta versão corrige o mini-mapa da 0.107.0.
- Rodada 311: nos quizzes de cidades, o toque marca a cidade mais perto do dedo, mesmo com pontos colados.
- Rodada 312: no fim dos quizzes de um país, no celular em pé, os botões de zoom não cobrem mais o sul do mapa.
- Rodada 313: Tuvalu contava duas vezes; o modo digitar da Oceania e do mundo inteiro não terminava.
- Rodada 314: faltantes em ordem alfabética no modo digitar; testes novos conferem que todo quiz de países, estados e cidades pode ser terminado.
- Rodada 315: no Modo estudo, o desafio rápido estava vazio em 14 das 22 regiões e a Austrália abria cortada; os dois foram corrigidos, e as telas ganharam o cabeçalho padrão.
- Rodada 316: o desafio rápido do Modo estudo tem uma seta de voltar só e o botão "Nova rodada" no fim.
- Rodada 317: as telas de estados e cidades usam o cabeçalho padrão, e o espaço entre o cabeçalho e as grades de botões, perdido na 315, voltou.
- Rodada 318 (versão 0.109.0): o código "FPS" libera a opção "Mostrar FPS"; 660 nomes de animais e pratos traduzidos, 27 nomes de estados corrigidos e textos revisados em português, inglês e espanhol.
- Rodada 319: o mapa do quiz é calculado durante a escolha do modo; na simulação, Europa e mundo abrem de 2 a 4 vezes mais rápido.
- Rodada 320 (versão 0.109.1): o mapa de estados é calculado já na tela do país; na simulação, Brasil e Canadá abrem de 3 a 5 vezes mais rápido.
- Rodada 321: com texto grande em celular baixo, o botão "Próxima" dos quizzes com mapinha não sai mais cortado.
- Rodada 322: os quizzes de capitais de estados e de cidades também abrem com o mapa pronto; na simulação, de 3 a 6 vezes mais rápido.
- Rodada 323: no mini-mapa, país pequeno demais para se ver ganha um anel em volta.
- Rodada 324: em "Domínio Europa", o quadro do mapa tem a forma da Europa; os países abrem cerca de 1,4 vez maiores.
- Rodada 325: nome mais largo que o mapa (Reino Unido, Timor-Leste) diminui até caber.
- Rodada 326: no fim do modo Clicar, os botões vêm antes da lista de erros, que ficou lado a lado.
- Rodada 327: o mapa das perguntas de "Mais quizzes" cresce em tablet e monitor grande.
- Rodada 328: aproximar o mapa logo ao abrir não espera mais os contornos detalhados (mapa-múndi: pior parada de cerca de 0,45 para 0,22 s).
- Rodada 329: em "Domínio Europa", o vão entre os parágrafos acima do mapa caiu pela metade.
- Rodada 330 (versão 0.109.2): no Modo estudo, as abas ficam lado a lado e o mapa sobe 56 px no celular.
- Rodada 331: o contorno detalhado só entra depois do gesto de zoom (pior parada com o dedo na tela: de cerca de 0,2 para 0,05 s na simulação); nas perguntas com mapa, "Próxima" cabe em celular de 640 px de altura.
- Rodada 332: a primeira abertura de Ajuda, Modo estudo, Desafio diário e Mais quizzes não espera mais 0,3 s com "Carregando" (na simulação, de 0,36–0,47 s para 0,05–0,16 s).
- Rodada 333: nas perguntas com mapa (rios, lagos, mares, desertos…), a troca de pergunta caiu de cerca de 0,2 para 0,03 s na simulação; o mapa da próxima é preparado enquanto a pessoa lê.
- Rodada 334: na tela Buscar, a letra aparece na hora e a procura ficou mais leve (na simulação, pior letra de 187 para 74 ms), com os mesmos resultados.
- Rodada 335: nos quizzes de membros e fronteiras, o mapa vai até o fim da tela, e a faixa de mar abaixo da Antártida sumiu no Mercosul e na fronteira com o Brasil.
- Rodada 336: nos quizzes de rios, lagos, mares e outros, a pergunta aparece antes do mapa (na simulação, mediana de 223 para 69 ms). O enquadramento das 19 regiões foi conferido no modo clicar.
- Rodada 337: em "Nomear no mapa", 15 países (França, Holanda, Portugal…) deixaram de sair pequenos; no fim dos quizzes com mapa, cada erro mostra onde fica o lugar; Rios abre mais rápido.
- Rodada 338: contornos da França e da Noruega sem os territórios distantes, atóis mais visíveis; Rio São Lourenço e Mar de Scotia saíram das perguntas (desenho incompleto na fonte).
- Rodada 339: contorno detalhado só nas cópias do mundo que aparecem (parada ao soltar o zoom de ~170 para ~70 ms); San Marino e Vaticano por cima da Itália; o aumento da lupa diminui ao aproximar.
- Rodada 340 (0.109.3): o traço grosso do mapa-múndi fica só com países de ilhas; Honduras, Panamá, Equador e outros de terra firme perderam o contorno grosso.
- Rodada 341: o nome e a seta da resposta revelada vão para a cópia do mundo que está na tela (antes, 10 de 10 ficavam fora no mapa-múndi do celular); o mapa anda só o necessário para mostrar a resposta.
- Rodada 342: o nome da resposta revelada desconta a barra de cima e a pergunta (Ilhas Três Reis ficava escondido); conferido em estados, capitais e cidades.
- Rodada 343: no modo Digitar, o último nome acertado aparece no mapa, com seta branca nos lugares pequenos (menos em "Sem pistas").
- Rodada 344: tocar dentro de um país perto de um vizinho pequeno não conta mais como o vizinho (1.064 de 14.600 toques simulados → 0).
- Rodada 345: o toque ao lado de um país pequeno vale até 16 pixels da tela (no celular eram 4 no Mundo inteiro); a 9 pixels, Oceania foi de 55% para 83% de acerto.
- Rodada 346: o toque duplo que aproxima o mapa não gasta mais uma tentativa (o erro do primeiro toque é desfeito).
- Rodada 347: tocar em cidades amontoadas (Havaí, Kansas, Colorado) aproxima o mapa ali em vez de contar como resposta; bolinhas não passam de 16 pixels.
- Rodada 348: o toque usa a posição exata do dedo (o navegador do celular desviava para o vizinho), e tocar num amontoado de países miúdos aproxima o mapa. Mundo inteiro: de 34 para 57 certas em 70, com o robô.
- Rodada 349: o lugar pedido vale se está a até 4 pixels do dedo (divisas, costas e vizinhos já respondidos). Mundo inteiro: 66 de 70 com o robô; estados dos EUA, Japão e Brasil sem erros.
- Rodada 350: versão 0.109.4, com o APK e o exe das rodadas 341 a 349.
- Rodada 351: com várias ilhotas debaixo do dedo, todas contam (antes, só a mais próxima). Mundo inteiro: 109 de 110 com o robô.
- Rodada 352: nos quizzes de membros, o membro debaixo do dedo vale (a Itália contava como Vaticano). Versão 0.109.5, publicada no site com as rodadas 331 a 352.
- Rodada 353: o Mundo inteiro abre cobrindo a tela do polo Norte à Antártida, e esse é o zoom mínimo (no celular, 73% da tela era mar que não existe). Falta fazer o mesmo nos continentes.
- Rodada 354: continentes, regiões, membros e estudo também não mostram mar além dos polos, ao abrir, afastando ou arrastando.
- Rodada 355: Oceania cobre a tela inteira no celular comprido; medição dos polos completada nos mapas que faltavam.
- Rodada 356: nos quizzes de membros e fronteiras, no celular, os botões de zoom ficam embaixo e a régua acompanha a borda do mapa.
- Rodada 357: mapas de estados abrem no maior tamanho que cabe, sem região escondida; minimapa marca países finos (Chile).
- Rodada 358: quizzes de cidades abrem mais perto quando as cidades ocupam só um pedaço do estado (São Paulo quase dobrou).
- Rodada 359: no fim do jogo, o mapa do continente cabe acima do resultado. Pendente de decisão: projeção sem cantos arredondados, para tirar o mar falso dos lados.
- Rodada 360: versão 0.109.6, com as rodadas 353 a 359.
- Rodada 361: o cartão de fim de jogo cabe inteiro em celular pequeno, sem a frase repetida "Nenhum erro.".
- Rodada 362: em celular pequeno, as respostas cabem nos botões e o "Próxima" não sai da tela.
- Rodada 363: com letra grande e fonte para dislexia, os nomes não partem mais no meio nas respostas; abertura e resposta dos quizzes medidas (até 0,7 s e 50 ms).
- Rodada 364: os mapinhas das perguntas (Nomear no mapa, ilhas, oceanos) não mostram mais mar fora do planeta, com teste permanente.
- Rodada 365: mapas dos oceanos sem mar falso também em celular baixo; modo estudo conferido em 10 regiões.
- Rodada 366: placar dos quizzes de clicar cabe na tela do celular com letra grande e fonte para dislexia.
- Rodada 367: cartão de resultado, ajustes e régua do mapa cabem na tela com letra grande e fonte para dislexia.
- Rodada 368: no mapa realista, Filipinas, Samoa e outras ilhas sem buracos nem relevo do mar; fluidez medida com realista e rios (60 quadros por segundo).
- Rodada 369: relevo do mapa realista sem quadradinhos, mais rápido e com pausas menores ao abrir.
- Rodada 370: versão 0.109.7 (APK e exe).
- Rodada 371: conferência do resultado com erros em 19 idiomas e dos mapas em tablet; nenhum defeito para corrigir.
- Rodada 372: no celular em pé, o modo Digitar abre o país abaixo dos botões de zoom e do mini-mapa; placar em indonésio cabe em 320 px.
- Rodada 373: no celular, o mapa do modo Digitar termina onde a caixa de escrever começa (ilhas em quadros e o sul dos EUA abriam cortados).
- Rodada 374: no modo Digitar, os botões de zoom saem enquanto o teclado do celular está aberto (cobriam estados e países inteiros).
- Rodada 375: versão 0.109.8; o Modo domínio responde ao toque na hora e o mapa do mundo é medido aos poucos.
