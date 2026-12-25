# Diário: rodadas 181 a 200

### Rodada 181 — Textos de cor no modo daltonismo
- **O que mudou:** com "Cores para daltonismo" ligado, a ajuda, o Modo domínio e a legenda do estudo dizem "laranja" no lugar de "vermelho" e "azul" no lugar de "verde".
- **Por quê:** esse modo troca as cores do mapa, mas os textos continuavam citando as antigas. Quem mais precisa da legenda recebia a explicação errada.
- **O que ficou de fora:** os nomes das cores nos 19 idiomas são traduções minhas e pedem revisão de falantes nativos.
- **Arquivos:** `src/daltonico.ts` e `src/daltonico.test.ts` (novos), `src/ajuda/Ajuda.tsx`, `src/dominio/DominioAmerica.tsx` e `src/estudo/Estudo.tsx`.
- **Verificação:** vi a ajuda e o domínio em português, em 360 × 780, com o modo ligado e desligado. Não abri a legenda do estudo na tela. Um teste novo confere as trocas nos 19 idiomas. Todas as etapas do `npm run check` passaram (363 testes).
- **Commit:** "Textos de cor certos no modo daltonismo".

### Rodada 182 — Legenda do mapa de estudo
- **O que mudou:** embaixo do mapa do Modo estudo, três bolinhas mostram as cores de "novo", "aprendendo" e "dominado". Elas ficam sempre à vista e crescem com o "texto grande".
- **Por quê:** a legenda ficava recolhida, em letra miúda, e descrevia as cores por escrito ("dominado: verde"). As bolinhas usam a cor do próprio mapa, então valem também no modo daltonismo, sem trocar palavras.
- **O que foi apagado:** os dois textos antigos da legenda, nos 19 idiomas.
- **O que também foi conferido:** com texto grande e tela de 340 px, passei por cerca de 20 telas em português, alemão e húngaro procurando texto cortado ou saindo da tela. Não achei nenhum. (Correção feita na rodada 183: por um erro no script, as telas de dentro do Modo treino não chegaram a abrir nessa medição.)
- **Arquivos:** `src/estudo/Estudo.tsx`, `src/estudo/Estudo.css`, `src/daltonico.test.ts` e os 19 arquivos de `src/i18n/`.
- **Verificação:** vi a legenda em português, com texto grande e modo daltonismo, e em húngaro no tema escuro. Todas as etapas do `npm run check` passaram (363 testes).
- **Commit:** "Legenda de bolinhas no mapa de estudo".

### Rodada 183 — Texto grande em tela estreita
- **O que mudou:** com texto grande no celular, as respostas ficam uma por linha, e "República semipresidencialista" cabe no botão. A barra de escala dos mapas ficou um pouco mais larga, e "2000 km" não vaza mais.
- **Por quê:** os dois textos passavam da borda numa tela de 340 px.
- **O que também foi arrumado:** dois círculos de toque de Tuvalu usavam a mesma identificação interna, o que gerava avisos de erro no console.
- **O que ficou de fora:** nos quizzes de mapa, medi a tela de jogo, mas não a de fim.
- **Arquivos:** `src/perguntas/Perguntas.css` e `src/components/GeoMap.tsx`.
- **Verificação:** com texto grande e 340 px de largura, abri os 68 quizzes de "Mais quizzes" em português e em alemão e joguei até o fim os 58 que são de perguntas. Depois da correção, repeti em alemão e nos três quizzes com defeito em português, sem nenhum texto vazando. Medi também mapas, domínio, bandeiras, capitais e desafio diário em português. Todas as etapas do `npm run check` passaram (363 testes).
- **Commit:** "Respostas e escala cabem com texto grande".

### Rodada 184 — Responder pelo teclado
- **O que mudou:** nos quizzes de opções, as teclas 1 a 9 escolhem a resposta, e Enter continua levando à próxima. No computador, cada opção mostra o número dela. No celular nada aparece de novo.
- **Por quê:** no computador, responder exigia o mouse ou vários toques em Tab.
- **O que ficou de fora:** na "Rota entre países", vizinhos além do nono não têm tecla. A Ajuda não fala das teclas, porque os números já aparecem nas opções.
- **Arquivos:** `src/components/useNumeros.ts` (novo), `src/App.tsx`, `src/perguntas/Perguntas.css` e `src/telas.test.tsx`.
- **Verificação:** respondi pelo teclado em "Forma de governo" e em bandeiras, em 1280 × 720, e vi a rota. O teste do desafio diário agora responde com a tecla 1. Todas as etapas do `npm run check` passaram (363 testes).
- **Commit:** "Quizzes respondem às teclas de número".

### Rodada 185 — Bandeiras de estados que entregavam a resposta
- **O que mudou:** o quiz de bandeiras de estados deixou de perguntar 27 bandeiras com o próprio nome legível: 22 dos Estados Unidos (como Califórnia, Montana e Oklahoma), a do Paraná e 4 da Itália (Lácio, Calábria, Molise e Emília-Romanha). Os nomes delas continuam aparecendo como opção errada. Restam 83 bandeiras nas perguntas.
- **Por quê:** bastava ler o nome na bandeira para acertar.
- **O que ficou de fora:** Rio de Janeiro, Santa Catarina, Vermont e Wyoming têm letras miúdas no brasão, que não consegui ler no tamanho do jogo, e continuam. Comparei também as bandeiras de países que podem cair juntas: há parecidas, como Austrália e Nova Zelândia, mas nenhuma idêntica, e nada mudou nelas.
- **Arquivos:** `src/extras/Extras.tsx` e `src/extras/rodadas.test.ts`.
- **Verificação:** olhei as 110 bandeiras em miniatura e 38 delas em 240 px, a largura da pergunta. Um teste novo sorteia 60 rodadas e confere que nenhuma das 27 é perguntada. Todas as etapas do `npm run check` passaram (364 testes).
- **Commit:** "Quiz de estados sem bandeiras com o nome escrito".

### Rodada 186 — Capitais que entregavam o país
- **O que mudou:** em "Capital → país", as capitais que já trazem o nome do país (17 em português, como Cidade do México, Luxemburgo e Argel) só aparecem se faltarem outras no lugar escolhido. No misto e no desafio diário, a pergunta desses países passa a ser "País → capital". A regra usa os nomes do idioma do jogo.
- **Por quê:** a pergunta trazia a resposta.
- **O que ficou de fora:** "País → capital" não mudou, porque ali o nome do país não revela que a capital é parecida. No desafio diário, os países seguem os mesmos em todo aparelho, mas uma pergunta pode ter outro tipo conforme o idioma.
- **Arquivos:** `src/game/perguntas.ts` e `src/game/perguntas.test.ts`.
- **Verificação:** listei as capitais que entregam o país nos 19 idiomas. Um teste novo sorteia 40 rodadas de cada modo. Não abri no navegador, porque a tela não mudou. Todas as etapas do `npm run check` passaram (365 testes).
- **Commit:** "Capitais que dizem o país ficam por último".

### Rodada 187 — Últimas perguntas que entregavam a resposta em "Mais quizzes"
- **O que mudou:** a regra que tira perguntas com dica agora compara as 4 primeiras letras de cada palavra. Em português saíram: Afeganistão → Afegane, Tailândia → Pad thai e Muay thai, Malásia → Tigre-malaio. Também passaram a usar a regra: o quiz de continentes (África do Sul, República Centro-Africana e Estados Unidos), o de organizações (Emirados Árabes e Arábia Saudita com a Liga Árabe, África do Sul e República Centro-Africana com a União Africana) e o de países que surgiram de outro (Tchéquia → Tchecoslováquia).
- **Por quê:** dava para acertar só comparando as palavras.
- **O que ficou de fora:** nomes como "Deserto de Gobi" em "Que deserto é esse?" continuam, porque todas as opções são desertos. Entre vizinhos, "Guiné" e "Guiné-Bissau" também continuam. A regra às vezes tira uma pergunta boa por coincidência, como o "Schwingen" da Suíça em alemão.
- **Arquivos:** `src/extras/entrega.ts`, `src/extras/Extras.tsx` e `src/extras/entrega.test.ts`.
- **Verificação:** comparei as perguntas de 18 quizzes antes e depois, nos 19 idiomas: cada quiz perdeu no máximo 4. O de organizações não entrou nessa comparação. Não abri no navegador, porque a tela não mudou. Todas as etapas do `npm run check` passaram (365 testes).
- **Commit:** "Mais quizzes sem respostas entregues pelo nome".

### Rodada 188 — A pesquisa avisa sobre o Modo complexo
- **O que mudou:** com o "Modo complexo" desligado, uma pesquisa sem resultados que combine com um dos "Mais quizzes" (como "opep") mostra a chave desse modo ali mesmo. Ao ligar, o quiz aparece na lista.
- **Por quê:** a tela dizia só "0 quizzes", e nada indicava que o quiz existia.
- **O que ficou de fora:** se a pesquisa já acha outro quiz, a chave não aparece, para não atrapalhar enquanto a pessoa digita.
- **Arquivos:** `src/App.tsx`, `src/pesquisa/Pesquisa.tsx`, `src/pesquisa/buscar.ts` e `src/telas.test.tsx`.
- **Verificação:** pesquisei "opep" em 375 × 812, liguei a chave, e "Membros da OPEP" apareceu. Um teste novo faz o mesmo e confere que uma palavra sem sentido não mostra a chave. Todas as etapas do `npm run check` passaram (366 testes).
- **Commit:** "Pesquisa oferece o Modo complexo".

### Rodada 189 — Treinar só os erros em mais quizzes
- **O que mudou:** quem erra alguma pergunta vê "Treinar só os erros" no fim dos quizzes de bandeiras, capitais e perguntas de "Mais quizzes". O botão repete só as perguntas erradas, em outra ordem.
- **Por quê:** só o quiz de clicar no mapa tinha isso. Nos outros, a pessoa via os erros, mas não podia praticá-los.
- **O que ficou de fora:** o desafio diário e a revisão do dia, que são rodadas fixas. Também "Ordem por população", os mapas de membros e o modo digitar do mapa. As opções de cada pergunta repetida ficam na mesma posição.
- **Arquivos:** `src/perguntas/Perguntas.tsx`, `src/extras/Extras.tsx` e `src/telas.test.tsx`.
- **Verificação:** joguei "Forma de governo" e bandeiras da Europa em 360 × 760 e repeti os erros nos dois. Um teste novo confere o botão. Todas as etapas do `npm run check` passaram (367 testes).
- **Commit:** "Treinar só os erros nos quizzes de perguntas".

### Rodada 190 — Treinar os que faltaram no modo digitar (versão 0.96.0)
- **O que mudou:** quem desiste no modo digitar do mapa, depois de achar pelo menos um lugar, vê "Treinar só os erros". Os já encontrados continuam marcados, e só falta digitar os outros. O treino não grava recorde nem estatística e não dá pontos. A versão passou para 0.96.0.
- **Por quê:** era o que faltava da rodada 189. Antes, a pessoa tinha de digitar tudo de novo.
- **O que ficou de fora:** "Ordem por população", os mapas de membros, o desafio diário e a revisão do dia continuam sem o botão. As respostas do treino contam para a revisão espaçada, como já acontece no modo clicar.
- **Arquivos:** `src/game/TypeGame.tsx`, `src/telas.test.tsx`, `package.json`, `package-lock.json`, `README.md` e `android/app/build.gradle`.
- **Verificação:** joguei a América do Sul em 360 × 760: achei 3, desisti e completei os outros 9 no treino. Um teste novo confere que o treino não grava resultado. Todas as etapas do `npm run check` passaram (368 testes).
- **Commit:** "Treinar só os erros no modo digitar (0.96.0)".

### Rodada 191 — Som e vibração em todos os quizzes
- **O que mudou:** a vibração ao errar passou a depender só da chave dela. O modo digitar do mapa agora dá som ao acertar e ao errar, e vibra ao errar. A "Rota entre países" dá som ao chegar ao destino. Ao digitar capitais, cada tentativa toca o som certo.
- **Por quê:** a vibração só funcionava com o som ligado. Como o som vem desligado e a vibração vem ligada, quem nunca mexeu nos ajustes não sentia nada. E quem errava uma capital e depois acertava ouvia o som de erro no acerto.
- **O que ficou de fora:** na "Rota entre países", os passos do caminho continuam sem som, porque nenhum é certo ou errado.
- **Arquivos:** `src/game/som.ts`, `src/game/som.test.ts` (novo), `src/game/TypeGame.tsx`, `src/perguntas/Perguntas.tsx` e `src/extras/Extras.tsx`.
- **Verificação:** um teste novo confere que a vibração segue só a chave dela. Não ouvi os sons nem senti a vibração num celular. Todas as etapas do `npm run check` passaram (369 testes).
- **Commit:** "Vibração e som corretos em todos os quizzes".

### Rodada 192 — Cores legíveis no escuro e no modo daltônico
- **O que mudou:** no tema escuro com o modo daltônico, os avisos de certo e errado ficaram em azul e laranja claros. O lugar perguntado em "Mais quizzes" (desertos, rios, lagos e outros) fica laranja no modo daltônico, em vez de vermelho sobre verde. No tema escuro, a bolinha das chaves dos Ajustes ficou escura, e os textos de apagar dados, em vermelho claro. O aviso de nome repetido na tela de usuários ficou mais escuro no tema claro.
- **Por quê:** o aviso de erro tinha contraste de 3,3, e o mínimo recomendado para texto é 4,5. O vermelho sobre verde é a dupla que o modo daltônico existe para evitar. A bolinha branca quase sumia no verde claro.
- **O que ficou de fora:** não medi os nomes escritos dentro dos mapas, as estatísticas, a tela de usuários nem os fundos com degradê.
- **Arquivos:** `src/index.css`, `src/extras/Extras.tsx` e `src/usuarios/Usuarios.css`.
- **Verificação:** medi o contraste de os textos de 12 telas em 360 × 760, nos temas claro e escuro, cada um normal, com alto contraste e com o modo daltônico. No fim, nenhum texto medido ficou abaixo do mínimo. Todas as etapas do `npm run check` passaram (369 testes).
- **Commit:** "Cores legíveis no escuro e no modo daltônico".

### Rodada 193 — A pesquisa diz por que o quiz apareceu
- **O que mudou:** quando o texto procurado não está no nome do quiz, o botão mostra embaixo o que bateu. Procurar "moscovo" mostra "Moscou" embaixo de "Europa Oriental". Apelidos, siglas e nomes em inglês aparecem com o nome normal do jogo: "eua" mostra "Estados Unidos". São no máximo três nomes, com reticências quando há mais.
- **Por quê:** quem procurava "Omã" recebia "Ásia Ocidental" sem nenhuma explicação.
- **O que ficou de fora:** cidades que não são capital continuam sem resultado na pesquisa.
- **Arquivos:** `src/pesquisa/buscar.ts`, `src/pesquisa/buscar.test.ts`, `src/pesquisa/Pesquisa.tsx`, `src/App.tsx` e `src/index.css`.
- **Verificação:** fiz nove buscas em português em 360 × 760. Um teste novo confere o que aparece, sem repetir grafias. Não olhei a tela em outros idiomas. Todas as etapas do `npm run check` passaram (370 testes).
- **Commit:** "Pesquisa mostra o que fez o quiz aparecer".

### Rodada 194 — Comparações sem repetir país
- **O que mudou:** em "Qual tem mais habitantes?", "Qual tem maior área?" e "Qual fica mais ao norte?", cada país aparece uma vez só por rodada, seja como resposta certa ou errada. Se um dia faltar país livre no continente, o jogo repete um em vez de quebrar.
- **Por quê:** o mesmo país podia ser a resposta duas vezes na mesma rodada, e a segunda pergunta ficava fácil.
- **O que ficou de fora:** os quizzes no mapa, que não são montados por esse código. Procurei também opções com o mesmo nome nos outros quizzes de "Mais quizzes", nos 19 idiomas, e não achei nenhuma.
- **Arquivos:** `src/extras/Extras.tsx` e `src/extras/rodadas.test.ts`.
- **Verificação:** sorteei cerca de 196 mil rodadas dos três quizzes, sem nenhuma repetição. Um teste novo confere isso. Todas as etapas do `npm run check` passaram (371 testes).
- **Commit:** "Comparações sem repetir país na rodada".

### Rodada 195 — "Ordem por população" sem repetir país
- **O que mudou:** a partida inteira é sorteada de uma vez, com 40 países diferentes nas 10 rodadas.
- **Por quê:** cada rodada era sorteada sem olhar as anteriores. Como o jogo mostra a população no fim de cada rodada, um país que voltava já chegava com a resposta conhecida.
- **O que ficou de fora:** procurei também estados do mesmo país com nomes iguais, nos 19 idiomas, e não achei nenhum. Não mudei nada nos mapas.
- **Arquivos:** `src/extras/Extras.tsx` e `src/telas.test.tsx`.
- **Verificação:** um teste novo joga as 10 rodadas até o fim e conta 40 países diferentes. Não abri o quiz no navegador, porque a aparência não mudou. Todas as etapas do `npm run check` passaram (372 testes).
- **Commit:** "Ordem por população sem repetir país".

### Rodada 196 — Um erro não deixa mais o app em branco
- **O que mudou:** se uma tela quebrar, o app mostra o nome e o botão "Tentar de novo", que volta ao início com o progresso guardado. As estatísticas abrem mesmo com um quiz que esta versão não tem. Na tela de usuários, a lista não encosta mais no cabeçalho.
- **Por quê:** ao medir as estatísticas com dados de teste, um quiz desconhecido derrubou o app inteiro. Hoje isso só acontece com um progresso importado de outra versão, mas qualquer outro erro teria o mesmo efeito.
- **O que ficou de fora:** o botão não diz qual foi o erro.
- **Arquivos:** `src/components/Protecao.tsx` (novo), `src/main.tsx`, `src/App.tsx`, `src/usuarios/Usuarios.tsx`, `src/usuarios/Usuarios.css` e `src/telas.test.tsx`.
- **Verificação:** provoquei os dois erros no navegador e em dois testes novos. Medi o contraste das estatísticas, da conquista aberta e da lista de usuários em 6 combinações de cor, e nenhum texto ficou abaixo do mínimo. Todas as etapas do `npm run check` passaram (374 testes).
- **Commit:** "Um erro numa tela não deixa mais o app em branco".

### Rodada 197 — Progresso estragado não impede o app de abrir
- **O que mudou:** o desafio diário, as estatísticas e a revisão usam agora um leitor só, que ignora o registro estragado e mantém os outros.
- **Por quê:** um valor nulo no desafio diário derrubava o app já na abertura, e recarregar caía de novo. O app não grava valores assim, mas um arquivo de progresso editado poderia trazer.
- **O que ficou de fora:** o histórico dos 10 últimos resultados não passou por esse teste. Um registro com os campos errados, mas no formato certo, ainda é aceito.
- **Arquivos:** `src/game/salvar.ts`, `src/game/salvar.test.ts`, `src/game/diario.ts`, `src/game/estatisticas.ts` e `src/game/leitner.ts`.
- **Verificação:** antes, 35 de 594 aberturas com dados estragados caíam. Depois da correção, repeti 108 aberturas com esses três registros, e nenhuma caiu. Um teste novo confere o leitor. Todas as etapas do `npm run check` passaram (375 testes).
- **Commit:** "Progresso estragado não impede o app de abrir".

### Rodada 198 — Quiz novo "Ordem por área"
- **O que mudou:** "Mais quizzes" ganhou "Ordem por área": toque em quatro países, do maior para o menor. São 10 grupos por partida, sem repetir país. Em indonésio, a instrução de "Ordem por população" dizia "mais densamente povoado" e agora diz "mais populoso".
- **Por quê:** o projeto já guardava as áreas e já tinha a tela de ordenar, então o quiz novo usa os dois.
- **Cuidado com os dados:** dois países do mesmo grupo têm pelo menos 15% de diferença de área. Saara Ocidental, Marrocos e Chipre ficam de fora, por causa dos territórios disputados.
- **O que ficou de fora:** as frases novas não foram revisadas por falantes nativos. Na tela, só vi o quiz em português.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/logica.ts`, `src/telas.test.tsx`, os 19 arquivos de `src/i18n/` e `DATA_SOURCES.md`.
- **Verificação:** um teste joga a partida inteira e confere que nenhum país se repete. Também joguei um grupo no navegador, em tamanho de celular. Todas as etapas do `npm run check` passaram (376 testes).
- **Commit:** "Quiz novo: ordem por área".

### Rodada 199 — Opções trocam de lugar no treino dos erros
- **O que mudou:** em "Treinar só os erros", as opções da pergunta repetida são embaralhadas de novo. Vale para bandeiras, capitais e "Mais quizzes".
- **Por quê:** a pergunta voltava com as opções no mesmo lugar, logo depois de o jogo mostrar a certa. Dava para acertar lembrando só a posição do botão.
- **O que ficou de fora:** anos, número de vizinhos, "Sim/Não", formas de governo e continentes continuam na mesma ordem, que é de propósito. Como a troca é por sorteio, às vezes a certa cai no mesmo lugar.
- **Arquivos:** `src/game/perguntas.ts`, `src/game/perguntas.test.ts`, `src/perguntas/Perguntas.tsx` e `src/extras/Extras.tsx`.
- **Verificação:** um teste novo confere a troca e a ordem fixa. Não abri no navegador, porque a aparência não muda. Todas as etapas do `npm run check` passaram (377 testes).
- **Commit:** "Treino dos erros embaralha as opções de novo".

### Rodada 200 — Estatísticas em ordem alfabética e versão 0.97.0
- **O que mudou:** a lista "Seus quizzes", nas Estatísticas, fica em ordem alfabética, no idioma do app. A versão passou para 0.97.0 (código 126 no Android).
- **Por quê:** a lista seguia a ordem em que cada quiz foi jogado pela primeira vez, e achar um deles exigia ler tudo. A versão sobe porque a cada 10 rodadas saem o APK e o exe.
- **O que ficou de fora:** não há escolha de outra ordem, como por acertos.
- **Arquivos:** `src/estatisticas/Estatisticas.tsx`, `src/telas.test.tsx`, `package.json`, `package-lock.json`, `android/app/build.gradle` e `README.md`.
- **Verificação:** um teste novo confere a ordem na tela. Todas as etapas do `npm run check` passaram (378 testes).
- **Commit:** "Estatísticas em ordem alfabética e versão 0.97.0".

