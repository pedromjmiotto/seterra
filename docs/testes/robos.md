# Robôs de foto e medida

Ficam em `ferramentas/`. Cada um serve a pasta `dist`, abre um Edge invisível imitando celular e fecha tudo no fim. Rode `npm run build` antes, e chame da raiz do projeto, no Git Bash.

| Robô | Para quê |
|---|---|
| `enquadramento.mjs` | foto e lista de países escondidos |
| `cobertura.mjs` | regiões com mais de 25% cobertas por botão, pergunta ou caixa |
| `tapado.mjs` | quizzes de estados de todos os países, no celular: estados com 20% ou mais escondidos por botão, mini-mapa, resposta ou fora da tela |
| `cidades.mjs` | quiz de cidades de um estado de cada país: cidades que abrem escondidas |
| `cidadefps.mjs` | fluidez do quiz de cidades, do abrir ao responder |
| `primeiro-toque.mjs` | pior quadro de cada toque de um caminho, na primeira vez da sessão, com toque calmo ou rápido |
| `varredura.mjs` | quiz de estados de todos os países de um continente: o que abre coberto ou fora da tela |
| `mar-falso.mjs` | fotos ao abrir e arrastando para cima e para baixo |
| `teclado.mjs` | Digitar com o teclado aberto |
| `toques.mjs` | "ms até responder / maior travada", 6 vezes mais lento |
| `pressa.mjs` | abre o app já lento e joga sem esperar; mostra cada passo e as travadas |
| `fichas.mjs` | abre a ficha de todos os países do Modo estudo e lista as que têm uma parte por cima da outra |
| `sobras.mjs` | passeia pelo app, joga as rodadas de perguntas até o fim e lista texto por cima de texto, cortado, fora da tela ou com pouco contraste, e botão menor que 40 px; `CFG` troca idioma, letra e tema |
| `passeio.mjs` | aperta os botões sozinho, responde perguntas e lista os toques lentos; serve para achar o que ninguém mediu |
| `jogos.mjs` | mede abrir e responder em cada jogo de "Mais quizzes": `node ferramentas/jogos.mjs 1/4 'Rios\|Lagos' 3` (parte, jogos, respostas) |
| `perfil.mjs` | igual, com as funções que mais gastam |
| `digitacao.mjs` | letra, resposta e teclado |
| `resultado.mjs` | cartão do fim em vários idiomas |
| `gestos.mjs` | arrastar, pinça e gestos seguidos: quadros e pintura (`SEMGPU=1` mostra a pintura; `CSS='…'` testa um estilo) |
| `placa.mjs` | trabalho da placa de vídeo em cada gesto (quantas tarefas, soma e a maior, em ms); foi o que reproduziu o FPS baixo do celular. Mesma lista de caminhos do `gestos`; aceita `CSS`, e `SO=arrasta,afasta` faz só esses gestos; `rapido` e `vaivem` são puxões curtos e pinça sem parar, como no defeito relatado em 2026-12-25 (uns 7 s por mapa) |
| `nomes.mjs` | erra de propósito em cada lugar ou cidade e lista os nomes tampados por régua, botões, mini-mapa ou borda; `ZOOM=2` aperta o + antes, `CFG` e `TELA=320x568` valem. "borda … parado" longe da tela é normal: o mapa andou até a resposta |
| `revelado.mjs` | aproxima o mapa, erra três vezes e mede quanto da resposta revelada aparece; lista as que ficam abaixo de 85%. `ZOOM`, `TELA` e `SEG` (segundos por mapa) valem |
| `placar.mjs` | placar em idiomas, letras e larguras |
| `folha.mjs` | junta fotos numa imagem só |
| `album.mjs` | Fotos do quiz de estados de todos os países de um continente: `node ferramentas/album.mjs África 411 731 1/2`; `paginas.mjs` junta em folhas para olhar |
| `quadros.mjs` | fluidez em zoom fundo e puxões: placa de vídeo e quadros acima de 20 ms. `PERDIDOS=1` diz o que acontecia em cada quadro perdido, `DETALHE=5` mostra o que pesou, `VOLTAS=4` alonga, `CPU` muda a lentidão. Um mapa por visita: do segundo em diante entra a limpeza da página anterior |
| `telas.mjs` | fluidez ao rolar telas sem mapa; confira se "posições" é maior que 1 (senão a página não rolou) |
| `iguais.mjs` | mesmos toques em dois builds: as respostas e as cores da foto têm de sair iguais; olhe também a foto. `SITE`, `PRE`, `MOUSE=1`, `ESCURO=1` |
| `memoria.mjs` | de quem são os objetos na memória com um quiz aberto; build sem minificar; `NIVEIS=3` abre cada dono |
| `limpeza.mjs` | quanto dura a limpeza de memória, forçada 15 vezes; `CPU=8`, `SEM='*400-*.css'` bloqueia arquivos |
| `inicio.mjs` | pausas da tela inicial ao abrir o app e de onde vem cada uma; `CPU=8`, `VEZES=3` |
| `lixo.mjs` | quem pede memória da abertura até o quiz parado; build sem minificar; `FUNDO=1` mostra quem chamou |
| `responder.mjs` | quadros ao tocar na resposta |
| `foto.mjs` | foto de um trecho: largura, altura, densidade, nome, x, y, l, a, caminho; `CFG='{"realista":true}'` liga opções: `node ferramentas/foto.mjs 1440 760 2 nome 130 150 420 260 '["Modo treino","Mapas","Mundo","Clicar","Jogar"]'` |
| `abre-exe.mjs` | abre o exe, joga e fotografa |

```bash
# mapas: lista de [nome, caminho de botões] e telas [largura, altura, celular?]
node ferramentas/enquadramento.mjs '[["europa",["Modo treino","Mapas","Europa","Europa · continente inteiro","Clicar","Jogar"]]]' '[[360,740,1],[768,1024,1]]'
node ferramentas/teclado.mjs '[["suecia",["Modo treino","Mapas","Estados","Domínio Europa","Suécia","Digitar"]]]' '[[360,440,1]]'
# varredura: continente, modo, tela, parte (1/2 e 2/2 ao mesmo tempo; Europa, Ásia e África em duas partes)
LIMITE=72 node ferramentas/varredura.mjs Ásia Clicar '[360,740,1]' 1/2
# várias telas numa visita só: '[[320,568,1],[768,1024,1],[1366,768]]'
# cidades de cada estado de um país
node ferramentas/varredura.mjs 'Europa/Grécia' Clicar
# toques e perfil: lista de caminhos
node ferramentas/toques.mjs '[["Modo treino","Mapas","Mundo inteiro"]]'
# gestos: lista de [nome, caminho]
node ferramentas/gestos.mjs '[["mundo",["Modo treino","Mapas","Mundo inteiro","Clicar","Jogar"]]]'
# passeio: semente e, se quiser, onde começar (sementes diferentes, caminhos diferentes)
LIMITE=75 node ferramentas/passeio.mjs 3 '["Modo treino"]'
# digitação: [nome, caminho, palavras certas]
node ferramentas/digitacao.mjs '[["suecia",["Modo treino","Mapas","Estados","Domínio Europa","Suécia","Digitar"],["Dalarna"]]]'
node ferramentas/resultado.mjs pt,de,hu
node ferramentas/folha.mjs capturas/robo capturas/robo/folha.png europa-360 europa-768
```
- Fotos em `capturas/robo/` (fora do git). `DIR` troca a pasta em `enquadramento`, `mar-falso` e `teclado`.
- `SITE=outra/pasta` testa outro build: guarde uma cópia de `dist` antes de mudar, para comparar.
- `LIMITE=90` dá mais tempo (padrão 55 s). `CFG='{"modoComplexo":true,"realista":true}'` troca os ajustes.
- No máximo dois ao mesmo tempo.
- No quiz de clicar estados, o último botão do caminho é `"Quiz d"`.
- Antes de confiar num robô novo, prove que ele acha um defeito conhecido.

Mapa do Modo estudo: o caminho precisa da sub-região, `["Modo estudo","Europa","Europa Meridional"]`. Só com o continente, a tela é uma lista, e o robô mede a página rolando sem avisar.
- **Tempo se mede com um robô de cada vez.** Com dois juntos, um toque de 35 ms no Canadá marcou 186 (rodada 433). Para foto e contagem, dois juntos não atrapalham.
- `abertura.mjs`: quadros longos depois de abrir o mapa e o código que rodou em cada um.
- `fimdejogo.mjs`: responde um quiz de mapa inteiro e mede os quadros na última resposta. Uso no topo do arquivo.
- `grossura.mjs`: mede a grossura das fronteiras em cada ponto da linha e lista os trechos grossos; com o nome de um continente, percorre todos os mapas de estados dele. No realista, terreno escuro também conta: confira na foto `g-<nome>.png`.
- `paradas.mjs`: percorre os botões a partir de uma tela e lista a pior parada ao abrir cada uma. Uso no topo do arquivo.
- `rolagem.mjs`: rola a página com o dedo e mostra os quadros perdidos e o que rodou neles.
- `abrir.mjs`: tempo de abrir o quiz de estados e a maior trava. `comparar.mjs`: diferenças entre duas pastas de fotos do `album.mjs`. Uso no topo de cada arquivo.
- `album.mjs Europa/Portugal`: as cidades de cada estado de um país (só os países que o robô desbloqueia: US, IN, CA, GR, VU, ID, PT, ES, MH, CN, NL). `arrastar.mjs`: quiz de estados com o mapa arrastado até a borda.

Cada página abre sem a partida guardada. Para testar a volta ao quiz depois de recarregar, faça antes `sessionStorage.partida = 1`.
