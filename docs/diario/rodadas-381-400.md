# Diário: rodadas 381 a 400

### Rodada 381 — Botões fora do mapa nos quizzes de membros e fronteiras

- **O que mudou:** no celular em pé, os botões de zoom de "Membros da União Europeia", "Países com fronteira com…" e parecidos ficam embaixo do mapa. Em 320 × 568 eles cobriam Malta e Chipre inteiros. O mapa encolhe um pouco quando o título tem três linhas, para os botões não passarem da borda.
- **Também:** o número do atalho de teclado nas respostas some em janela com menos de 480 px; o espaço dele partia "Mediterrâneo" no meio.
- **Arquivos:** `src/perguntas/Perguntas.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (467 testes). Medidos os quizzes de países por região e os de membros e fronteiras em 320, 360 e 768 de largura; fotos em 320, 360 e 1366. Não testado num celular de verdade.
- **Commit:** "Botões de zoom fora do mapa nos quizzes de membros".

### Rodada 382 — "Nomear no mapa" mostra onde ficam as ilhas da Oceania

- **O que mudou:** Fiji, Samoa, Tonga, Palau, Nauru, Tuvalu, Vanuatu, Ilhas Marshall, Salomão e Micronésia apareciam quase só com mar em volta, sem nada para se orientar. O quadro abriu até aparecer a Austrália, a Nova Guiné ou a Nova Zelândia. A Nova Zelândia saía com uns 12 pixels, porque as ilhotas distantes entravam na conta; agora as duas ilhas grandes enchem o quadro.
- **Fluidez:** nos mapas abertos, os vizinhos usam o contorno leve que os outros mapinhas já usavam. No computador, o desenho da Rússia foi de 53 para 23 ms e o do Brasil, de 40 para 14 ms.
- **Medido e deixado como estava:** 636 lugares (rios, lagos, mares, montanhas, ilhas) e 239 países e territórios. Fora os oceanos, nenhum lugar sai do quadro. As ilhas do Caribe são pequenas, mas o círculo as marca e as ilhas maiores em volta orientam.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/pertoDoQuadro.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (468 testes, um novo). Desenhos comparados antes e depois. Não testado num celular de verdade.
- **Commit:** "Ilhas da Oceania com vizinhança no Nomear no mapa".

### Rodada 383 — O mapa do estudo abre com menos travada

- **O que mudou:** no modo estudo, a lista de regiões de um continente já vai calculando os mapas delas, um de cada vez. A travada ao abrir a região caiu de 362 a 418 ms para 70 a 115 ms (6 vezes mais lento). Em troca, há uma de 155 a 200 ms na lista, enquanto a pessoa lê.
- **Mapinhas das perguntas:** os países do fundo são um desenho só (eram até 239 peças), e as ilhas do Caribe e do Pacífico só entram quando estão perto. O ganho medido é pequeno e varia com a pergunta sorteada.
- **Deixado como estava:** o mapa da pergunta seguinte leva até uns 150 ms para ser preparado, mas isso acontece durante a leitura; o toque responde em cerca de 20 ms.
- **Arquivos:** `src/estudo/Estudo.tsx`, `src/components/GeoMap.tsx`, `src/components/adiantarMapa.test.tsx`, `src/extras/Extras.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram; com o teste novo, são 469. Fotos em 360 × 740. Não testado num celular de verdade.
- **Commit:** "Mapa do estudo adiantado na lista de regiões".

### Rodada 384 — Modo domínio abre com menos travada

- **O que mudou:** a lista de continentes do Modo domínio (e de "Estados") já vai calculando os mapas deles, um de cada vez. Com o celular 6 vezes mais lento e cerca de 1,5 s na lista, a travada ao abrir caiu de 514 para 128 ms na América e de 408 para 83 ms na Europa. Oceania foi de 369 para 259 e Ásia, de 543 para 387, porque são as últimas da fila.
- **Cálculo mais barato:** o centro de cada país fica guardado, e os países do fundo são medidos aos poucos. O pedaço grande do cálculo caiu de 750 para 231 ms, somando os cinco mapas. Nos quizzes, a travada depois de escolher o continente caiu de 256 para 91 ms (Ásia) e de 176 para 73 (Europa).
- **Custo:** a lista de continentes tem agora travadas curtas, de até 125 ms, enquanto a pessoa lê.
- **Arquivos:** `src/dominio/mapaDoDominio.ts` (novo), `src/dominio/DominioAmerica.tsx`, `src/App.tsx`, `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts`, `src/estudo/Estudo.tsx`, `src/telas.test.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (469 testes). As fotos de América, Europa e Oceania ficaram idênticas às de antes. Não testado num celular de verdade.
- **Commit:** "Mapas do domínio adiantados na lista de continentes".

### Rodada 385 — O contorno dos países mostra as ilhas próximas

- **O que mudou:** no quiz "Contorno do país", toda parte com menos de 10% da maior sumia. Agora as partes próximas aparecem: Tasmânia, Sardenha, Creta, Shikoku, Irlanda do Norte, Naquichevão, as ilhas do norte do Canadá, e muito mais ilhas na Indonésia, nas Maldivas e em Kiribati. As distantes continuam fora (Guiana Francesa, Svalbard, Alasca, Havaí).
- **Limite:** Bioko (Guiné Equatorial) e Tobago ficam longe da parte maior e continuam fora.
- **Fluidez:** desenhar o Canadá passou de 12 para 25 ms no computador. Em troca, o contorno é desenhado uma vez só por pergunta; antes, tocar na resposta desenhava de novo.
- **Arquivos:** `src/perguntas/Contorno.tsx`, `src/perguntas/contorno.test.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (470 testes). Os contornos de 198 países foram vistos antes e depois; foto da tela em 360 × 640. Não testado num celular de verdade.
- **Commit:** "Contorno dos países com as ilhas próximas".

### Rodada 386 — Mapas do Modo domínio enchem o quadro

- **O que mudou:** nas listas de países do Modo domínio e de "Estados", os mapas da África, da Ásia e da Oceania abriam do polo Norte ao Sul, e o continente ocupava só uma parte. Agora abrem na faixa do próprio continente, como a Europa já fazia. A América continua inteira, para não cortar o norte do Canadá.
- **Por dentro:** a conta da faixa, que era só do estudo, foi para `mapaGeometria.ts` e serve aos dois.
- **Arquivos:** `src/dominio/mapaDoDominio.ts`, `src/dominio/DominioAmerica.tsx`, `src/components/mapaGeometria.ts`, `src/estudo/Estudo.tsx`, `src/estudo/faixaDaRegiao.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (470 testes). Em 320, 360 e 768 de largura, nenhum país das quatro listas abre fora do quadro. Os mapas do estudo da América foram vistos em 320 e estavam bons. Tempo de abertura igual ao da rodada 384. Não testado num celular de verdade.
- **Commit:** "Mapas do Modo domínio enchem o quadro".

### Rodada 387 — Mapa de continente não roda mais até os outros continentes

- **O que mudou:** nos mapas de continente (domínio, estudo e quizzes), arrastar para o lado levava até a outra ponta do mundo. Agora o mapa fica parado se tudo coube na tela; se um país do quiz ficou fora, anda só até ele. Aproximando, dá para mover à vontade dentro desse limite.
- **Por quê:** pedido do usuário de 2026-12-16 que não estava sendo cumprido. Ele e o pedido dos polos (2026-12-15) foram para `decisoes.md`.
- **Também:** no estudo, o nome de uma ilha colado em outro ("Yos Sudarso" e "Nova Guiné") some e volta ao aproximar.
- **Arquivos:** `src/components/GeoMap.tsx`, `mapaGeometria.ts`, `mapaGeometria.test.ts` e `rotulos.ts` (todos em `src/components/`), `docs/usuario/decisoes.md`, `docs/mapas/regras.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (471 testes). No domínio (360 × 740), América, Ásia e Oceania ficam paradas, a África anda um pouco e a Europa vai até a Rússia. Em cinco quizzes, no celular e no computador, todo país continua ao alcance; os mais largos que a tela ou com território distante (Rússia, França, Holanda, Estados Unidos) não cabem inteiros. As 18 regiões do estudo fora da América foram vistas em 320 de largura. O robô de mar falso parou no limite de tempo antes da Europa no computador. Não testado num celular de verdade.
- **Commit:** "Mapa de continente não roda até os outros continentes".

### Rodada 388 — O dedo sobre o mapa rola a página

- **O que mudou:** no Modo domínio e no estudo, deslizar o dedo para cima ou para baixo sobre o mapa não fazia nada, e ele ocupa cerca de 60% da tela do celular. Agora a página rola até a lista. Com o mapa aproximado, o dedo volta a mover o mapa. Para os lados, pinça, segurar e toque continuam como antes.
- **Também:** puxar a tela para baixo no topo não recarrega mais o app (`overscroll-behavior-y`, em `index.css`).
- **Arquivos:** `src/components/GeoMap.tsx`, `src/index.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (471 testes). Com o dedo simulado em 360 × 640, a página passou de 0 para 185 a 382 pixels na África, na América e na Europa Ocidental. Pinça, arraste lateral, segurar, toque num país e quiz de membros testados. O "puxar para recarregar" não dá para simular, e nada foi testado num celular de verdade.
- **Pendência da 387:** mar falso na Europa no computador conferido, nenhum.
- **Pausa ao abrir:** com 1,5 s na lista e o celular 6 vezes mais lento, Ásia 371 e Oceania 256 milésimos de segundo. Não mexi: diminui quando a pessoa demora mais para escolher.
- **Commit:** "O dedo sobre o mapa rola a página".

### Rodada 389 — Digitar com o teclado aberto: mapa 20% mais alto

- **O que mudou:** no modo Digitar, com o teclado do celular aberto, a caixa de escrever e os botões "Enviar" e "Desistir" ficavam em duas linhas. Agora cabem numa só, e a área do mapa passou de cerca de 243 para 295 pixels de altura (tela de 360 × 400). Com o teclado fechado, nada muda.
- **Pendência resolvida:** aproximar com dois dedos com o teclado aberto funciona. O mapa aproxima, arrasta, vai até o país escrito, mantém o lugar ao fechar o teclado e volta ao tamanho inicial.
- **Limite:** a caixa ficou mais estreita (181 pixels em português, 135 com os botões em francês). Um nome comprido rola dentro dela.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (471 testes). Fotos em 320 × 320, 360 × 400, 412 × 450 e deitado (740 × 360), e em dois quizzes de um país (Portugal e Suécia). O teclado foi simulado encolhendo a tela; não testado num celular de verdade.
- **Commit:** "Digitar com o teclado aberto: mapa mais alto".

### Rodada 390 — Versão 0.109.10, APK e exe

- **O que mudou:** a versão 0.109.10 junta as rodadas 381 a 389: ilhas próximas nos contornos, mapas do domínio maiores, mapa de continente que não roda o mundo, página que rola com o dedo sobre o mapa e mais mapa com o teclado aberto.
- **Arquivos:** os que guardam o número da versão e `docs/`.
- **Verificação:** todas as etapas do `npm run check` passaram (471 testes). O APK tem a versão 0.109.10 (código 148) e a assinatura certa; o exe abriu e entrou num quiz. O APK não foi instalado num celular.
- **Publicação:** o site continua na 0.109.8. O APK é uma janela para o site: as melhorias só chegam ao celular quando o site for publicado.
- **Commit:** "Versão 0.109.10, APK e exe".

### Rodada 391 — No fim do quiz, o mapa se aproxima dos países

- **O que mudou:** nos quizzes de continente, o cartão do fim (ou a lista de faltantes, no Digitar) ocupava metade da tela e o mapa encolhia para mostrar de polo a polo: os erros marcados quase sumiam. Agora ele se aproxima dos países do quiz. No celular, a Oceania ficou 1,8 vez maior e a África, 1,3; no computador, 2,3 e 1,7. A Ásia e a Europa mudam pouco, porque já enchiam a largura.
- **O que não muda:** a abertura e o jogo continuam de polo a polo; "Jogar de novo" volta ao enquadramento exato da abertura; no fim, afastar ainda vai até os polos.
- **Medido sem mudar nada:** arrastar e aproximar com dois dedos, num celular simulado 6 vezes mais lento, fica em 60 quadros por segundo na Europa, na Ásia e no mundo. A maior pausa foi de 0,2 s, ao afastar a Ásia de uma vez.
- **Arquivos:** `src/components/GeoMap.tsx` (`noFim`), `src/components/mapaGeometria.ts` (`caberNaFaixa`) e o teste.
- **Verificação:** todas as etapas do `npm run check` passaram (472 testes). Cinco continentes jogados até o fim em 360 × 740, 768 × 1024, 1366 × 768 e deitado (740 × 360), e o Digitar em 360 × 740. O cartão não cobre nenhum país que antes aparecia, fora ilhas distantes da África do Sul. Não testado num celular de verdade.
- **Commit:** "Fim do quiz: o mapa se aproxima dos países".

### Rodada 392 — No fim do quiz, a nota de fronteira sai de cima do mapa

- **O que mudou:** no fim dos quizzes de continente e de sub-região, a nota do último país (por exemplo, "Kosovo") continuava flutuando sobre o mapa: cobria a Islândia e tirava altura do enquadramento novo. Agora ela vai para dentro do cartão do resultado, no Clicar e no Digitar, como já era nos quizzes de um país. Durante o jogo, nada muda.
- **Efeito:** com a nota na tela, a Europa Ocidental no celular terminava com zoom 1,88 e agora termina com 2,13 (13% maior).
- **Alarme falso da rodada 391:** o nome "Iêmen" cortado na borda era do robô, que acabava o quiz antes de o nome do erro sumir. O jogo já empurra os nomes para dentro da tela. Saiu das pendências.
- **Conferido sem mudar:** o fim de seis quizzes de divisões (Brasil, Chile, Portugal, Noruega, Japão e Estados Unidos) e do mundo. As divisões já enchem o espaço.
- **Arquivos:** `src/game/ClickGame.tsx`, `src/game/TypeGame.tsx`, `src/game/JogoTela.css`, `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (472 testes). Seis sub-regiões jogadas até o fim em 360 × 740; parte delas também em 1366 × 768 e deitado (740 × 360). Digitar conferido em 360 × 740. Não testado num celular de verdade.
- **Commit:** "Fim do quiz: nota de fronteira dentro do cartão".

### Rodada 393 — "Mapa realista" entra mais cedo e sem travar

- **O que mudou:** com o "Mapa realista" ligado, o mapa parava por até 0,4 s no momento em que o relevo aparecia. Agora a maior pausa é de 0,09 s. O relevo também aparece antes: de 2,2 a 2,7 s para 1,5 a 2,2 s (celular simulado, 6 vezes mais lento).
- **Como:** a imagem da Terra é lida enquanto a pessoa escolhe o modo, e os contornos que recortam o relevo são calculados aos poucos. Com o ajuste desligado, nada muda.
- **Suspeita descartada:** o relevo não pesa ao arrastar nem ao aproximar. Quadros e pintura ficam quase iguais com ele ligado ou desligado, na Europa e no mundo.
- **Conferido sem mudar:** acertar, errar, terminar e recomeçar respondem em 16 a 78 ms na Europa, na Ásia e na Noruega.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/relevo.ts`, robô novo `ferramentas/gestos.mjs`.
- **Verificação:** todas as etapas do `npm run check` passaram (472 testes). Fotos do relevo no mundo, na Ásia e na Noruega em 360 × 740. Não testado num celular de verdade.
- **Commit:** "Mapa realista: relevo entra mais cedo e sem travar".

### Rodada 394 — Ilhas nítidas no mapa-múndi e verdes no "Mapa realista"

- **Filipinas:** no mapa-múndi, elas eram tratadas como país de ilhas minúsculas, e o traço grosso juntava tudo numa mancha verde. Agora as ilhas aparecem separadas. Entre os países do mundo e 13 mapas de estados com ilhas conferidos, só elas e uma província de Vanuatu mudaram.
- **"Mapa realista":** ilhas pequenas (Vanuatu, Fiji, ilhas gregas) e o litoral saíam azuis, da cor do mar, e quase sumiam. A imagem da Terra tem pontos de 10 km, misturados com água. Agora a cor da terra se estende por baixo do mar, que o app já recorta pelo contorno.
- **Efeito extra:** a imagem caiu de 1.150 para 639 KB.
- **Limite:** em ilha menor que 10 km, a cor vem da terra vizinha, não do próprio lugar. Está anotado em `DATA_SOURCES.md`.
- **Arquivos:** `src/components/mapaGeometria.ts` (`ilhasMinusculas`) e o teste; `src/assets/relevo.jpg`; script novo `scripts/dados/estender-terra-relevo.mjs`.
- **Verificação:** todas as etapas do `npm run check` passaram (472 testes). Fotos em 360 × 740 do mundo, Filipinas, Vanuatu, Fiji, Grécia, Japão e Noruega. Não testado num celular de verdade.
- **Commit:** "Ilhas nítidas no mapa-múndi e no Mapa realista".

### Rodada 395 — Afastar o mapa com dois dedos, com pausa menor

- **O que mudou:** depois de aproximar bastante e afastar de uma vez, o mapa parava um instante ao soltar os dedos. O contorno detalhado continuava sendo pintado durante todo o gesto. Agora o contorno leve entra assim que o mapa encolhe.
- **Pausa ao soltar (celular simulado, 6 vezes mais lento):** Ásia, de cerca de 145 para 60 ms; Noruega, de 110 para 41; mundo, de 61 para 46; África, de 55 para 46. Europa igual.
- **Durante o gesto:** só a Ásia melhorou (maior pausa de cerca de 214 para 170 ms). Nos outros, igual.
- **Tentativa desfeita:** forçar a troca no mesmo quadro; o ganho se confundiu com a variação da medida.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (472 testes). O contorno detalhado volta ao aproximar de novo. Não testado num celular de verdade.
- **Commit:** "Afastar o mapa: contorno leve entra no meio do gesto".

### Rodada 396 — Quiz aberto pela busca aparece quase na hora

- **O que mudou:** em Buscar, tocar num resultado abre o quiz direto, e o mapa era calculado só nessa hora. Agora o mundo e os continentes ficam prontos enquanto a pessoa lê a lista; com texto digitado, ficam prontos até 6 dos resultados.
- **Tempo até o mapa aparecer (celular simulado, 6 vezes mais lento):** mundo, de 0,55 para 0,06 s; África, de 0,41 para 0,06 s; América do Norte buscada por "cana", de 0,39 para 0,06 s.
- **Limite:** vale para quem fica alguns segundos na lista. Quem toca em 0,8 s espera quase como antes (0,33 s). Sub-regiões sem texto digitado não são preparadas: só 6 mapas ficam guardados.
- **Custo:** uma pausa de 0,1 a 0,2 s durante a leitura, só depois de 0,6 s sem escrever. Digitar continua sem pausa.
- **Robô novo:** `passeio.mjs` aperta os botões sozinho e lista os lentos. Em cerca de 215 toques, passaram de 0,2 s: resultado de Buscar, "Ponto de vista do mapa", Caribe no estudo, Mundo inteiro e, numa das vezes, abrir o Modo estudo.
- **Conferido e deixado como está:** Digitar no tablet em pé, em 49 países da Ásia. Ficam sob os botões de zoom a ponta de Hokkaido e 42% de uma província da Coreia do Norte; 13% de uma divisão do Bahrein abre fora da tela. Mudar os botões de lugar encolheria todos os países altos.
- **Arquivos:** `src/App.tsx`, `src/pesquisa/Pesquisa.tsx`, teste novo `src/pesquisa/adiantar.test.tsx`, `ferramentas/passeio.mjs`.
- **Verificação:** todas as etapas do `npm run check` passaram (473 testes). Não testado num celular de verdade.
- **Commit:** "Buscar: mapas prontos enquanto a pessoa lê a lista".

### Rodada 397 — Mapas abrem com pausa menor

- **O que mudou:** ao desenhar cada país, o jogo procurava se ele cruza a emenda do mapa (onde o desenho dá a volta no globo). É uma conta cara, e quase nenhum país cruza. Agora ela é pulada nesses casos. Além disso, os limites e o centro de cada país são medidos aos poucos, com o jogo parado.
- **Maior pausa ao abrir (celular simulado, 6 vezes mais lento):** "Países com fronteira com a China", de cerca de 0,49 para 0,37 s; "Membros da OPEP", de 0,48 para 0,30 s; África pela busca, de 0,29 para 0,19 s; estados da Suíça, de 0,18 para 0,13 s; Malásia, de 0,15 para 0,11 s. Mundo inteiro igual (cerca de 0,17 s). Modo estudo, sem ganho claro.
- **O desenho não mudou:** teste novo compara todos os países em cinco centros, letra por letra. Em 10 mapas abertos no navegador, os contornos, o tamanho e o zoom de abertura saíram idênticos aos de antes.
- **Arquivos:** `src/components/mapaGeometria.ts` (`semCorte`, `caixaDaParte`), `src/components/GeoMap.tsx` (`adiantarPaises`), `src/App.tsx`, teste novo `src/components/semCorte.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (474 testes). Não testado num celular de verdade.
- **Commit:** "Mapas abrem mais rápido: sem procurar o corte à toa".

### Versão 0.109.11 — publicada no site

- **O que mudou:** leva ao público as rodadas 377 a 397. O usuário autorizou na conversa em 2026-12-25.
- **Arquivos:** os que guardam o número da versão e `docs/`.
- **Verificação:** todas as etapas do `npm run check` passaram (474 testes). Não testado num celular de verdade.
- **Commit:** "Versão 0.109.11".

### Rodada 398 — Quizzes de membros e de fronteiras abrem quase na hora

- **O que mudou:** em "Mais quizzes", os oito mapas de "Membros da…" e "Países com fronteira com…" ficam prontos enquanto a pessoa lê a lista. Eram os que mais travavam ao abrir.
- **Tempo até o mapa aparecer (celular simulado, 6 vezes mais lento):** China, de 0,32 para 0,06 s; OPEP, de 0,40 para 0,07 s.
- **Limite:** leva cerca de 4 s para preparar todos. Com 2 s na lista, a China ainda leva 0,28 s.
- **Custo:** enquanto prepara, a lista tem até cinco pausas de 0,06 a 0,12 s.
- **Memória:** o jogo guarda os últimos 8 mapas prontos; antes eram 6.
- **Arquivos:** `src/extras/Extras.tsx`, `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (474 testes). Não testado num celular de verdade. Fora do site: a 0.109.11 saiu antes.
- **Commit:** "Membros e fronteiras: mapas prontos na lista".

### Rodada 399 — O app abre um pouco mais rápido

- **O que mudou:**
  - A tela inicial responde antes: cerca de 0,65 s, contra 0,75 s (celular simulado, 6 vezes mais lento, 10 aberturas de cada). O desenho do globo já vem pronto no app.
  - Depois do botão "Começar", a lista de mapas aparece em 0,23 a 0,25 s, contra 0,31 a 0,33 s. A conta que confere os contornos leves ficou mais simples.
  - Contornos leves: quando uma ilhota se deforma, só ela fica com o desenho original. Antes, o país ou estado inteiro perdia a versão leve (62 casos).
  - Samoa e San Marino, aumentados para dar para tocar, tinham o contorno mais fino que o dos vizinhos. Agora é igual.
- **Não melhorou:** o tempo entre "Jogar" e o mapa aparecer, de 0,3 a 0,5 s para quem não espera nada.
- **Correção (rodada 400):** os tempos de abertura acima estão uns 0,4 s altos, por defeito do medidor. A diferença entre antes e depois se confirmou.
- **Tentado e desfeito:** gravar os dados grandes como texto; não abriu mais rápido.
- **Arquivos:** `src/components/GloboDecorativo.tsx`, `src/data/globo.json`, `scripts/dados/build-globo.mjs`, `src/components/simplificar.ts` e o teste, `src/components/GeoMap.tsx`, `ferramentas/pressa.mjs`.
- **Verificação:** todas as etapas do `npm run check` passaram (476 testes). O teste novo confere mais de 3.000 contornos de países e estados. Fotos da tela inicial, do mundo e da Europa. A travada de 2 a 3 s do usuário não apareceu. Não testado num celular de verdade.
- **Commit:** "App abre mais rápido: globo pronto e contornos leves".

### Rodada 400 — O app abre em cerca da metade do tempo (versão 0.109.12)

- **O que mudou (celular simulado, 6 vezes mais lento, contra a rodada 398):**
  - "Começar" responde em 0,13 a 0,27 s; antes, de 0,31 a 0,46 s.
  - A lista de mapas aparece em 0,11 s; antes, de 0,28 a 0,33 s.
  - Do toque no ícone até o mapa-múndi, para quem não espera nada: cerca de 1,05 s; antes, de 1,25 a 1,43 s. Domínio da Ásia: 1,5 s; antes, 2,0 s.
- **Como:**
  - As letras de outros alfabetos (337 KB de tabelas) eram lidas antes da primeira imagem. Agora entram 1,5 s depois, em partes.
  - Os contornos leves dos países vêm prontos no app. Antes, o celular os calculava a cada abertura.
- **Medidor consertado:** os robôs ligavam uma opção que fazia o navegador ler o app inteiro de novo.
- **Arquivos:** `src/main.tsx`, `src/fontes/`, `src/data/geo.ts`, `src/data/paisesLeves.json`, `scripts/dados/build-paises-leves.mjs`, `src/components/simplificar.ts` e o teste, `ferramentas/robo.mjs`, `ferramentas/pressa.mjs`.
- **Verificação:** todas as etapas do `npm run check` passaram (478 testes). Oito escritas conferidas: as letras continuam carregando. Um teste compara os contornos guardados com a conta. Não testado num celular de verdade. Fora do site.
- **APK e exe:** gerados e conferidos (versão, assinatura e um quiz aberto no exe).
- **Commit:** "Versão 0.109.12: o app abre mais rápido".
