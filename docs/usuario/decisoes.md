# Decisões do usuário

Não reabrir sem ele pedir. As exceções sobre dados estão no `CLAUDE.md`.

## Trabalho
- 2026-12-25: seguir os ciclos, mas só depois de terminar tudo o que ele pediu; erros visuais primeiro.
- 2026-12-25: guardar tudo em arquivos separados por assunto; compactar a conversa em vez de abrir outra.
- 2026-12-25: a primeira peça de divulgação ainda não é para fazer.
- Só polir, sem quiz, lista ou pergunta nova (2026-12-23), a não ser o que ele pedir.
- Quer rodadas e respostas mais rápidas, sem perder qualidade (2026-12-25).
- Fazer o máximo de melhorias com qualidade em cada rodada (2026-12-24).
- APK e exe a cada 10 rodadas (160, 170… 380) e mandar na conversa (2026-12-22).
- 1 minuto entre os ciclos; com 99% do limite de 5 horas, voltar 5 minutos depois de ele zerar (2026-12-24).
- Publicar pede um sim novo na conversa, a cada vez.
- 2026-12-26: "lançar a versão" quer dizer publicar no site, para ele atualizar **pelo próprio aplicativo**, no botão "Nova versão disponível". Ele só tem o celular por perto: APK ou exe só no computador não conta como lançamento. Conferir sempre que o botão aparece.
- 2026-12-26: caixa de sugestões vai para um pequeno serviço na Cloudflare. Ele cria a conta; o resto é com a Claude.
- Não corrigir o commit `5a40f81` com force push por enquanto.
- Não sugerir trocar o nome da pasta do projeto.
- 2026-12-25: autorizou trocar o endereço do site para tirar "seterra", atualizar a página de downloads e tirar os exes antigos de `release/`.

## Mapas
- Nenhum mapa mostra mar além dos polos, ao abrir, afastando ou arrastando (2026-12-24). Reclamou que "sempre volta".
- O zoom inicial é o mínimo. Continentes abrem de polo a polo, com todos os países do quiz inteiros na tela.
- Vizinhos sempre visíveis, em verde escuro, em todo quiz de mapa.
- Mapa-múndi centrado no Pacífico.
- 2026-12-25: mapa-múndi de cantos retos autorizado.
- 2026-12-25: **todas as linhas de fronteira têm a mesma grossura**, em todo mapa. Ele já pediu várias vezes.
- 2026-12-25: no modo realista, todo país e toda ilha têm relevo; nada de verde liso. Repetido em 2026-12-26: vale também para os mapas de pergunta dos "Mais quizzes".
- Quizzes de mapa abrem do polo Norte à Antártida, e esse é o zoom mínimo (2026-12-15).
- Mapa que já mostra tudo não anda para os lados: só aproxima. Vale para o domínio e para os quizzes (2026-12-16).
- Quiz dos 50 estados fica pequeno por causa do Alasca; Rússia passando da borda na Europa: aceitos.
- App instalado no celular só em pé.
- 2026-12-26: **Mundo inteiro abre com a África e a Europa no centro**, no lugar do Pacífico.

## Jogo
- Branco: acertou de primeira. Amarelo: de segunda. Vermelho: revelado.
- Fronteiras visíveis valem 50% dos pontos. Dicas foram retiradas.
- Modo Digitar exige o nome completo e exato.
- "Estados", "Modo domínio" e "Mais quizzes" pedem o "Modo complexo". Com ele desligado, aparecem em cinza com cadeado, e o toque explica e deixa ligar (2026-12-25).
- 2026-12-25: "Mapas" e "Mundo" não podem ser duas telas repetidas: a lista de continentes é uma só, e "América do Norte e Central" e "América do Sul e Caribe" ficam dentro de Américas.
- 2026-12-25: bandeiras de estados de mais países (só 4 era pouco).
- Título do Desafio diário centralizado.
- 2026-12-25: no Desafio diário, foguinho com os dias seguidos no lugar da legenda "Dia feito".
- 2026-12-25: ícone de continente é o contorno do próprio continente, no estilo do app; nada de emoji do sistema.
- 2026-12-25: bandeiras de estados mostram a lista por continente e país; nunca um quiz aleatório.
- 2026-12-25: nome do país na língua dele vem desligado; quem quiser liga em Ajustes ("Nome do país também na língua dele").
- 2026-12-25: o ranking do quiz mostra a porcentagem de acerto, que vale mais que o tempo; o tempo só desempata.
- 2026-12-25: **o aplicativo só é lançado (divulgado) quando todas as partes do jogo ficarem a 60 FPS o tempo todo no celular**, inclusive mexendo rápido. Não pode cair disso. 16 a 18 FPS na América do Norte e Central, bem aproximada, não é aceitável.
- 2026-12-26: **quiz com menu de pausa** no lugar do botão de voltar: caixa nas cores e fontes do projeto, com "Voltar ao quiz", "Configurações" e "Sair do quiz" em vermelho. Abre pelo botão do alto e sozinha quando a pessoa sai do app e volta. Nada de aviso do navegador.
- 2026-12-26: **configurações em abas** no alto, como em jogo grande, para não rolar a tela.
- 2026-12-26: **estatísticas** mostram "feitos de total", e o total é sempre o verdadeiro, contado das listas do jogo; com precisão, tempo jogado e lista completa de conquistas.
- 2026-12-26: **começo do quiz** mostra 2 ou 3 nomes e três pontinhos; o toque abre a lista inteira, em letra clara e menor.
- 2026-12-26: **fazer o que o Seterra tem e aqui faltava:** lista de favoritos; placar on-line; e quiz das maiores cidades do mundo, escolhendo no alto 25, 50, 75 ou 100, como nos outros quizzes de cidades.
- 2026-12-26: **tom de cor diferente para cada país**, ligado de fábrica, com chave para desligar em Configurações, aba Mapas.
- 2026-12-26: **melhorar as 100 coisas mais antigas** do projeto, da mais antiga até a 100ª (`docs/pendencias/mais-antigas.md`).
- 2026-12-26: **quando pedir para lançar junto com outros pedidos**, primeiro terminar o que está em andamento, depois fazer tudo o que foi pedido, e só então lançar uma versão única e completa. Nada de várias versões seguidas.
- 2026-12-26: **menu de pausa em todos os quizzes**, também em Perguntas, Desafio diário e Mais quizzes.
- 2026-12-26: a 0.120.0 **espera mais melhorias da lista** das 100 mais antigas antes de ir para o site.
- 2026-12-26: conta da Cloudflare criada pelo usuário. Autorizou baixar o Wrangler (está em `~/ferramentas/wrangler`, fora do projeto).
- 2026-12-26: **progresso guardado por login com o Google**, oferecido na primeira abertura. Sem conta com e-mail e senha. Importar e exportar continuam. Ele cria contas em outros lugares se for preciso.
- 2026-12-26: **a primeira abertura explica o app**, com um tutorial curto.
- 2026-12-26: **conteúdo novo volta, com medida**: a cada 5 rodadas de correção e melhora, uma rodada só de conteúdo novo (a primeira é a 512, depois 518, 524...). Substitui o "só polir" de 2026-12-23.
- 2026-12-26: **visual mais bonito, mais responsivo e ainda mais humanizado** (ele já acha humanizado), com pequenas animações ao tocar nos botões, para dar vontade de usar.
- 2026-12-26: **níveis de habilidade** pelos quizzes feitos e dominados (bronze, prata... platina), cada um com divisões.
- 2026-12-26: **favorito é um coração**, branco com contorno preto, que fica vermelho quando a pessoa guarda o quiz. A estrela é só para quiz dominado.
- 2026-12-26: **sem o botão "Começar"** na tela inicial: o que ele abria já está em Modo treino, Mapas.
- 2026-12-26: **no computador a tela não pode ficar vazia**: ao lado dos menus vai o que já existe em outras telas e também coisas novas. No celular está bom como está.
- 2026-12-26: **no Modo estudo, o nível só sobe acertando no dia da revisão**; acertar várias vezes no mesmo dia não conta.

## Textos
- Tudo traduzido nos idiomas do app, menos nomes de cidades.
- Depois de pergunta sobre país em disputa, aparece a nota da disputa.

## Guardado para depois
- Caixa de sugestões (2026-12-25): fazer, juntando a semana inteira num arquivo que chegue ao Claude pelo GitHub ou outro lugar. Não usar o Drive nem o e-mail dele; ele não quer participar: o Claude lê, anota e conta. Em 2026-12-26 ele autorizou o envio trancado pelo ntfy.sh (desenho em `planos/CAIXA_DE_SUGESTOES.md`). O serviço recusa envios de páginas da web; o destino novo espera a escolha dele.
