# Diário: rodadas 261 a 280

### Rodada 261 — Nomes de estados com erro de digitação
- **O que mudou:** 9 nomes escritos errado foram corrigidos nos idiomas em que apareciam, 21 trocas ao todo. Em português: Charlotte ("Charlottr"), Marlborough ("Marborough"), Trashiyangtse, Sonsorol, Shiselweni, Benishangul-Gumuz e Moneragala.
- **Por quê:** o erro vinha do rótulo da Wikidata em alguns idiomas. No modo digitar, quem escrevia o nome certo não acertava.
- **Como:** comparei cada nome com a forma em que os outros idiomas do mesmo lugar concordam. Só entraram os erros claros; traduções como "Berlim" e "Lácio" ficaram como estão.
- **O que ficou de fora:** revisei as diferenças em português, espanhol e inglês. Nos outros 16 idiomas, só corrigi esses mesmos 9 nomes.
- **Arquivos:** `scripts/dados/build-nomes-ptbr.mjs`, `src/data/estadosAmericaNomes.json`, `src/data/capitaisEstados.json` e `DATA_SOURCES.md`.
- **Verificação:** comparei os dois arquivos de nomes antes e depois, e só essas 21 trocas aparecem. Todas as etapas do `npm run check` passaram.
- **Commit:** "Nomes de estados com erro de digitação corrigidos".

### Rodada 262 — Mapa do Mundo abre mais rápido
- **O que mudou:** o mapa do Mundo abre em cerca de 1,1 s, e antes levava 1,9 s. A Ásia foi de 1,3 para 1,1 s. São médias de três medições alternadas, num navegador com o processador 6 vezes mais lento.
- **Por quê:** para escolher o tamanho do mapa, o jogo calculava a posição de todos os países três vezes. Agora mede cada ilha e cada país uma vez só e acha o resto por conta simples.
- **O que ficou de fora:** os mapas de estados de um país usam outro cálculo e não mudaram. Nada foi medido num celular de verdade.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/GeoMap.tsx` e `src/components/mapaGeometria.test.ts`.
- **Verificação:** fotos de antes e depois do Mundo, Ásia, Europa, Oceania e Ásia Central sem diferença visível. Um teste novo confere que as medidas batem com o desenho final em todos os países. Todas as etapas do `npm run check` passaram.
- **Commit:** "Mapa do Mundo abre mais rápido".

### Rodada 263 — Menos trabalho repetido ao abrir os mapas
- **O que mudou:** ao abrir um mapa, o jogo mede a tela antes de mexer no desenho, e não depois. O alvo de toque de cada ilhota usa a caixa que já estava medida.
- **Por quê:** medir depois obrigava o navegador a recalcular o estilo de todos os países mais uma vez, e cada ilhota era projetada de novo só para achar o centro.
- **Resultado:** ganho pequeno. O Mundo foi de 0,93 para 0,88 s, na média de seis medições de cada versão. A diferença é menor que a variação entre uma medição e outra. A Oceania também ficou um pouco mais rápida, com menos medições.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** fotos do Mundo, Oceania, América Central e Espanha sem problema no desenho. Todas as etapas do `npm run check` passaram.
- **Commit:** "Menos trabalho repetido ao abrir os mapas".

### Rodada 264 — Caribe sai de trás dos botões de zoom
- **O que mudou:** no quiz da América Central, Dominica, Santa Lúcia, São Vicente, Granada e Trinidad abriam embaixo do botão "+" no celular. Agora o mapa abre um pouco mais para cima, e todas aparecem. Na Ásia do Sul, o mesmo ajuste mostra as ilhas indianas de Andamã e Nicobar.
- **Como:** se o meio de um país ou ilha do quiz abre embaixo dos botões, o mapa sobe só o necessário. Ele não corta o topo do quiz nem passa da borda do desenho.
- **Por quê:** todo país do quiz tem de aparecer ao abrir o mapa.
- **O que ficou de fora:** no Sudeste Asiático, a ponta leste da Indonésia continua em parte atrás dos botões. O extremo norte do Canadá aparece um pouco menos na América Central.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/GeoMap.tsx` e `src/components/mapaGeometria.test.ts`.
- **Verificação:** fotos de dez mapas em tela de 360x740; só esses dois mudaram. Teste novo para a regra. Todas as etapas do `npm run check` passaram.
- **Commit:** "Caribe sai de trás dos botões de zoom".

### Rodada 265 — Chile, Japão e outros países voltam a abrir grandes
- **O que mudou:** nos quizzes de estados, o Chile abria como uma tira fina no canto, e o Japão abria minúsculo. Agora os dois abrem no tamanho da tela. Costa Rica, Reino Unido e África do Sul também abrem maiores.
- **Por quê:** foi um erro meu, da rodada 260. Uma mudança feita para o mini-mapa fez as ilhas distantes, como a Ilha de Páscoa, voltarem a contar no tamanho do mapa. O teste tinha o mesmo engano, por isso não avisou.
- **O que ficou de fora:** as ilhas distantes desses países ficam fora da tela ou aparecem como pontinhos. A Noruega continua pequena, porque Svalbard é uma das regiões do quiz. O exe 0.103.0 foi gerado na rodada 260 e tem esse erro.
- **Arquivos:** `src/components/mapaGeometria.ts` e `src/components/enquadrarPais.test.ts`.
- **Verificação:** fotos de dez países em tela de 360x740 depois da correção. Teste novo com o Chile e o Japão. Todas as etapas do `npm run check` passaram.
- **Commit:** "Chile, Japão e outros países voltam a abrir grandes".

### Rodada 266 — Modo digitar volta a abrir no lugar certo
- **O que mudou:** no modo digitar, a América Central abria encostada no alto da tela, com a América do Sul ocupando o resto. Agora abre no lugar de antes, com todos os países visíveis.
- **Por quê:** foi um erro meu, da rodada 264. O ajuste que tira o Caribe de trás dos botões de zoom valia também no modo digitar, onde os botões ficam no alto. Agora só vale quando eles estão embaixo.
- **O que ficou de fora:** no Japão, no modo digitar, a ponta leste de Hokkaido fica atrás de um botão.
- **Arquivos:** `src/components/mapaGeometria.ts` e `src/components/mapaGeometria.test.ts`.
- **Verificação:** fotos da América Central nos dois modos, da Ásia do Sul no modo digitar e dos dois quizzes das Américas, em tela de 360x740. O teste da regra ganhou esse caso. Todas as etapas do `npm run check` passaram.
- **Commit:** "Modo digitar volta a abrir no lugar certo".

### Rodada 267 — Celular deitado: a barra do topo não cobre mais o norte do mapa
- **O que mudou:** com o celular deitado, nos quizzes de clicar, o mapa abre logo abaixo da barra do topo. Antes, a barra cobria o norte de vários países, como a Galícia e o País Basco, na Espanha, e o extremo norte do Chile.
- **Por quê:** todo o quiz tem de aparecer ao abrir. Deitado, o mapa usa toda a altura da tela, e a barra ficava por cima dele. O modo digitar já fazia certo.
- **O que ficou de fora:** com o celular em pé nada muda. Deitado, os mapas ficam um pouco menores, porque a altura livre é pouca.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** fotos de oito mapas em 740x340 e de dois em 1280x720 (computador, que segue a mesma regra). Todas as etapas do `npm run check` passaram.
- **Commit:** "Celular deitado: a barra do topo não cobre o norte do mapa".

### Rodada 268 — Virar o celular no meio do quiz não estraga mais o mapa
- **O que mudou:** quando a pessoa vira o celular durante o quiz, o mapa se ajusta de novo à tela. Antes ficava com o zoom da posição anterior: na Europa, Espanha, Itália e Grécia iam parar atrás da resposta, e não dava para afastar.
- **Por quê:** o tamanho do mapa só era calculado ao abrir.
- **O que ficou de fora:** ao virar, o mapa volta ao enquadramento inicial, então quem tinha aproximado perde o zoom. Abrir o teclado não mexe no mapa, porque só a mudança de largura conta. Não há teste automático, porque o ambiente de testes não desenha a tela.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** fotos em pé, deitado e em pé de novo da Europa (clicar e digitar), da América Central e do Mundo. Todas as etapas do `npm run check` passaram.
- **Commit:** "Virar o celular ajusta o mapa de novo".

### Rodada 269 — Modo digitar com o teclado aberto mostra o quiz inteiro
- **O que mudou:** no modo digitar, quando o teclado abre, o mapa encolhe para caber no espaço que sobra. Quando o teclado fecha, ele volta ao tamanho cheio. Antes, na América Central quase todos os países sumiam, e na Europa o sul ficava cortado.
- **Por quê:** é com o teclado aberto que se joga esse modo. Na rodada 268 eu tinha deixado o teclado de fora do ajuste, e isso estava errado.
- **Detalhe:** quem já aproximou o mapa continua onde estava. Ao virar o celular, o mapa sempre se ajusta.
- **O que ficou de fora:** o teclado foi simulado encurtando a tela para 440 px de altura. Não testei com o teclado de um celular de verdade.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** fotos com o teclado aberto, fechado e com o mapa aproximado na Europa, Ásia do Sul, América Central e Oceania. Todas as etapas do `npm run check` passaram.
- **Commit:** "Teclado aberto: o mapa se ajusta ao espaço que sobra".

### Rodada 270 — O botão "+" aproxima os países do quiz
- **O que mudou:** o primeiro toque no "+" leva os países do quiz para o meio da tela enquanto aproxima. Antes ele aproximava o meio da tela: na América Central ia para o Canadá, e na Europa, para a Escandinávia.
- **Por quê:** a pessoa precisava aproximar e depois arrastar o mapa para achar os países.
- **Detalhe:** o ponto é a mediana da altura dos países, para um país enorme como a Rússia não puxar o mapa. Do segundo toque em diante, ou depois de arrastar, o "+" aproxima o meio da tela, como antes.
- **O que ficou de fora:** vale só nos mapas de continente e sub-região. O mapa-múndi e os de um país só continuam como eram.
- **Versão:** 0.104.0, com APK e exe novos, porque é a rodada 270.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts` e o teste dele, `package.json`, `package-lock.json`, `android/app/build.gradle`, `README.md`.
- **Verificação:** fotos depois de um e de dois toques na América Central (clicar e digitar), Europa, Ásia do Sul, Oceania e América do Sul. Todas as etapas do `npm run check` passaram.
- **Commit:** "Botão + aproxima os países do quiz; versão 0.104.0".

### Rodada 271 — Desafio diário: o botão de começar cabe na tela e o calendário não engana
- **O que mudou:** a legenda "✓ Dia feito" só aparece quando o mês tem algum dia feito. A data e a frase do resultado ficam no centro, como o resto da tela. Em celular baixo, os dias do calendário encolhem um pouco.
- **Por quê:** sem nenhum dia feito, a legenda parecia dizer que o desafio de hoje já estava feito. No celular pequeno (320x568), o botão "Começar desafio" abria cortado.
- **O que ficou de fora:** conferi também a Europa, a Espanha e os Lagos no celular pequeno, e a Europa, a América Central e a Espanha no tablet. Abriram bem, então não mudei nada neles.
- **Arquivos:** `src/diario/Diario.tsx`, `src/diario/Diario.css`.
- **Verificação:** fotos em 320x568 e 360x740 sem dia feito, com um dia passado feito e com o de hoje feito. A frase do resultado foi centralizada depois das fotos. Todas as etapas do `npm run check` passaram.
- **Commit:** "Desafio diário: botão de começar cabe na tela, legenda só com dia feito".

### Rodada 272 — Modo estudo: os botões de zoom não escondem mais países
- **O que mudou:** no Modo estudo, os botões "+", "−" e "voltar" saíram de cima do mapa e ficam embaixo dele, ao lado de "Minha posição". Com o celular deitado, o mapa ficou um pouco mais baixo, para caber na tela junto com os botões.
- **Por quê:** no Caribe, os botões cobriam Barbados, Granada e Trinidad e Tobago. No Sudeste Asiático, cobriam a ponta leste da Indonésia. O mapa não tinha folga para subir.
- **O que ficou de fora:** nos quizzes os botões continuam sobre o mapa, porque lá ele ocupa a tela inteira.
- **Arquivos:** `src/estudo/Estudo.css`.
- **Verificação:** fotos do Caribe, Polinésia, Sudeste Asiático e Europa Setentrional em celular em pé, e de parte deles deitado e em tamanho de computador. Todas as etapas do `npm run check` passaram.
- **Commit:** "Modo estudo: botões de zoom embaixo do mapa, sem cobrir países".

### Rodada 273 — Correção do diário: o app instalado no celular fica sempre em pé
- **O que mudou:** só textos. As rodadas 267, 268 e 272 falam em "celular deitado" e em "virar o celular", mas o app instalado no celular é travado em pé, por decisão do projeto. Aquelas correções valem no navegador e no computador. No app instalado, elas não aparecem.
- **Por quê:** o diário dava a entender que a melhoria chegaria ao app do celular.
- **O que ficou de fora:** a trava continua como está. Também conferi como o app busca versão nova: ele procura ao abrir e ao voltar para ele, e mostra um aviso para tocar. Não precisou mudar. Os testes com fotos na tela não rodaram nesta rodada, então os botões que cobrem o leste de Hokkaido, no modo digitar do Japão, ficam para depois.
- **Arquivos:** `docs/DIARIO_DE_MUDANCAS.md`, `PROGRESS.md`.
- **Verificação:** a trava está em `vite.config.ts` e no `AndroidManifest.xml`. Nenhum código mudou.
- **Commit:** "Diário: tela deitada vale no navegador e no computador".

### Rodada 274 — Atualização do app baixa mais rápido

- **O que mudou:** ao atualizar, o app pede até 16 arquivos ao mesmo tempo, em vez de um por vez.
- **Por quê:** o usuário continuou na 0.92.0 depois da publicação da 0.104.0, sem ver o botão de atualizar. O site estava completo (810 arquivos, nenhum faltando). O botão só aparece depois que tudo baixou, e o download era de um arquivo por vez: no site real, cerca de 6 por segundo num computador.
- **O que ficou de fora:** o app ainda não mostra que está baixando. Nada foi testado num celular de verdade.
- **Arquivos:** `public/baixar-junto.js` (novo), `vite.config.ts`.
- **Verificação:** lint, 429 testes, validações e build sem erro. Passagem simulada da 0.92.0 no Chrome, com 80 ms de espera por arquivo: 63 s antes, 23 s depois, com o botão no fim. Fechar o app no meio e abrir de novo também funcionou.
- **Commit:** "Atualização do app baixa vários arquivos ao mesmo tempo".

### Rodada 275 — Modo digitar: os botões de zoom não cobrem mais o leste do Japão

- **O que mudou:** no celular em pé, nos quizzes de digitar, os botões "+", "−" e "voltar" ficam deitados no alto da tela, à esquerda do mini-mapa. Nos quizzes de um país, com o teclado aberto ou depois de "Desistir", o mini-mapa some e os botões vão para o canto direito.
- **Por quê:** os botões em coluna cobriam a ponta leste de Hokkaido. Com o teclado aberto, o mini-mapa escondia Hokkaido.
- **O que ficou de fora:** com o teclado aberto, na Espanha, os botões ainda cobrem parte das Baleares e a ponta da Catalunha. No celular de 320 px, o mini-mapa ainda encosta no norte de Hokkaido.
- **Arquivos:** `src/game/JogoTela.css`, `src/extras/entrega.test.ts` (o teste das moedas falhava de vez em quando, porque Portugal nem sempre era sorteado; o jogo estava certo).
- **Verificação:** fotos do Japão, Espanha, Europa e América Central em 360 px, do Japão e da Europa em 320 px, com o teclado aberto e depois de desistir. Todas as etapas do `npm run check` passaram, e o teste corrigido passou 10 vezes seguidas.
- **Commit:** "Modo digitar: botões de zoom não cobrem o leste do quiz".

### Rodada 276 — O app avisa quando está baixando uma versão nova

- **O que mudou:** enquanto a atualização baixa, aparece embaixo da tela "Baixando a versão nova: deixe o app aberto". Quando termina, o mesmo aviso vira o botão "Nova versão disponível: toque para atualizar". Durante uma partida, o aviso de download fica escondido, para não cobrir a pergunta. Se o download falhar, ele some.
- **Por quê:** nada na tela mostrava o download, e era fácil fechar o app antes do fim.
- **O que ficou de fora:** o aviso não mostra a porcentagem. Ele só aparece a partir da atualização seguinte à que trouxer esta mudança. A frase nos 18 idiomas além do português foi traduzida pelo modelo e precisa de revisão.
- **Arquivos:** `src/main.tsx`, `src/index.css` e os 19 arquivos de `src/i18n/`.
- **Verificação:** atualização simulada no Chrome: o aviso apareceu, sumiu dentro da partida e virou botão no fim. A falha no download não foi simulada. Todas as etapas do `npm run check` passaram.
- **Commit:** "Aviso na tela enquanto a versão nova baixa".

### Rodada 277 — Nova Zelândia abre maior, e países altos não ficam embaixo dos botões

- **O que mudou:** no mapa de regiões da Nova Zelândia, as ilhas Kermadec, Chatham, Antípodas, Campbell e Auckland ficam em quadros no mar, na direção verdadeira de cada uma. O país abre cerca de 45% maior. No modo digitar, em celular em pé, o mapa dos quizzes de um país começa abaixo dos botões de zoom e do mini-mapa.
- **Por quê:** as ilhas distantes encolhiam o país inteiro. E a linha de botões da rodada 275 cobria o norte de países altos.
- **O que ficou de fora:** as cinco ilhas continuam no quiz. Kermadec e Antípodas aparecem 3 vezes maiores e Campbell, 2 vezes, para não serem só um ponto. Conferi mais 11 países no modo clicar, e nenhum abriu cortado. Depois de "Desistir", a nota sobre território em disputa cobre parte da Ilha Norte.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/game/JogoTela.css`, `src/components/mapaGeometria.test.ts`, `src/components/enquadrarPais.test.ts`.
- **Verificação:** fotos da Nova Zelândia (clicar, digitar, teclado aberto e desistir), do Chile, do Japão e da Espanha. O teste dos quadros agora inclui a Nova Zelândia. Todas as etapas do `npm run check` passaram.
- **Commit:** "Nova Zelândia maior; no modo digitar o mapa começa abaixo dos botões".

### Rodada 278 — No fim do quiz, o mapa aparece inteiro

- **O que mudou:** no modo clicar, em celular em pé, o mapa encolhe para a metade de cima quando o resultado aparece, e o país inteiro fica à vista. Nos quizzes de um país, o mini-mapa some no resultado, e a nota sobre território em disputa vai para o painel do resultado, nos modos clicar e digitar.
- **Por quê:** o resultado tapava metade do mapa, o mini-mapa ficava em cima da lista de erros, e a nota cobria regiões do país durante a partida toda.
- **O que ficou de fora:** nos quizzes de países (Europa, América Central), a nota continua no alto do mapa, depois de cada resposta, porque muda a cada país. Na Espanha, os botões ainda ficam perto das Baleares no resultado.
- **Arquivos:** `src/game/JogoTela.css`, `src/game/ClickGame.tsx`, `src/game/TypeGame.tsx`.
- **Verificação:** partidas completas simuladas no modo clicar (Nova Zelândia, Espanha e América Central), com fotos do fim, e "Desistir" no Japão. Todas as etapas do `npm run check` passaram.
- **Commit:** "Fim do quiz: mapa inteiro à vista e nota de disputa no resultado".

### Rodada 279 — Taiwan abre maior

- **O que mudou:** no mapa de regiões de Taiwan, a ilha de Kinmen fica num quadro no mar, a oeste. Taiwan abre cerca de um terço maior.
- **Por quê:** medi os 195 mapas de estados para ver quanto cada um poderia crescer. Fora os que já têm quadros, Taiwan era o pior: Kinmen fica encostada na China e encolhia o resto.
- **O que ficou de fora:** Kinmen continua no quiz. O Japão poderia crescer um pouco, mas as ilhas dele são parte grande do país. Nos outros mapas o ganho seria pequeno.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/mapaGeometria.test.ts`, `src/components/enquadrarPais.test.ts`.
- **Verificação:** fotos antes e depois em clicar, digitar e desistir. O teste dos quadros agora inclui Taiwan (não cobre terra e fica a oeste). Todas as etapas do `npm run check` passaram.
- **Commit:** "Taiwan maior: Kinmen num quadro".

### Rodada 280 — Botões de zoom no canto livre do mapa; versão 0.105.0

- **O que mudou:** nos quizzes de um país, em celular em pé, os botões de zoom ficam deitados no canto de baixo do mapa quando ele está baixo: com o teclado aberto, depois de "Desistir" e no resultado. A versão subiu para 0.105.0.
- **Por quê:** em coluna, à direita, eles cobriam as Baleares e a ponta da Catalunha, na Espanha.
- **O que ficou de fora:** no Chile, com o teclado aberto, os botões ficam sobre as Malvinas, que não fazem parte desse quiz.
- **Arquivos:** `src/game/JogoTela.css`, `package.json`, `package-lock.json`, `android/app/build.gradle`, `README.md`.
- **Verificação:** fotos da Espanha, Japão, Nova Zelândia e Chile com o teclado aberto, depois de desistir ou no resultado. Todas as etapas do `npm run check` passaram.
- **Commit:** "Botões de zoom no canto livre do mapa; versão 0.105.0".

