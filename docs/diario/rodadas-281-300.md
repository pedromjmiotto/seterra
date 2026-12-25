# Diário: rodadas 281 a 300

### Rodada 281 — Mapas de estados abrem mais rápido

- **O que mudou:** o mapa de estados da Rússia abre em 1,4 s, e não mais em 2,3 s, num celular simulado 6 vezes mais lento que este computador. Os outros mapas de estados usam o mesmo código.
- **Por quê:** o app media cada estado três vezes ao abrir, transformava cada ponto da fronteira em texto para achar os vizinhos e desenhava o mini-mapa com detalhe que não dá para ver. Agora mede uma vez, compara números e usa o contorno leve no mini-mapa.
- **O que ficou de fora:** arrastar e tocar já estavam bons (57 a 60 quadros por segundo, resposta em até 23 ms), então não mexi. Kiribati tem uma região só, e a tela dele fica vazia: já era assim, fica para a próxima rodada.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/tons.ts`, `src/components/MiniMapa.tsx`.
- **Verificação:** comparei com o código antigo nos 195 países: o enquadramento ficou idêntico, e as cores também, menos no Canadá, onde mudou a combinação de tons. Fotos do Canadá, Rússia e França. Todas as etapas do `npm run check` passaram.
- **Commit:** "Mapas de estados abrem mais rápido".

### Rodada 282 — Fim das telas vazias no modo Estados

- **O que mudou:** Kiribati, Mônaco e Saara Ocidental saíram da lista do modo Estados e da porcentagem do continente. Nas cidades (modo domínio) eles continuam.
- **Por quê:** eles têm uma região só, então não existe quiz de estados. A tela deles abria vazia, e os três contavam 0% para sempre: Oceania, Europa e África nunca chegavam a 100% nesse modo.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`, `src/game/dominio.ts`, `src/game/dominio.test.ts`.
- **Verificação:** teste novo da porcentagem; fotos da Oceania nos dois modos e da Europa no modo Estados. Todas as etapas do `npm run check` passaram (430 testes).
- **Commit:** "Fim das telas vazias no modo Estados".

### Rodada 283 — A régua de distância não cobre mais países

- **O que mudou:** nos mapas pequenos, fora da tela cheia, a régua de distância ("2000 km") desceu para baixo do mapa, ao lado dos botões de zoom.
- **Por quê:** no Domínio Europa ela ficava em cima de Portugal e do sul da Espanha.
- **O que ficou de fora:** nos quizzes em tela cheia a régua continua no alto, como estava.
- **Arquivos:** `src/components/GeoMap.css`.
- **Verificação:** fotos da Europa em 360 e 320 px de largura e da América em 360 px. Todas as etapas do `npm run check` passaram (430 testes).
- **Commit:** "Régua de distância embaixo do mapa, sem cobrir países".

### Rodada 284 — Quizzes de cidades mostram todas as cidades

- **O que mudou:** o mapa do quiz de cidades abre com todas as cidades perguntadas na tela. Antes, ele mostrava só a maior ilha ou parte do estado.
- **Por quê:** em 166 estados alguma cidade ficava fora da tela ao abrir. Em Kiribati eram 38 de 42, a milhares de quilômetros da ilha mostrada, e o mapa não deixava chegar até elas: era impossível acertar.
- **Como:** se alguma cidade cai fora do quadro, ele passa a ser as partes do estado mais perto das cidades. Os outros mapas não mudam.
- **O que ficou de fora:** em lugares muito espalhados, como Kiribati e Puducherry, as ilhas ficam pequenas e é preciso aproximar. O mesmo lugar aparece como "Kiribati" e "Quiribati", e "Saara Ocidental" como "Sara Ocidental": fica para outra rodada. Os estados dos EUA usam outro enquadramento e não foram medidos.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/GeoMap.tsx`, `src/components/mapaGeometria.test.ts`.
- **Verificação:** medi todos os estados com 5 e com até 50 cidades (6.164 combinações): nenhuma cidade fora, e 290 enquadramentos mudaram. Teste novo com Kiribati. Fotos de Kiribati (clicar e digitar), Açores, Canárias, Egeu Meridional e Creta. Todas as etapas do `npm run check` passaram (431 testes).
- **Commit:** "Quizzes de cidades mostram todas as cidades".

### Rodada 285 — Estados dos EUA maiores no quiz de cidades

- **O que mudou:** nos quizzes de cidades dos EUA, o estado ocupa a largura do celular. A Califórnia ficou umas duas vezes e meia maior; Flórida, Texas, Alasca e Rhode Island também cresceram.
- **Por quê:** o mapa usava sempre uma caixa deitada, e um estado alto ocupava só um terço da largura, com as cidades amontoadas.
- **O que ficou de fora:** o quiz dos 50 estados continua pequeno por causa do Alasca, como o usuário decidiu.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/mapaGeometria.test.ts`.
- **Verificação:** teste com o Alasca, para Unalaska (nas Aleutas) não sair da tela. Fotos de Califórnia (clicar e digitar), Flórida, Texas, Rhode Island, Alasca, Havaí e do quiz dos 50 estados. Todas as etapas do `npm run check` passaram (431 testes).
- **Commit:** "Estados dos EUA maiores no quiz de cidades".

### Rodada 286 — Kiribati, Saara Ocidental e Mônaco com um nome só

- **O que mudou:** nesses três países, a única região é o país inteiro, e agora ela usa o nome do país nos 19 idiomas. Antes apareciam "Kiribati" e "Quiribati", "Saara Ocidental" e "Sara Ocidental", "Mônaco" e "Monaco-Ville".
- **Por quê:** o nome da região vinha de outra fonte, com outra grafia, e o mesmo lugar parecia dois.
- **O que ficou de fora:** a pesquisa não acha mais a região pelas grafias antigas; acha pelo nome do país.
- **Também:** o limite de tempo de cada teste passou de 5 para 30 segundos no `npm run test`. Com o computador ocupado, testes que levam menos de 1,5 segundo passavam de 5 e falhavam sem defeito nenhum. Foi o que travou a publicação da 0.105.0 no GitHub.
- **Como:** teste da equipe de modelos: o Sonnet programou e o Opus conferiu. A solução saiu igual à que o Opus tinha escrito antes.
- **Arquivos:** `src/data/nomesEstadosAmerica.ts`, `src/data/estadosAmerica.test.ts`, `package.json`.
- **Verificação:** o teste novo falha sem a mudança. Todas as etapas do `npm run check` passaram (432 testes). Não vi na tela.
- **Commit:** "Kiribati, Saara Ocidental e Mônaco com um nome só".

### Rodada 287 — País de uma região só abre direto nas cidades

- **O que mudou:** no Modo domínio, Kiribati, Mônaco e Saara Ocidental abrem direto na escolha da quantidade de cidades. O botão voltar também pula a etapa que saiu.
- **Por quê:** antes havia uma tela no meio com um mapa e um único botão, com o nome do próprio país. Depois da rodada 286, o título seguinte ainda ficaria "Kiribati (Kiribati)".
- **O que ficou de fora:** países com duas ou mais regiões não mudam.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`, `src/telas.test.tsx`.
- **Verificação:** teste novo com Kiribati, ida e volta. Fotos em 360 px de Kiribati, Mônaco e Portugal. Também olhei 7 estados dos EUA no quiz de cidades (Tennessee, Michigan, Maryland, Massachusetts, Idaho, Nova Iorque e Delaware): bem enquadrados. Todas as etapas do `npm run check` passaram (433 testes).
- **Commit:** "País de uma região só abre direto nas cidades".

### Rodada 288 — Quizzes de um país abrem mais rápido

- **O que mudou:** o mapa de estados do Brasil abre uns 20% mais rápido (de 690 para 542 ms numa comparação, de 879 para 694 ms em outra), num celular simulado 6 vezes mais lento que este computador. O mesmo código serve a todos os quizzes de estados e de cidades.
- **Por quê:** o mundo em miniatura, no canto da tela, era redesenhado inteiro a cada quiz, antes de o mapa aparecer.
- **Como:** ele agora é desenhado em pedaços curtos, logo depois que o quiz abre, e fica guardado para os próximos. O desenho é idêntico. No primeiro quiz, o país em destaque aparece antes do resto do mundo.
- **O que foi tentado e desfeito:** um desenho mais simples, que riscava o mapa na Rússia e abria falhas nas divisas.
- **O que ficou de fora:** digitar, buscar e voltar já respondiam em menos de 0,1 s. Abrir a lista de um continente (Domínio América) ainda trava cerca de 0,8 s na simulação.
- **Arquivos:** `src/components/MiniMapa.tsx`, `src/components/MiniMapa.test.ts`.
- **Verificação:** o teste novo compara o desenho em pedaços com o original. Fotos de Brasil e Lisboa em 360 px. Só medi o Brasil; nada foi testado num celular de verdade. Todas as etapas do `npm run check` passaram (434 testes).
- **Commit:** "Quizzes de um país abrem mais rápido".

### Rodada 289 — Lista de países responde na hora

- **O que mudou:** nas listas de países e de estados com mapa, ligar "Só o que falta" responde em 0,02 a 0,04 s, e antes travava de 0,3 a 0,7 s. Voltar de um país para a lista caiu de 0,77 para 0,12 s. Medido no Domínio América, num celular simulado 6 vezes mais lento que este computador.
- **Por quê:** qualquer mudança na tela, até o aviso de país bloqueado, refazia a lista de países, e o mapa inteiro era calculado de novo. Pelo código, isso também devolvia o zoom ao começo.
- **Como:** uma lista com o mesmo conteúdo conta como a mesma, e os quatro últimos mapas calculados ficam guardados.
- **O que ficou de fora:** a primeira abertura da lista continua em cerca de 0,75 s na simulação.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/GeoMap.test.ts`.
- **Verificação:** teste novo da comparação de listas. Fotos em 360 px do Domínio América, do Domínio Europa, das cidades dos EUA e dos estados da Espanha. Não testei o zoom guardado na tela nem num celular de verdade. Todas as etapas do `npm run check` passaram (435 testes).
- **Commit:** "Lista de países responde na hora".

### Rodada 290 — Menos contas ao abrir continentes (versão 0.106.0)

- **O que mudou:** a conta que decide a largura do mapa de um continente leva um terço do tempo. No total, o ganho é pequeno: Países da Europa abriu em 1,36 e 1,58 s antes, e em 1,35 e 1,21 s depois, num celular simulado 6 vezes mais lento.
- **Por quê:** ela media de novo cada ilha que o mapa já tinha medido.
- **Versão:** 0.106.0 (versionCode 135), com as rodadas 281 a 290. APK e exe gerados, sem publicar.
- **O que ficou de fora:** abrir um continente ainda leva mais de 1 segundo na simulação.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/GeoMap.tsx`, `package.json`, `package-lock.json`, `android/app/build.gradle`, `README.md`.
- **Verificação:** enquadramento idêntico ao de antes nos 18 mapas de continentes e regiões. Fotos de Europa, Ásia e Américas em 360 px. Também confirmei na tela a rodada 289: o zoom fica onde a pessoa deixou ao filtrar e ao tocar num país bloqueado; antes voltava ao começo. Todas as etapas do `npm run check` passaram (435 testes).
- **Commit:** "Menos contas ao abrir continentes (0.106.0)".

### Rodada 291 — Samoa aparece maior no mapa

- **O que mudou:** nos mapas da Oceania e do mundo inteiro, Samoa agora é ampliada como as outras ilhas pequenas isoladas, e fica mais fácil de ver e tocar. A conta dos limites de países que cruzam a linha de data também ficou mais curta (Rússia: de 2,5 para 0,2 milésimo de segundo no computador).
- **Por quê:** o app achava que Fiji dava a volta no mundo inteiro, de 180° oeste a 180° leste. Por isso Samoa, na mesma altura do mapa, contava como encostada em Fiji.
- **O que ficou de fora:** a abertura do quiz da Europa não ficou comprovadamente mais rápida. Em três medidas de cada versão, deu de 1,03 a 2,03 s antes e de 1,04 a 1,35 s depois; a variação é grande demais para concluir.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/mapaGeometria.test.ts`.
- **Verificação:** limites comparados com os antigos nos 16 casos que passam de 180° de largura: só Fiji mudou. Desenho de cada país comparado nos mapas da Oceania e do mundo: entre os países do quiz, só Samoa mudou. Foto em 360 px. Todas as etapas do `npm run check` passaram (435 testes).
- **Commit:** "Samoa aparece maior no mapa".

### Rodada 292 — América do Sul maior em "fronteira com o Brasil" e "Membros do Mercosul"

- **O que mudou:** nesses dois quizzes, o mapa abre com a América do Sul uns 30% maior no celular. Canadá e Estados Unidos aparecem só de fundo, em verde escuro, e não podem mais ser tocados. Sobram 33 países para escolher.
- **Por quê:** nenhuma resposta fica na América do Norte, mas o Alasca obrigava o mapa a abrir muito largo, e os países certos ficavam pequenos.
- **Arquivos:** `src/extras/mapaDosMembros.ts`, `src/extras/mapaDosMembros.test.ts`.
- **Verificação:** fotos em 360 px dos dois quizzes, mais União Europeia e Rússia. Também fotografei os quizzes das 12 sub-regiões de Europa, África, Ásia e Américas: todos bem enquadrados. Teste novo e todas as etapas do `npm run check` passaram (436 testes).
- **Commit:** "América do Sul maior nos quizzes do Brasil e do Mercosul".

### Rodada 293 — Mapa da OPEP maior, e o mapa não pula mais depois da resposta

- **O que mudou:**
  - "Membros da OPEP" abre nas regiões onde há membros (América do Sul, norte e centro da África, oeste e sul da Ásia), com o resto do mundo de fundo. No celular, o mapa ficou quase duas vezes maior.
  - Nos oito quizzes de membros e de fronteiras, o mapa não desce mais quando aparece a primeira resposta.
- **Por quê:** o mundo inteiro cabia em 120 px de altura no celular, e países como o Kuwait quase sumiam. E a linha da resposta empurrava o mapa para baixo, então o segundo toque caía no lugar errado.
- **Arquivos:** `src/extras/mapaDosMembros.ts`, `src/extras/mapaDosMembros.test.ts`, `src/extras/Extras.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** toquei em Kuwait, Venezuela e Emirados em seguida, em 360 × 740 e 1366 × 768. Antes da correção, o segundo e o terceiro toques erravam; agora os três acertam o país. Todas as etapas do `npm run check` passaram (436 testes).
- **Commit:** "Mapa da OPEP maior e sem pular depois da resposta".

### Rodada 294 — Quizzes de ordem: os botões ficam parados

- **O que mudou:** em "Ordem por população" e "Ordem por área", cada país acertado mostra o seu número no próprio botão ("1. Marrocos"). A lista que aparecia em cima dos botões saiu.
- **Por quê:** a lista crescia a cada acerto e empurrava os botões para baixo, uns 25 px de cada vez, bem na hora do toque seguinte.
- **O que ficou de fora:** em "Rota entre países", o caminho também cresce em cima dos botões. Ali os países mudam a cada passo de qualquer jeito, então ficou como estava.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** posição dos botões medida a cada toque, em 360 × 740. Antes: 314, 339 e 365 px; agora, sempre a mesma. "Vizinhos", "Nomear no mapa", "Rios" e "Vulcões" já não pulavam. Todas as etapas do `npm run check` passaram (436 testes).
- **Commit:** "Quizzes de ordem com botões parados".

### Rodada 295 — O botão "Próxima" cabe na tela em celular baixo

- **O que mudou:** nas telas de perguntas (bandeiras, capitais e "Mais quizzes"), o espaço em volta do título e dos textos ficou menor. Mapas, bandeiras e botões continuam do mesmo tamanho.
- **Por quê:** o espaço estava sendo contado duas vezes. Num celular de 360 × 640, o "Próxima" das bandeiras de estados ficava fora da tela (começava em até 658 px), e o dos quizzes com mapa, cortado. Era preciso rolar a cada pergunta.
- **Arquivos:** `src/perguntas/Perguntas.css`.
- **Verificação:** em 360 × 640, o "Próxima" agora termina em 631 px nas bandeiras de estados (antes, 702) e em 615 nos rios (antes, 650). Medi também bandeiras de países e pratos, e vi fotos de sete telas. Não medi com letra grande. Todas as etapas do `npm run check` passaram (436 testes).
- **Commit:** "Botão Próxima cabe na tela em celular baixo".

### Rodada 296 — Letra grande: as quatro respostas cabem na tela

- **O que mudou:** com a letra grande ligada, as perguntas com mapa ou bandeira mostram as respostas em duas colunas, como na letra normal. As perguntas só de texto continuam com uma resposta por linha.
- **Por quê:** em uma coluna, num celular de 360 × 640, a última resposta saía da tela. A coluna única existe por causa de palavras longas como "semipresidencialista", que ficam nas perguntas só de texto.
- **O que ficou de fora:** com letra grande em 360 × 640, o botão "Próxima" ainda sai da tela nas bandeiras de estados (termina em até 696 px) e fica cortado em "Oceanos e mares" (até 669). Em 360 × 740, cabe.
- **Arquivos:** `src/perguntas/Perguntas.css`.
- **Verificação:** medidas e fotos com letra grande em 360 × 640 de bandeiras de países e de estados, rios, mares, "Nomear no mapa" e "Forma de governo". A última resposta terminava em até 710 px; agora, em até 594. Só testei em português. Todas as etapas do `npm run check` passaram (436 testes).
- **Commit:** "Letra grande: respostas cabem na tela".

### Rodada 297 — O quiz abre na hora do toque

- **O que mudou:** ao tocar em "Jogar", a tela do quiz (barra, mar e pergunta) aparece na hora, e o mapa entra logo depois. Vale para clicar, digitar, Modo estudo e os quizzes de membros e fronteiras.
- **Por quê:** a tela antiga ficava parada até o mapa inteiro ficar pronto, e parecia que o toque não tinha funcionado.
- **Tempos, num celular simulado 6 vezes mais lento (uma medida por caso):**

| Quiz | Tela nova, antes | Tela nova, agora | Mapa pronto, antes | Mapa pronto, agora |
|---|---|---|---|---|
| Europa | 949 ms | 57 ms | 949 ms | 746 ms |
| Mundo | 793 ms | 35 ms | 793 ms | 822 ms |
| África | 617 ms | 28 ms | 617 ms | 926 ms |
| OPEP | 966 ms | 54 ms | 966 ms | 751 ms |

- **O que ficou de fora:** o mapa em si não abre mais rápido; as diferenças na última coluna são variação da medida. As telas de escolher país em Estados e Modo domínio não mudaram.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** desenho e enquadramento idênticos aos de antes em Europa (clicar e digitar), OPEP e estados do Brasil. Toque e arraste testados na Europa, e Modo estudo aberto na Europa Ocidental. Todas as etapas do `npm run check` passaram (436 testes).
- **Commit:** "O quiz abre na hora do toque".

### Rodada 298 — "Próxima" cabe na tela nas bandeiras de estados, com letra grande

- **O que mudou:** com letra grande e celular baixo (tela de até 700 px de altura), a bandeira da pergunta fica menor.
- **Por quê:** em 360×640, o botão "Próxima" terminava entre 638 e 690 px, quase sempre fora da tela, e era preciso rolar a cada pergunta. Agora termina entre 602 e 622 px.
- **Tentado e desfeito:** mostrar as telas de escolher país (Estados e Modo domínio) antes do mapa, como na rodada 297. A tela reagia 0,67 s antes, mas o mapa e a lista, que são o que se usa ali, chegavam em média 0,36 s depois (8 medidas de cada lado).
- **Rodada 297 medida de novo:** em Europa e África, 8 medidas de cada lado, a tela nova caiu de 1,05 s para 0,05 s e o mapa ficou pronto em 0,81 s, contra 1,05 s antes. A mudança fica.
- **Arquivos:** `src/perguntas/Perguntas.css`.
- **Verificação:** 12 perguntas de bandeiras de estados e 4 de países medidas e fotografadas em 360×640. Todas as etapas do `npm run check` passaram (436 testes).
- **Commit:** "Bandeiras de estados: Próxima cabe na tela com letra grande".

### Rodada 299 — Países do norte deixam de aparecer achatados

- **O que mudou:** nos mapas de estados e de cidades de um país, a largura e a altura agora estão na proporção certa. Rússia, Canadá, Islândia, Noruega, Suécia, Finlândia e Reino Unido são os que mais mudam.
- **Por quê:** esses mapas usavam a projeção do mapa-múndi, que alarga o que fica longe do equador. As 83 regiões da Rússia ficavam finas demais para o dedo.
- **Ponto fraco:** no computador, onde a altura da tela limita o mapa, países altos (Noruega, Finlândia, Suécia) ficam mais estreitos que antes. No celular, parte de Svalbard fica atrás do mini-mapa.
- **O que ficou de fora:** os 8 países com ilhas em quadros próprios (Espanha, Portugal, Equador, Seicheles, Guiné Equatorial, Micronésia, Nova Zelândia e Taiwan) seguem na projeção antiga. Os Estados Unidos já usavam uma projeção própria. Mapas de continente e do mundo não mudaram.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/enquadrarPais.test.ts`.
- **Verificação:** fotos de 12 países em 360×740, antes e depois de 4 deles também no computador, e quizzes de cidades do Canadá. Teste novo da proporção (Rússia, Noruega e Brasil) e o teste que confere todos os países dentro da tela. Todas as etapas do `npm run check` passaram (437 testes).
- **Commit:** "Mapas de um país na proporção certa".

### Rodada 300 — Proporção certa também nos países com ilhas em quadros (versão 0.107.0)

- **O que mudou:** Espanha, Portugal, Equador, Seicheles, Guiné Equatorial, Micronésia, Nova Zelândia e Taiwan também aparecem com a largura e a altura na proporção certa. Na Nova Zelândia, o quadro das ilhas Kermadec desceu e não fica mais atrás do mini-mapa.
- **Por quê:** a rodada 299 corrigiu os outros países, e esses 8 tinham ficado na projeção antiga.
- **Arquivos:** `src/components/mapaGeometria.ts`; versão em `package.json`, `package-lock.json`, `README.md` e `android/app/build.gradle` (código 136).
- **Verificação:** fotos dos 8 países em 360×740, antes e depois. O teste que confere se os quadros não cobrem terra passou. Todas as etapas do `npm run check` passaram (437 testes). APK e exe gerados depois do commit.
- **Commit:** "Versão 0.107.0: proporção certa nos países com ilhas em quadros".

