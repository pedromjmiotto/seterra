# Rodadas 481 a 500

### Rodada 481 — Ilhotas com a cor do terreno no realista

- **O que mudou:** no mapa realista, a ilha de poucos pontos na tela tinha o traço no verde escuro do país vizinho, sem o relevo por baixo: Bahamas, Pequenas Antilhas, Filipinas e o litoral do Canadá pareciam ilhas sem terreno. Agora o traço usa a cor do relevo daquele lugar, com o tom do país por cima. O modo clássico não muda.
- **Publicação:** a 0.116.0 foi para o site, com o sim do usuário na conversa.
- **Arquivos:** `src/components/mapaGl.ts`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos antes e depois de América do Sul, Ásia, Oceania e Canadá; gestos na Oceania realista no mesmo ritmo. Sem placa de vídeo, continua como antes. Não testado num celular de verdade.
- **Commit:** "Ilhotas com a cor do terreno no realista".

### Rodada 481, segunda parte — Terreno próprio nas ilhas pequenas

- **O que mudou:** a imagem do relevo passou a sair da versão detalhada da Natural Earth, usando só os pontos de terra. Cabo Verde ganhou relevo e a cor seca dele, Barbados a cor própria, e o litoral da Itália, da Islândia e das ilhas do Pacífico perdeu o turquesa do mar misturado. A imagem do app continua com 4096 x 2048 (o celular não gasta mais memória) e foi de 639 para 583 KB.
- **Arquivos:** `src/assets/relevo.jpg`, `scripts/dados/build-relevo.mjs` (no lugar de `build-relevo.ps1` e `estender-terra-relevo.mjs`), `DATA_SOURCES.md`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos de Maldivas, Malta, Cabo Verde, Barbados, Itália, Islândia, Tonga, Oceania e mundo. Atóis menores que uns 2 km seguem com a cor da terra vizinha. Não testado num celular de verdade.
- **Commit:** "Terreno próprio nas ilhas pequenas".

### Rodada 482 — Caixa de sugestões parada: o ntfy.sh não aceita páginas da web

- **O que mudou:** nada no jogo. O formulário, o texto trancado e os scripts foram feitos, mas o teste de envio real falhou, e o trabalho ficou no ramo local `caixa-de-sugestoes`.
- **Por quê:** o ntfy.sh recusa, por regra dele, envios de páginas de outros sites. Um formulário que nunca envia não entra no jogo.
- **Arquivos:** só `docs/`.
- **Verificação:** no ramo separado, 87 testes ligados à mudança passaram; sem internet, o aviso aparece e o texto continua no campo. No `melhorias-noite`, o código é idêntico ao da rodada 481, já conferido; a conferência inteira não foi repetida.
- **Commit:** "Registra a parada da caixa de sugestões".

### Rodada 483 — Montanhas nítidas nos países pequenos e médios

- **O que mudou:** no modo realista, o mapa de um país pequeno ou médio (Jamaica, Fiji, Grécia, Dinamarca, Japão) mostra o relevo na nitidez da fonte, umas cinco vezes maior; antes era um borrão. As cidades ficam num cinza leve de perto, para não virarem mancha. O relevo passou a ir para a placa de vídeo em faixas.
- **Como:** 360 quadrados de 10 graus em `src/assets/relevo/` (6 MB); cada mapa lê no máximo 12, os mais perto do meio da tela, e só se a imagem do mundo não bastar.
- **Arquivos:** `relevoContas.ts` (`quadradosDe`, `corDaFonte`), `relevo.ts`, `relevo.worker.ts`, `mapaGl.ts` (`porRelevo`), `vite.config.ts`, `scripts/dados/build-relevo.mjs`, `DATA_SOURCES.md`.
- **Verificação:** todas as etapas do `npm run check`; teste novo; fotos de 12 países. Celular simulado 4x mais lento, Grécia e França: pior parada ao abrir de 44 para 32 ms (média de quatro); em troca, o relevo entra de 0,15 a 0,2 s depois (0,3 para 0,5 s). O pacote offline cresce de uns 52 para 58 MB. A versão de computador (sem empacotar) abriu a Jamaica com o relevo nítido. Não testado num celular de verdade.
- **Tentado e desfeito:** trocar os contornos invisíveis do mundo por caixas depois que a placa assume; abertura, gestos, resposta e memória ficaram iguais.
- **Commit:** "Relevo nítido nos países pequenos e médios".

### Rodada 484 — Relevo nítido também ao aproximar os mapas grandes

- **O que mudou:** no modo realista, ao aproximar qualquer mapa (Brasil, América do Sul, França, mundo) e parar, o trecho da tela é pintado de novo com o terreno nítido; antes, quanto mais perto, mais borrado. Os Andes e o cerrado aparecem com detalhe.
- **Como:** `nitidoRef` (`GeoMap.tsx`) pede o trecho meio segundo depois de o mapa parar; `pintarRelevo` pinta fora da linha principal; `porNitido` (`mapaGl.ts`) põe por cima do relevo inteiro, com a beirada misturada. De longe, os quadrados nítidos são lidos pela metade, para o terreno não virar chuvisco.
- **Verificação:** todas as etapas do `npm run check`; fotos de antes e depois da América do Sul, Brasil, França e mundo, sem emendas à vista. Gestos na América do Sul, 6x mais lento: iguais (17 no meio, pior 20); depois de soltar, pior quadro de 18 a 20 ms antes e de 19 a 23 agora, perto da variação do teste. O Brasil não coube no tempo do robô de gestos. Sem placa de vídeo, continua o relevo de antes. Não testado num celular de verdade.
- **Tentado e desfeito:** faixas menores ao mandar a imagem à placa; não mudou nada.
- **Commit:** "Relevo nítido ao aproximar".

### Rodada 485 — O terreno nítido aparece mais cedo

- **O que mudou:** no modo realista, depois de aproximar ou arrastar, o trecho da tela fica nítido em 0,5 a 0,9 s, e não mais em 0,9 a 1,3 s (Brasil, celular simulado 4x mais lento).
- **Como:** `nitidoTimer` (`GeoMap.tsx`) pede o trecho 120 ms depois de o mapa parar; antes esperava os 500 ms das formas invisíveis.
- **Conferido também (faltava da 484):** gestos no Brasil, 6x mais lento, 17 ms no meio; fotos da Rússia, Fiji, Noruega e Oceania aproximadas, sem emendas; "Ilhas do Caribe" e "Rios" no mesmo ritmo de antes ao trocar de pergunta, com a primeira abertura até 75 ms mais demorada que antes da rodada 483.
- **Medida:** ao soltar o dedo, versões alternadas, o pior quadro ficou em geral entre 18 e 26 ms nas duas. Um pico de 43 a 49 ms aparece às vezes na primeira pinça, também na versão anterior: fica por investigar.
- **Tentado e desfeito:** guardar os quadrados abertos e mandar a imagem sem compactar à placa; sem ganho claro sobre a espera menor sozinha.
- **Verificação:** todas as etapas do `npm run check`. Não testado num celular de verdade.
- **Commit:** "Terreno nítido aparece mais cedo".

### Versão 0.117.0 (durante a rodada 486)

- **O que mudou:** a pedido do usuário, sai no site, em APK e em exe o que foi feito nas rodadas 481 a 485: terreno novo e nítido em todos os países, de longe e de perto, e cor de terreno nas ilhotas.
- **Fora da versão:** o experimento da rodada 486 (menos lixo e fatias espaçadas na preparação do relevo), ainda em medição: em sessões de 26 s, trouxe limpezas de memória de 50 a 60 ms que a versão atual não mostrou.
- **Verificação:** todas as etapas do `npm run check`. Não testado num celular de verdade. Site, versão e certificado do APK conferidos; exe aberto na América do Sul.
- **Commit:** "Versão 0.117.0: terreno nítido em todos os países, de longe e de perto".

### Rodada 486 — Botão de atualizar que some e menos lixo no relevo

- **O que mudou:** depois de tocar em "Nova versão disponível", o aviso voltava à tela já na versão nova, e o toque parecia não ter funcionado. Agora só aparece se a versão guardada for mesmo outra.
- **O que mudou:** no realista, a preparação do terreno depois de cada gesto cria menos lixo na memória (de 22,5 para 14,3 MB em 10 s de gestos no Brasil).
- **Causa das pausas de 40 a 70 ms:** a limpeza de memória do navegador, que cai em momentos variados.
- **Tentado e desfeito:** não pedir o terreno durante o gesto (`nitidoTimer`) e espaçar as fatias em 8 ms. Em sessões de 30 gestos no Brasil, 6x mais lento, a limpeza grande apareceu em 2 de 4 e em 4 de 4; na versão publicada e na que ficou, em nenhuma de 4. A causa disso não foi achada.
- **Cuidado ao medir:** sessão curta engana; `_w.mjs` (em `capturas/robo/temp/`) grava a sessão inteira.
- **Arquivos:** `src/main.tsx`, `src/components/relevoContas.ts`, docs.
- **Verificação:** todas as etapas do `npm run check`; atualização da 0.116.0 testada antes e depois da correção, e uma versão diferente continua avisando. Não testado num celular de verdade.
- **Commit:** "Botão de atualizar some depois do toque e menos lixo no relevo".

### Rodada 487 — Menu de pausa no quiz e mapa rápido ao voltar para o app

- **O que mudou:** no lugar da seta e do aviso do navegador, um botão ☰ abre a caixa de pausa, com "Voltar ao quiz", "Configurações" e "Sair do quiz" em vermelho. O relógio para. A caixa também abre sozinha para quem sai do app e volta.
- **O que mudou:** se o Android encerrar o app em segundo plano, ele reabre no mesmo quiz, com os mesmos acertos, erros e tempo, em pausa. Antes, voltava ao início e perdia tudo.
- **Por quê:** pedido do usuário, com foto do celular dele marcando 14 FPS depois de voltar para o app.
- **Causa encontrada:** o celular tira a placa de vídeo do app em segundo plano. Quando não a devolvia, o mapa ficava no desenho lento até o fim do quiz. Agora o mapa pede outra.
- **Medido (pinça no Mundo, 6x mais lento, depois de perder a placa):** antes, 59 FPS com parada de 62 ms e sem a placa; agora, 60 FPS, pior quadro de 20 ms, com a placa. Os 14 FPS em si não foram reproduzidos.
- **Arquivos:** `MenuPausa`, `usePausa`, `Chave`, `voltaAndroid`, `GeoMap`, `game/guardada`, `ClickGame`, `TypeGame`, `App`, `DominioAmerica`, os 19 idiomas, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos em 360 px (claro e escuro) e no computador; robô: relógio parado, relevo ligado na pausa, partida reaberta igual, Esc, voltar e sair. Não testado num celular de verdade.
- **Commit:** "Menu de pausa no quiz e mapa rápido ao voltar para o app".

### Rodada 488 — O mapa rápido se recupera sempre

- **O que mudou:** se o celular tirar a placa de vídeo com o jogo aberto, ou se a primeira tentativa de recuperar falhar, o mapa tenta de novo (até 3 vezes). Antes, ficava no desenho lento.
- **O que mudou:** no realista, depois da recuperação, o relevo volta nítido sozinho. Sem isso, ficava borrado até a pessoa mexer no mapa.
- **Medido (robô, Mundo):** perda com o jogo aberto, perda fora do app e duas falhas seguidas: recupera nas três. Aparelho sem placa: para na terceira tentativa. A versão da rodada 487 não se recuperava da perda com o jogo aberto.
- **Conferido também:** quiz de estados reabre em pausa depois de recarregar; pausa em 320 px e com texto grande.
- **Robôs:** `robo.mjs` abre sem partida guardada.
- **Arquivos:** `src/components/GeoMap.tsx`, `ferramentas/robo.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos antes e depois iguais no mesmo zoom. Não testado num celular de verdade.
- **Commit:** "Mapa rápido se recupera sempre que a placa de vídeo se perde".

### Rodada 489 — Reabrir no quiz sem piscar a tela inicial

- **O que mudou:** ao reabrir o app numa partida guardada, a tela inicial piscava por 2 quadros antes do quiz. Agora não aparece.
- **Medido (Mundo, 4x mais lento):** 2 quadros da tela inicial antes, nenhum depois, em 3 aberturas de cada versão. A pausa aparece em 0,2 a 0,3 s e o mapa em 0,4 a 0,5 s.
- **Conferido, sem mudança:** sair do app com o dedo no mapa, com e sem o aviso de dedo solto: 60 FPS na volta. Só o `GeoMap` usa a placa de vídeo; globos e mini-mapa são SVG.
- **Estudado e não feito:** abrir os contornos dos países só ao usar (motivo em `docs/pendencias/fazer.md`).
- **Arquivos:** `src/App.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`; voltar do celular abre a pausa depois de reabrir. Não testado num celular de verdade.
- **Commit:** "Reabrir no quiz sem piscar a tela inicial".

### Rodada 490 — Versão 0.118.0: menu de pausa, em APK e exe

- **O que mudou:** a versão junta as rodadas 486 a 489: menu de pausa no quiz, partida que reabre onde parou, mapa rápido de volta ao retornar ao app e botão de atualizar que some depois do toque.
- **Publicação:** só APK e exe. O site continua na 0.117.0, à espera do sim do usuário; como o APK abre o site, a novidade só aparece nele depois disso.
- **Verificação:** todas as etapas do `npm run check`; versão e certificado do APK conferidos; exe aberto. Não testado num celular de verdade.
- **Commit:** "Versão 0.118.0: menu de pausa e mapa rápido ao voltar para o app".

### Rodada 491 — Configurações em abas, estatísticas com o total de quizzes e lista de nomes

Pedido do usuário em 2026-12-26, comparando com a descrição do Seterra na loja.

- **Configurações:** cinco abas no alto (Jogo, Tela, Mapas, Áudio, Dados) no lugar da lista comprida. Em 360 x 740, nenhuma aba precisa rolar. Voltar de Estatísticas ou Sobre cai na mesma aba.
- **Estatísticas:** três abas (Resumo, Seus quizzes, Conquistas). O resumo mostra "0 de 3.504" quizzes feitos, precisão, tempo jogado, partidas, acertos e quanto falta em cada assunto.
- **Total de quizzes:** sai das mesmas listas que montam as telas (`src/game/catalogo.ts`), então quiz novo entra sozinho. Conta um por assunto e lugar; clicar e digitar são o mesmo quiz, e o quiz de um grupo de estados é treino. São 20 de países, 193 de estados, 174 de capitais, 3.008 de cidades, 39 de bandeiras e 70 de "Mais quizzes".
- **Passam a contar:** bandeiras, capitais por região e "Mais quizzes", que antes não entravam nas estatísticas. Treinar os erros não conta.
- **Corrigido:** o quiz de um grupo de estados era gravado como se fosse o do país inteiro.
- **Tempo jogado:** somado a partir desta versão; o de antes não era guardado.
- **Conquistas:** de 12 para 62, em lista completa, com barra de quanto falta.
- **Começo do quiz:** três nomes e "•••"; o toque abre a lista inteira, em letra menor e mais clara. Vale em países, estados, cidades e bandeiras.
- **Arquivos:** `src/game/{catalogo,rodada,estatisticas,tempo}.ts`, `src/components/{Abas,ListaItens,IconesInicio}.tsx`, `src/estatisticas/`, `src/extras/`, `src/perguntas/Perguntas.tsx`, `src/dominio/DominioAmerica.tsx`, `src/App.tsx`, 19 idiomas.
- **Verificação:** todas as etapas do `npm run check`, com testes novos da contagem; fotos em 360 e 320 px e no computador, em 5 idiomas, tema escuro e texto grande. Traduções escritas pelo modelo, sem revisão de falante. Não testado num celular de verdade.
- **Commit:** "Configurações em abas, total de quizzes nas estatísticas e lista de nomes no começo".

### Rodada 492 — Estatísticas rápidas com muitos quizzes jogados

- **O que mudou:** a aba "Seus quizzes" abre em 0,02 s, contra 0,14 s antes; a de conquistas, em 0,03 s, contra 0,06 s. As listas são montadas aos poucos, e a de quizzes só com a aba aberta.
- **Medido (4x mais lento, 300 quizzes jogados, 2 vezes):** trocar de aba nas configurações leva 0,01 s; abrir a lista de 198 países, 0,014 s, com um quadro de 45 ms em uma das duas vezes; abrir as estatísticas, 0,06 s.
- **Conferido:** as 3.008 cidades do total batem com os arquivos dos países, sem sobra nem falta.
- **Corrigido:** o quiz antigo dos estados dos EUA conta como o de hoje para quem o fez em versão passada.
- **Arquivos:** `src/estatisticas/Estatisticas.tsx`, `src/components/ListaItens.tsx`, `src/game/catalogo.ts`, docs.
- **Verificação:** todas as etapas do `npm run check`. Não testado num celular de verdade.
- **Commit:** "Estatísticas rápidas com muitos quizzes jogados".

### Rodada 493 — Acertos no começo dos quizzes

- **O que mudou:** a lista aberta com muitos nomes é cortada sempre no meio de uma linha. Com 50 cidades e texto grande, o corte caía no fim de uma linha, e a lista parecia completa.
- **O que mudou:** "Sem progresso" não quebra mais entre duas linhas nos botões de cidades, com texto grande.
- **O que mudou:** no computador, a lista de nomes tem a mesma largura dos botões.
- **Conferido, sem mudança:** países, estados, cidades e capitais em 320 px, escuro e com texto grande, e em 1280 x 720; textos da Ajuda continuam certos com as configurações em abas.
- **Arquivos:** `src/components/ListaItens.css`, `src/dominio/DominioAmerica.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos antes e depois. Não testado num celular de verdade.
- **Commit:** "Lista de nomes mostra que continua e botões de cidades sem quebra".

### Rodada 494 — Lista de favoritos

- **O que mudou:** a tela de começo dos quizzes ganhou uma estrela no alto. O quiz marcado aparece em "Favoritos", novo botão da tela inicial; dali ele abre direto, e o voltar traz de volta para a lista.
- **Vale em:** países, continentes, estados de um país, cidades de um estado, bandeiras, capitais por região e "Mais quizzes". O quiz de capitais dos estados abre pela tela do país. Quiz de um grupo de estados não tem estrela.
- **Vai junto na cópia do progresso.** Lista estragada não derruba o app.
- **Medido, sem mudança:** o arrasto logo depois da pinça nos mapas de "Membros" perdia um quadro em cada três no robô (51 de 153), mas zero com o limite de quadros do navegador desligado e zero com a gravação ligada. A causa não está provada; parece do robô, não do jogo.
- **Decidido:** quiz das maiores cidades e placar on-line, que esperam a lista da ONU e a conta da Cloudflare (`planos/PLACAR_ONLINE.md`).
- **Arquivos:** `src/game/favoritos.ts`, `src/components/{Cabecalho,IconesInicio}.tsx`, `src/App.tsx`, `src/dominio/DominioAmerica.tsx`, `src/extras/Extras.tsx`, `src/perguntas/Perguntas.tsx`, `src/game/dominio.ts`, 19 idiomas.
- **Verificação:** todas as etapas do `npm run check`, com teste novo; robô abriu um favorito de cada tipo e voltou; fotos em 360 e 320 px, escuro e com texto grande. Traduções escritas pelo modelo, sem revisão de falante. Não testado num celular de verdade.
- **Commit:** "Lista de favoritos com estrela nos quizzes".

### Rodada 495 — Versão 0.119.0 no site

- **O que mudou:** publicada, com o sim do usuário na conversa, a versão com tudo das rodadas 486 a 494: menu de pausa, partida guardada, configurações em abas, estatísticas com o total de quizzes, 62 conquistas, lista de nomes no começo do quiz e favoritos.
- **Medido (6x mais lento):** favoritos, Começar e a lista de regiões do estudo abrem sem quadro acima de 36 ms. Abrir uma região no Modo estudo ainda para de 100 a 160 ms.
- **Arquivos:** `package.json`, `package-lock.json`, `README.md`, `android/app/build.gradle`, docs.
- **Verificação:** todas as etapas do `npm run check`.
- **Commit:** "Versão 0.119.0: favoritos, configurações em abas e estatísticas completas".

### Rodada 496 — Maiores cidades do mundo, tons de verde e a lista das mais antigas

Três pedidos do usuário em 2026-12-26.

- **Maiores cidades do mundo:** quiz novo no fim da lista de continentes, com 25, 50, 75 ou 100 cidades, clicando ou digitando. Conta nas estatísticas, nos favoritos e na busca. O Digitar aceita o nome em qualquer idioma do jogo.
- **Tons de verde:** cada país tem um tom diferente do vizinho. Antes só os estados tinham, e não havia opção. Vem ligado; a chave é "Um tom de cor para cada país", em Configurações, aba Mapas. Some no mapa realista e nas dificuldades sem fronteiras e sem pistas, onde entregaria os limites.
- **As 100 mais antigas:** lista com a data da última mudança de cada coisa (`docs/pendencias/mais-antigas.md`).
- **Digitar (nº 2, 3 e 4 da lista):** o fim de jogo mostra porcentagem, tempo, encontrados e pontos, como no Clicar. Quem desistia não via nada disso. O corretor do celular não troca mais o que se escreve, e o leitor de tela lê o aviso de erro.
- **Medido:** zero quadros perdidos arrastando e aproximando o mundo com os tons e o quiz das 100 cidades; a conta dos tons do mundo leva 6 ms no computador e é feita na folga.
- **Conferido com robô:** partida inteira de 25 cidades com 100% e recorde salvo; sete toques em cidades depois de dar a volta no mundo, todos certos; fim do Digitar em 360, 320 e 1280 px, no escuro e com texto grande.
- **Arquivos:** `src/maiores/`, `src/data/maioresCidades.json`, `scripts/dados/build-maiores-cidades.mjs`, `src/components/{GeoMap.tsx,GeoMap.css,tons.ts,Sobre.tsx,icones.ts}`, `src/config.ts`, `src/App.tsx`, `src/game/{TypeGame.tsx,TypeGame.css,JogoTela.css,catalogo.ts}`, `src/dominio/`, 19 idiomas, docs.
- **Verificação:** todas as etapas do `npm run check`, com testes novos dos nomes e da ordem das cidades. Traduções escritas pelo modelo, sem revisão de falante. Não testado num celular de verdade.
- **Commit:** "Maiores cidades do mundo, tons de verde em todos os países e fim de jogo do Digitar".

### Rodada 497 — As mais antigas, de 1 a 20

- **Corrigido (nº 11 e 13):** com "Reduzir movimento" ligado nas configurações, o país da resposta revelada ficava verde como os outros, e o quiz só anda quando a pessoa toca nele. Agora fica vermelho, parado.
- **Corrigido (nº 14):** com o app aberto de um dia para o outro, o Desafio diário continuava no dia anterior. Na volta, mostra o de hoje; quem está no meio de um desafio termina antes.
- **Digitar (nº 5):** a barra do alto cabe numa linha em 320 px com texto grande.
- **Campos de escrever (nº 3 e 20):** sem o corretor do celular também nas Perguntas e na revisão de cidades, e o aviso de erro é lido em voz alta.
- **Compartilhar (nº 6):** o aviso de "copiado" some em 4 segundos.
- **Maiores cidades:** os países do fundo têm os mesmos tons de verde, e a dificuldade sem fronteiras não mostra mais as linhas.
- **Retirado (nº 12):** uma cor de mapa que nenhuma tela usava.
- **Vistas, sem mudança:** nº 1, 7, 8, 9, 15, 17, 18 e 19. A 16 virou pergunta em `pendencias/decidir.md`.
- **Medido:** quiz das 100 cidades arrastando e aproximando, zero quadros perdidos.
- **Arquivos:** `src/components/{GeoMap.tsx,GeoMap.css,Compartilhar.tsx}`, `src/diario/Diario.tsx`, `src/game/{typeMode.ts,TypeGame.tsx}`, `src/estudo/Estudo.tsx`, `src/perguntas/Perguntas.tsx`, `src/telas.test.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`, com teste novo da virada do dia; a cor da resposta medida antes e depois com o robô. Não testado num celular de verdade.
- **Commit:** "Resposta visível com menos movimento, Desafio que vira o dia e barra do Digitar numa linha".

### Rodada 498 — Menu de pausa em todos os quizzes

Pedido do usuário em 2026-12-26.

- **O que mudou:** Perguntas, Desafio diário, Mais quizzes, bandeiras de estados e a revisão do estudo têm o mesmo menu de pausa dos mapas, no lugar da seta. Ele abre pelo botão, pelo voltar do Android depois da primeira resposta e sozinho quando a pessoa sai do app. No fim, o botão volta a ser a seta.
- **"O andamento será perdido"** só aparece quando é verdade: no Desafio diário e na revisão, cada resposta já fica guardada.
- **Tempo jogado:** não conta o tempo em pausa.
- **Fora:** o Desafio dentro do Modo estudo, que fica numa tela com seta própria. Se o Android encerrar o app no meio de uma rodada de perguntas, ela não reabre sozinha, como nos mapas.
- **Arquivos:** `src/components/{TelaComPausa,MenuPausa,Cabecalho}.tsx`, `src/components/usePausa.ts`, `src/game/rodada.ts`, `src/perguntas/Perguntas.tsx`, `src/extras/Extras.tsx`, `src/estudo/Estudo.tsx`, `src/App.tsx`, `src/telas.test.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`, com teste novo de uma partida inteira com pausa; fotos em 360 e 320 px, no escuro e com texto grande. Não testado num celular de verdade.
- **Commit:** "Menu de pausa em todos os quizzes".

### Rodada 499 — Primeira abertura com tutorial

Pedido do usuário em 2026-12-26.

- **Antes:** o app abria em português para todo mundo e só perguntava o nome. **Agora:** abre no idioma do aparelho, dá as boas-vindas, deixa trocar o idioma, ensina com um toque no Brasil, mostra os quatro modos e pede o nome. Dá para pular. Quem já joga não vê nada disso.
- **Corrigido:** ao trocar o idioma com o mapa ainda carregando, os nomes do idioma anterior podiam chegar atrasados e ficar. Valia também nas Configurações.
- **Lista das mais antigas:** nº 25 a 29, 31 e 36 a 38 medidos em 360 px claro, 320 px escuro com texto grande e 1280 px. Contraste mínimo de 4,8 e nenhum botão menor que 44 px; sem mudança.
- **Login com o Google:** só o plano, em `docs/planos/LOGIN_GOOGLE.md`. O botão não aparece enquanto não funcionar.
- **Arquivos:** `src/usuarios/BoasVindas.tsx`, `src/usuarios/Usuarios.css`, `src/config.ts`, `src/App.tsx`, `src/i18n/*`, testes, docs.
- **Verificação:** todas as etapas do `npm run check`, com dois testes novos; fotos em 360, 320 e 1280 px. Traduções não revisadas. Não testado num celular de verdade.
- **Commit:** "Primeira abertura com tutorial, no idioma do aparelho".

### Rodada 500 — Estatísticas, caixa do nome e janela do programa

- **Estatísticas:** o tempo jogado de 100 horas em diante mostra só as horas, para não quebrar o cartão. Em "Seus quizzes", cada quiz fica num cartão.
- **Caixa do nome no Clicar:** medida com 1.213 nomes de países de todos os idiomas. Em 320 px, nove ocupavam duas linhas altas e cobriam o mapa; agora cabem numa.
- **Programa do computador:** a janela abria com 800 px de altura e passava da tela em notebook de 768. Agora respeita a tela e pode encolher até 480 px (antes, 900).
- **Versão 0.120.0** gerada em APK e exe, sem publicar no site.
- **Arquivos:** `src/game/tempo.ts` (+teste), `src/game/JogoTela.css`, `src/estatisticas/Estatisticas.css`, `electron/main.ts`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos em 360, 320 e 1280 px. Não testado num celular de verdade.
- **Commit:** "Versão 0.120.0: abertura com tutorial, pausa em todos os quizzes e maiores cidades".

### Rodada 501 — Programa do servidor, ainda sem publicar

- **O que é:** o programa que vai rodar na Cloudflare e guardar o placar on-line, as sugestões e o progresso de quem entrar com o Google. Nada muda no app ainda.
- **Dois aparelhos:** quem grava depois de outro aparelho recebe a versão mais nova para juntar; nenhum apaga o outro.
- **Privacidade:** o banco não guarda e-mail, nome da conta nem endereço de internet.
- **Arquivos:** `servidor/`, `tsconfig.servidor.json`, `tsconfig.json`, `.gitignore`, docs.
- **Verificação:** 7 testes contra um banco de verdade, com credenciais falsas de vários tipos recusadas; fluxo inteiro no simulador da Cloudflare, com 1,4 MB de progresso; todas as etapas do `npm run check`. Não testado com uma credencial verdadeira do Google.
- **Commit:** "Servidor do placar, das sugestões e do progresso, sem publicar".
