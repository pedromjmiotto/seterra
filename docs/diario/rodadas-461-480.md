# Diário: rodadas 461 a 480

### Rodada 461 — Sem o risco na emenda do mapa

- **O que mudou:** em tela larga, a América do Sul mostrava um risco vertical cortando a Rússia, a China e a Antártida (visto na foto do exe 0.114.0). É onde o mapa é cortado para se repetir. Nasceu na rodada 450, com o mapa de cantos retos; antes havia um vão no lugar. O corte era desenhado como se fosse fronteira; agora o traço pula esse trecho, e a área continua fechada.
- **Fica igual:** quem não tem placa de vídeo (WebGL2) usa o desenho antigo em SVG, que ainda mostra o risco.
- **Limpeza de memória, explicada:** só 7 MB são criados em uns 9 s de gesto. As limpezas grandes são do navegador, no horário dele: uma depois de abrir (20 ms) e outra uns 25 s depois (cerca de 90 ms, com o celular 8x mais lento); depois só pequenas, de até 15 ms. Diminuir o lixo do gesto não as evitaria, e nada foi mudado.
- **Fluidez de mapas nunca medidos com o medidor novo (realista, 8x mais lento):** estudo da Europa e da África, 1 perdido cada; cidades da Califórnia e de Ontário, 1 cada; Europa com rios e nomes locais, 0; digitar na Europa, 0. O mapa do resultado marcou 2 a 4, mas nenhuma tarefa do jogo passa de 10 ms: são quase todos o mapa parado no limite do zoom, que o navegador espaça sozinho.
- **Arquivos:** `src/components/malha.ts`, `malha.worker.ts`, `mapaGl.ts`, `GeoMap.tsx`, `malha.test.ts`, `ferramentas/lixo.mjs` (`GESTO=1`), docs.
- **Verificação:** todas as etapas do `npm run check` (520 testes, um novo); a emenda ampliada quatro vezes; os 20 mapas de região em 1264x655, com as fronteiras inteiras. Não testado num celular de verdade.
- **Commit:** "Sem o risco na emenda do mapa em tela larga".

### Rodada 462 — O mapa realista abre sem tropeços

- **O que mudou:** no "Mapa realista", depois de abrir, o mapa ainda engasgava por até 1,4 s num celular lento, com duas paradas de 60 a 100 ms. O relevo era calculado, pintado e gravado na mesma linha de trabalho que cuida do toque. Agora isso roda num trabalhador à parte. A placa de vídeo também deixou de parar a página enquanto compila os programas de desenho.
- **Medido (4x mais lento), do toque até o último quadro longo:** Alemanha, de 1,4 s para 0,45 s; mundo, de 1,1 s para 0,6 s; Europa, de 0,9 s para 0,35 s. As duas paradas do fim sumiram; sobra uma de uns 28 a 50 ms quando a imagem vai para a placa.
- **Ainda há:** no mundo, uma parada de uns 120 ms logo ao tocar em Jogar, que é a montagem da tela.
- **Aparelhos sem placa de vídeo:** no realista, Berlim e Bremen apareciam em verde escuro, como vizinhos. A fita que tapa os vãos passava por cima deles; agora o relevo dos estados vem por cima, como na placa.
- **Olhado e sem defeito:** os 193 países em tela larga (1264x655), no realista. Responder nos mapas: quase todos os toques em 18 ms por quadro.
- **Arquivos:** `src/components/relevo.ts`, `relevoContas.ts` (as contas, novo), `relevo.worker.ts` (novo), `mapaGl.ts`, `GeoMap.tsx`, `relevo.test.ts`, `ferramentas/abertura.mjs` (novo), docs.
- **Verificação:** todas as etapas do `npm run check` (521 testes, um novo: a imagem do trabalhador é igual à da conta direta); 112 fotos no realista iguais às de antes, ponto por ponto; Electron aberto com o relevo; quatro mapas sem placa de vídeo; movimento: mundo 1 quadro perdido, Alemanha 0. Não testado num celular de verdade.
- **Commit:** "Mapa realista abre sem tropeços".

### Rodada 463 — O mapa do mundo abre com metade da espera

- **O que mudou:** ao tocar em Jogar, o mundo prendia a tela em dois blocos que somavam uns 200 ms num celular lento (4x). Agora é um bloco só, de uns 100 ms. Na Europa, cerca de 40 ms a menos.
- **Como:** o mapa era desenhado primeiro num lugar provisório, medido de novo e só então enquadrado; agora o primeiro desenho já sai no lugar certo, antes da primeira pintura. A régua de quilômetros é medida antes de mexer no mapa. No celular em pé, abre só a cópia do meio do mundo: as outras três ficavam fora da tela e saíam assim que a placa de vídeo assumia. Sem a placa, ou se ela cai, entram as quatro.
- **Arquivos:** `src/components/GeoMap.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check` (521 testes); fotos comparadas com a versão anterior: 152 em pé, iguais (uma foto antiga saiu duplicada, falha de captura; repetida três vezes, igual), 20 deitadas e 20 de computador, só com o nome sorteado diferente; digitar, cidades, estudo e resultado; mesmos toques com dedo e mouse, mesmas respostas; placa derrubada de propósito no meio do jogo, e o mapa seguiu inteiro ao arrastar. Movimento a 8x: mundo e Américas, 0 quadros perdidos. Não testado num celular de verdade.
- **Commit:** "Mapa do mundo abre com metade da espera".

### Rodada 464 — Menus sem a parada da foto da Terra

- **O que mudou:** no "Mapa realista", com a pessoa ainda nos menus ("Mapas", "Modo estudo"), a tela parava uns 100 ms num celular lento (4x): era a foto da Terra sendo aberta para adiantar o relevo. Agora o arquivo vai fechado para o trabalhador, que o abre. Pior quadro em "Mapas": de 103 para 39 ms; em "Modo estudo > Europa": de 115 para 39 ms.
- **Medido sem achar nada maior a corrigir:** 30 telas (menus, estudo, domínios, estados, cidades, digitar, ajustes, busca, jogos de "Mais quizzes"). Quase todas abrem com o pior quadro abaixo de 80 ms a 4x. A primeira tela pesada da sessão paga mais (110 a 160 ms no estudo e no Domínio da Ásia), porque as letras e as bandeiras ainda não foram lidas; repetida em outra ordem, cai para 60 a 110 ms.
- **Tentado e desfeito:** não montar os cartões do estudo fora da tela (`content-visibility`): não mudou a medida.
- **Arquivos:** `src/components/relevo.ts`, `relevo.worker.ts`, docs.
- **Verificação:** todas as etapas do `npm run check` (521 testes); relevo sem internet, no Electron e com a foto falhando de propósito (cai no mapa comum); fotos do realista comparadas com a versão anterior. Não testado num celular de verdade.
- **Commit:** "Menus sem a parada da foto da Terra".

### Rodada 465 — Lista de quizzes rola sem parar

- **O que mudou:** quem rolava a lista "Mais quizzes" logo depois de abrir via a tela parar até 100 ms num celular lento (8x): o jogo aproveitava uma folga curta entre dois quadros para medir um país grande, e a conta não cabia nela. Agora esse preparo espera a tela parar (folga acima de 20 ms, que não existe durante um gesto) ou, no máximo, 4 segundos.
- **Medido:** pior quadro causado pelo preparo, antes 56 a 100 ms, depois nenhum. Sobram 2 ou 3 quadros de uns 34 ms por página, quase todos no começo e no fim do gesto, sem código do jogo neles; numa das medições a montagem da página deu um de 67 ms. "Ajustes", "Modo estudo" e "Domínio da África" não tinham essa parada.
- **Não atrasou o resto:** abertura de cinco telas igual; quem joga com pressa (6x) espera o mesmo.
- **Tentado e desfeito:** fazer também o preparo das telas (`App.tsx`) esperar a tela parar: não melhorava a rolagem e parecia atrasar uns 0,1 s quem vai direto ao mapa da Rússia.
- **Arquivos:** `src/components/folga.ts` (novo), `folga.test.ts`, `GeoMap.tsx`, `ferramentas/rolagem.mjs` (novo), docs.
- **Verificação:** todas as etapas do `npm run check` (522 testes); 32 fotos de mapas comparadas com a versão anterior. Não testado num celular de verdade.
- **Commit:** "Lista de quizzes rola sem parar".

### Rodada 466 — Seicheles com a ilha principal grande

- **O que mudou:** no mapa de Seicheles, 23 dos 26 distritos ficam em Mahé, que ocupava um quarto da largura da tela. Agora Mahé abre com cerca do dobro do tamanho. Praslin, La Digue e as outras ilhas do norte foram para um quadro à parte, menores (um terço da escala de Mahé), e o quadro das Ilhas Exteriores encolheu.
- **Em Les Mamelles** o jogo não precisa mais aproximar antes de aceitar o toque; em Mont Buxton, o menor, ainda precisa.
- **Código:** um quadro pode ter várias regiões (`Quadro.ids`); regiões com o mesmo ponto em `LUGAR_DAS_ILHAS` dividem o quadro.
- **Arquivos:** `src/components/mapaGeometria.ts`, `mapaGeometria.test.ts`, `GeoMap.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check` (522 testes); fotos em 360, 411, 768 e 1280 px, comum e realista; toque em cada distrito marca o certo; 60 FPS com o celular 8x mais lento; os outros dez países com quadros fotografados, idênticos. Não testado num celular de verdade.
- **Também medido:** responder em Rios, Vizinhos, Nomear no mapa e Lagos (6x mais lento) não trava; só a primeira resposta tem um quadro de 27 a 48 ms.
- **Commit:** "Seicheles com a ilha principal grande".

### Rodada 467 — Japão e Noruega abrem maiores

- **O que mudou:** no mapa do Japão, Okinawa (longe, ao sul) foi para um quadro à parte e as ilhas Ogasawara, de Tóquio, não contam mais no tamanho: as províncias abrem cerca de 1,4 vez maiores. Na Noruega, Svalbard foi para um quadro e Jan Mayen não conta mais: o país abre cerca de 1,2 vez maior no celular em pé. Os dois quadros ficam na metade da escala; as ilhas que saíram da abertura continuam no mapa, é só arrastar.
- **Mini-mapa:** a Noruega ganhou o círculo laranja. Era o destaque de menor área entre os países sem círculo e quase não se via.
- **Como foram achados:** medido, em todos os países, o tamanho das regiões na tela e quanto o mapa cresceria sem as três regiões mais distantes. Olhados e deixados como estão: Chile e Austrália (o país já enche a tela), Cabo Verde e Bahamas (as ilhas são espalhadas por igual).
- **Arquivos:** `src/components/mapaGeometria.ts`, `MiniMapa.tsx`, testes, docs.
- **Verificação:** todas as etapas do `npm run check` (522 testes); fotos em 411 e 1280 px, comum e realista; toque em cada província: Japão, 47 de 47; Noruega, todas (Akershus e Oslo são vizinhas de 8 px, e o toque ao lado de Oslo vale quando ela é a pergunta, como antes). Não testado num celular de verdade.
- **Commit:** "Japão e Noruega abrem maiores".

### Rodada 468 — Espanha, Portugal e Equador abrem maiores

- **O que mudou:** os quadros das Canárias, dos Açores e de Galápagos ficaram menores e mais perto do país, e o da Madeira subiu um pouco. No celular em pé, os três países abrem cerca de 1,2 vez maiores. As ilhas ficam menores no quadro, mas tocar em qualquer ponto dele, até no mar, vale como tocar na ilha.
- **O tropeço da Noruega, explicado:** é a limpeza de memória do navegador, uma vez, uns 25 s depois de entrar no mapa. Com o celular 8x mais lento e o mapa parado, dura 33 ms no menu inicial e 78 ms no mapa da Alemanha; mexendo no mapa, 110 a 150 ms. A página não escolhe a hora, e o que dava para cortar saiu nas rodadas 441 a 460. Nada foi mudado.
- **Arquivos:** `src/components/mapaGeometria.ts`, docs.
- **Verificação:** todas as etapas do `npm run check` (522 testes); fotos em 360, 411, 768 (Portugal) e 1280 px; toque em cada região dos três países marca a certa, e no mar dos quadros também; Espanha com 0 quadros perdidos com o celular 8x mais lento. Não testado num celular de verdade.
- **Commit:** "Espanha, Portugal e Equador abrem maiores".

### Rodada 469 — Tonga e Granada maiores e descobertas

- **O que mudou:** em Tonga, as ilhas Niuas (300 km ao norte) abriam atrás da régua num celular alto e deixavam o resto minúsculo; foram para um quadro à parte. Em Granada, Carriacou foi para um quadro, e o mini-mapa não cobre mais a ponta da ilha principal. Os dois países abrem bem maiores (Tonga cerca de 1,5 vez; Granada, 1,7). A ilhota Ata, de Tonga, desabitada, pode abrir fora da tela.
- **Varredura:** os mapas de estados dos cinco continentes em 360x640 e 411x870. Restam só coberturas parciais em 360x640, com espaço livre para tocar: Mtwara (Tanzânia), um distrito do Peru e Davao (Filipinas) sob os botões, um de Sri Lanka sob a régua, São Tomé e um de Palau sob o mini-mapa. Bornholm (Dinamarca) e as ilhas Hawar (Bahrein) abrem fora da tela por escolha antiga: o resto da região delas está visível. Em 320x568, metade de Vava'u (Tonga) fica sob o mini-mapa.
- **Arquivos:** `src/components/mapaGeometria.ts`, testes, docs.
- **Verificação:** todas as etapas do `npm run check` (522 testes); fotos em 360, 411, 768 (Tonga) e 1280 px (Granada); toque em cada região marca a certa. Não testado num celular de verdade.
- **Commit:** "Tonga e Granada maiores e descobertas".

### Rodada 470 — São Tomé e Príncipe maior, versão 0.115.0

- **O que mudou:** a ilha do Príncipe, 140 km a nordeste, foi para um quadro à parte. São Tomé abre quase três vezes maior no celular em pé, e o mini-mapa não cobre mais a ilha.
- **Arquivos:** `src/components/mapaGeometria.ts`, testes, `package.json`, docs.
- **Verificação:** todas as etapas do `npm run check` (522 testes); fotos de São Tomé em 360, 411 e 1280 px; APK com versão 0.115.0 (código 162) e certificado igual ao do site; exe aberto de verdade, mapa da América do Sul com relevo e placa de vídeo, sem processo sobrando. APK não instalado num celular.
- **Commit:** "São Tomé e Príncipe maior, versão 0.115.0".

### Rodada 471 — Conferência em mais telas e régua fora do Sri Lanka

- **O que mudou:** a régua de distância cobria mais de um terço de uma região no norte do Sri Lanka (Yāpanaya) em 360x640; agora ela sai ao abrir e volta ao aproximar. A regra que já existia ganhou 8 px de folga. Em 360x640, ela não some em nenhum outro país além dos dois de antes (Bahamas e Sérvia).
- **Robô:** `varredura.mjs` com várias telas media antes de o mapa parar de se ajustar e dava alarme falso no tablet e no computador. Agora espera o mapa parar. Ele não enxerga ilhas de 2 px: San Andrés (Colômbia) em 320 px aparece como coberta, mas está visível abaixo da régua.
- **Varredura (mapas de estados dos cinco continentes):** modo Digitar em 360x640 e 411x870, modo Clicar em 320x568, 768x1024 e 1280x720. No Digitar, só Bornholm (fora da tela por escolha). No tablet e no computador, só Bornholm e Hawar (Bahrein), também por escolha. Em 320x568 restam coberturas parciais em 13 países, quase todas dos botões de zoom, e as ilhas Chatham (Nova Zelândia) somem atrás da pergunta quando o nome pedido ocupa duas linhas.
- **Arquivos:** `src/components/GeoMap.tsx`, `ferramentas/varredura.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check` (522 testes); fotos do Sri Lanka em 360 e 411 px; toque nas duas ilhas de São Tomé e Príncipe (rodada 470) marca a certa. Não testado num celular de verdade.
- **Commit:** "Régua não cobre o norte do Sri Lanka".

### Rodada 472 — Modo domínio abre sem paradas grandes

Tudo medido 4x mais lento, pior quadro ao abrir.

- **Lista de cidades de um país:** o mapa era calculado de uma vez ao tocar no país. Agora o título aparece antes e a conta vai em pedaços, um por quadro (`ComMapaPronto`, `umPorQuadro`). Espanha: de 169–191 para 57–71 ms; Estados Unidos: de 88–111 para 46–52 ms; Índia: de 274–295 para 90–99 ms. O mapa aparece no mesmo tempo de antes. Na volta, abre direto.
- **Listas de países e de estados:** os botões entram de 12 em 12, um grupo por quadro (`AosPoucos`). Domínio da Ásia: de 63–72 para 39–49 ms, e a primeira abertura da sessão de 130 para 88 ms. A lista completa chega cerca de 0,1 s depois do que antes.
- **Tentado e desfeito:** não montar as formas do svg quando a placa de vídeo já funcionou. Ganho de 5 a 10 ms, código demais.
- **Medir:** um robô que conta quadros com `requestAnimationFrame` não deixa sobrar folga, e o medidor de FPS do jogo também não: `comTelaParada` só anda depois de 4 s nesses casos. Para o que a pessoa já pediu, usar `umPorQuadro`.
- **Arquivos:** `src/components/AosPoucos.tsx`, `folga.ts`, `GeoMap.tsx`, `src/dominio/DominioAmerica.tsx`, testes, docs.
- **Verificação:** todas as etapas do `npm run check` (524 testes); fotos do Domínio da Ásia, da Espanha e dos Estados Unidos idênticas às de antes; ida e volta e o filtro "Só o que falta" conferidos. Não testado num celular de verdade.
- **Commit:** "Modo domínio abre sem paradas grandes".

### Rodada 473 — Buscar e Modo estudo abrem com paradas menores

Tudo medido 4x mais lento, pior quadro ao abrir.

- **Todo mapa de tela cheia:** se não foi preparado antes, é calculado em pedaços, um por quadro, com a tela nova já aparecendo. Os quizzes abertos pelo Buscar caíram de 86–119 para 46 ms ou menos (o "Mundo inteiro" segue em 73).
- **Mapas que abrem aproximados:** no toque, as formas do svg ficam no contorno leve enquanto a placa de vídeo não fica pronta; antes entrava o detalhado de todos os vizinhos por cerca de 0,1 s. Se a placa falha, o detalhado volta. África Meridional (estudo): de 99 para 47 ms.
- **Modo estudo:** os cartões de países entram de 12 em 12. América Central de 101 para 84 ms, Europa Meridional de 116 para 67. As outras mudaram pouco e ficam entre 45 e 85.
- **Mapa preparado:** só conta como pronto com os contornos calculados, e não só medido.
- **Robô novo:** `paradas.mjs` percorre os botões sozinho e lista as telas com parada acima de 45 ms.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/estudo/Estudo.tsx`, `ferramentas/paradas.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check` (524 testes); fotos de África Meridional, América Central e um quiz do Buscar, com e sem placa de vídeo, iguais às de antes, fora 238 pontos quase da mesma cor na emenda dos vizinhos (Buscar, sem placa). Não testado num celular de verdade.
- **Commit:** "Buscar e estudo abrem com paradas menores".

### Rodada 474 — Oceanos e rios abrem com paradas menores

Tudo medido 4x mais lento, pior quadro.

- **Quizzes de lugares (oceanos, rios, lagos, penínsulas...):** as opções das dez perguntas eram escolhidas todas no toque que abre o quiz, medindo cada rio e mar. Agora as de cada pergunta são escolhidas só quando ela vem, e as da seguinte são preparadas na folga, com o mapa. Os botões entram um quadro depois do título. Oceanos: de 101 para 51–59 ms; Rios: de 64 para 39.
- **Fim de jogo medido pela primeira vez:** Alemanha, América do Sul e África (55 países) não perdem nenhum quadro na última resposta. Nada a corrigir.
- **"Mais quizzes" medido:** abrir cada tela, em parte da lista (o robô parou no limite de tempo). Acima de 45 ms: oceanos, rios, lagos, penínsulas e as fronteiras com Brasil (68), China (54) e Rússia (48).
- **Robô novo:** `fimdejogo.mjs` responde o quiz todo e mede a última resposta.
- **Arquivos:** `src/extras/Extras.tsx`, `ferramentas/fimdejogo.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; Oceanos, Rios e Lagos jogados até o fim, com quatro opções diferentes e a certa entre elas em toda pergunta, e "Treinar erros" funcionando; "Próxima" no mesmo nível de antes; primeira tela idêntica à anterior nos três. Não testado num celular de verdade.
- **Commit:** "Oceanos e rios abrem com paradas menores".

### Rodada 475 — Relevo nos mapas de pergunta e conferência das linhas

Pedido do usuário: país e ilha em verde liso no realista e fronteiras de grossura diferente, conferindo todas.

- **Mapas de pergunta (rios, montanhas, "Nomear no mapa" e outros de "Mais quizzes"):** no realista eram verde escuro liso com linha branca. Agora têm relevo, com véu verde nos vizinhos e linha escura, como os mapas grandes. O relevo da pergunta seguinte é preparado antes.
- **Linhas desses mapas:** cresciam com a tela; agora têm sempre 0,5 px. O país marcado usa o mesmo contorno (leve ou detalhado) dos vizinhos.
- **Ilhas aumentadas:** mostram o terreno do lugar verdadeiro. Antes o relevo saía do ponto do mar em volta e o traço tinha uma cor só. Nas menores que uns 10 km a imagem não tem terreno: seguem quase lisas (pergunta em `decidir.md`).
- **Conferência das linhas:** robô novo, `grossura.mjs`. Parte da linha com 4 pontos ou mais, em foto 3x: Europa realista 77% na rodada 449, 3% agora; mundo realista 25% e 2%; no clássico, 1 a 2%. O que resta são baías estreitas, ilhas minúsculas e sombras do relevo. Nenhum par de países vizinhos perde a fronteira comum no contorno leve.
- **Aberturas:** os 70 "Mais quizzes" medidos; 7 passam de 45 ms (4x mais lento).
- **Arquivos:** `src/extras/` (`Terra.tsx` novo, `Extras.tsx`), `src/components/` (`mapaGl.ts`, `GeoMap.tsx`, `relevo.ts`), `src/index.css`, `ferramentas/grossura.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; "Nomear no mapa" e "Rios" jogados até o fim no realista, com "Próxima" no mesmo nível de antes; abertura da Oceania e do Caribe no realista igual. Sem placa de vídeo, as ilhas aumentadas continuam como antes. Não testado num celular de verdade.
- **Commit:** "Relevo nos mapas de pergunta e linhas conferidas".

### Rodada 476 — Arquipélagos sem borrão preto e linhas medidas em todos os estados

- **Medição:** `grossura.mjs` percorre continentes inteiros. Os 193 mapas de estados foram medidos no modo clássico, em 411 px: as fronteiras têm a mesma grossura em todos.
- **O que parecia linha grossa:** em 12 países com muitas ilhotas (Canadá, Estados Unidos, Chile, Rússia, Noruega, Austrália...), os contornos escuros se encostavam e viravam um borrão preto. Agora a ilhota com menos de uns 5 px na tela tem o traço na cor da terra, e o contorno escuro volta aos poucos ao aproximar. Furos, o maior pedaço de cada região e os países de ilhas minúsculas não mudam.
- **Números** (parte da linha com 4 pontos ou mais, foto 3x): Canadá 7,8% → 4,2%; Estados Unidos 4,9% → 2,2%; Rússia 4,7% → 1,7%; Austrália 3,5% → 1,9%; Chile 2,5% → 1,7%. O resto são fiordes e baías estreitas do contorno principal.
- **Arquivos:** `src/components/` (`malha.ts`, `malha.test.ts`, `mapaGl.ts`), `ferramentas/grossura.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check` (teste novo para a ilhota); fotos antes e depois de Canadá, Rússia, Chile, Oceania, Caribe e Europa realista; gestos no mundo e no Canadá no mesmo ritmo. Sem placa de vídeo, o contorno das ilhotas continua escuro. Não testado num celular de verdade.
- **Commit:** "Arquipélagos sem borrão preto no mapa".

### Rodada 477 — Ilhotas visíveis nos mapas de pergunta

- **O que mudou:** em "Ilhas do Caribe", "Rios" e nos outros mapas de pergunta com terra em volta, o contorno branco cobria as ilhas menores e o arquipélago virava riscos claros soltos no mar; no realista, o contorno escuro fazia o mesmo. Agora a ilha com menos de 4 unidades do quadro (300 x 220) aparece inteira, sem contorno, na cor da terra ou no tom do relevo. As fronteiras e as ilhas maiores não mudam.
- **Arquivos:** `src/extras/Terra.tsx`, `src/extras/terra.test.tsx`, `src/index.css`, docs.
- **Verificação:** todas as etapas do `npm run check` (teste novo da separação das ilhotas); fotos antes e depois do Caribe nos dois modos, e de Rios depois; abertura medida com o processador 4x mais lento contra a versão da rodada 476. Não testado num celular de verdade.
- **Commit:** "Ilhotas visíveis nos mapas de pergunta".

### Rodada 478 — Costa fiel nos vizinhos dos países médios

- **Medição:** `grossura.mjs` em cinco mapas de cidades, quatro de estudo e cinco de países, no modo clássico: fronteiras com a mesma grossura. A "grossura 3" dos mapas de cidades é a moldura do quadro.
- **O que mudou:** nos mapas de estados e cidades de mais 35 países (Espanha, França, Itália, Reino Unido, Colômbia, Peru, Malásia, Nigéria...), os vizinhos tinham a costa em linhas retas: a Irlanda, a Córsega, Portugal. Agora têm a costa detalhada, como já acontecia em volta dos países de até 10 graus; o limite passou a 20. Os países perto de território disputado seguem como estavam, menos a Espanha, que fica com o Marrocos de sempre.
- **Tamanho:** `vizinhosPerto/` foi de 4,6 para 8,7 MB, em arquivos abertos só com o país. Os 88 que já existiam não mudaram.
- **Arquivos:** `scripts/dados/build-vizinhos-perto.mjs`, `src/data/vizinhosPerto/` (35 novos), `src/dominio/DominioAmerica.tsx` (comentários), docs.
- **Verificação:** todas as etapas do `npm run check`; `fendas.mjs` em 19 países, nenhuma fresta de mar antes nem depois; abertura (Espanha, Malásia, Chade, 4x mais lento) e gestos (Malásia) no mesmo ritmo; fotos de 11 países, quatro deles no realista. Não testado num celular de verdade.
- **Commit:** "Costa fiel nos vizinhos dos países médios".

### Rodada 479 — Costa fiel nos vizinhos dos países grandes

- **O que mudou:** a costa detalhada dos vizinhos passou a valer em mais 56 países, os de até 60 graus (Brasil, México, Suécia, Tailândia, Japão, Turquia...) e os que encostam em território disputado. Antes, a Finlândia vista da Suécia e as ilhas de Mianmar vistas da Tailândia eram linhas retas. Os países de território disputado (`FORA`, no gerador) seguem com o desenho de sempre. Ficam sem o detalhe: Estados Unidos, Canadá, Rússia, China e Índia, os outros de `FORA` e os que cruzam a linha de data.
- **Tamanho:** no build, `vizinhosPerto/` vira TopoJSON em texto, com cada fronteira guardada uma vez. A pasta do app foi de 49,8 para 52,8 MB.
- **Arquivos:** `scripts/dados/build-vizinhos-perto.mjs`, `src/data/vizinhosPerto/` (56 novos), `src/dominio/DominioAmerica.tsx`, `vite.config.ts`, docs.
- **Verificação:** todas as etapas do `npm run check`; `fendas.mjs` em 49 países novos, nenhuma fresta de mar; abertura (Brasil, Cazaquistão, Alemanha, Noruega, 4x mais lento) e gestos (Brasil) no mesmo ritmo; fotos de 8 países, quatro no realista. Não testado num celular de verdade.
- **Commit:** "Costa fiel nos vizinhos dos países grandes".

### Rodada 480 — Versão 0.116.0

- **O que mudou:** APK e exe com as rodadas 471 a 479: relevo e linhas finas nos mapas de pergunta, arquipélagos sem borrão preto, ilhotas visíveis, costa fiel em volta de 179 países e telas que abrem com paradas menores.
- **Arquivos:** `package.json`, `package-lock.json`, `README.md`, `android/app/build.gradle`, docs.
- **Verificação:** todas as etapas do `npm run check`; Suécia e Cuba (clássico), América do Sul e Oceania (realista) jogados até o fim, 4x mais lento, sem perder quadros; versão e certificado do APK conferidos; exe aberto. Não testado num celular de verdade.
- **Commit:** "Versão 0.116.0: linhas iguais, ilhas visíveis e costa fiel em volta de 179 países".
