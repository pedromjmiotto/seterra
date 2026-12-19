# PeTerra: próximos 500 itens

Planejamento, sem código. Nada aqui está feito. Antes de cada item virar trabalho, confirmar com o usuário o que vale a pena.

- 🐞 correção de bug · ⚡ desempenho · 🗺️ mapa e visual · 🎮 jogo e modos · 🧩 quizzes novos · 📚 dados e fontes · ♿ acessibilidade e idiomas · 🏅 progresso e motivação · 🧪 testes, build e publicação
- Continua o `docs/planos/PLANO_200.md` (itens 101 a 300). Os itens 1 a 500 deste arquivo são novos.
- Regra do projeto: dado novo só entra com fonte aberta registrada em `DATA_SOURCES.md`.

## 🐞 Correções de bug (1–60)
1. 🐞 Revisar o cálculo de acerto quando o usuário toca duas vezes rápido no mesmo país. — ✔ conferido no código: sem correção a fazer
2. 🐞 Impedir que o cronômetro continue depois de o quiz terminar pelo botão de voltar. — ✔ conferido no código: sem correção a fazer
3. 🐞 Garantir que o progresso não duplique quando o usuário recarrega a página no meio de um quiz. — ✔ conferido no código: sem correção a fazer
4. 🐞 Conferir o contador de acertos ao trocar a dificuldade no meio de uma partida. — ✔ conferido no código: sem correção a fazer
5. 🐞 Tratar o caso de lista de respostas vazia nos quizzes de capitais. — ✔ conferido no código: sem correção a fazer
6. 🐞 Corrigir a ordem das opções quando o idioma muda no meio do quiz. — ✔ conferido no código: sem correção a fazer
7. 🐞 Evitar que o botão "Voltar" do Android feche o app dentro de um quiz sem perguntar. — ✅ corrigido na 0.50.1
8. 🐞 Revisar o arredondamento das porcentagens na tela de estatísticas. — ✅ corrigido na 0.50.1
9. 🐞 Impedir que a importação de progresso aceite números negativos. — ✅ corrigido na 0.50.1
10. 🐞 Conferir o recorde quando dois tempos são iguais. — ✔ conferido no código: sem correção a fazer
11. 🐞 Corrigir sobreposição do nome do país com o botão de voltar em telas estreitas. — ✔ conferido no código: sem correção a fazer
12. 🐞 Garantir que o desafio diário sorteie o mesmo quiz para todos no mesmo dia. — ✔ conferido no código: sem correção a fazer
13. 🐞 Revisar o fuso horário usado para virar o dia do desafio diário. — ✔ conferido no código: sem correção a fazer
14. 🐞 Conferir a sequência de dias quando o usuário joga à meia-noite. — ✅ corrigido na 0.50.1
15. 🐞 Impedir que o modo de digitação aceite espaço extra no início do nome. — ✔ conferido no código: sem correção a fazer
16. 🐞 Tratar acentos ao comparar respostas digitadas (ex.: "Sao Paulo" e "São Paulo"). — ✔ conferido no código: sem correção a fazer
17. 🐞 Corrigir o foco do teclado depois de fechar uma caixa de confirmação. — ✔ conferido no código: sem correção a fazer
18. 🐞 Garantir que a tecla Esc feche todas as janelas abertas, não só a última. — ✔ conferido no código: sem correção a fazer
19. 🐞 Revisar o texto quando a lista de quizzes do domínio está vazia. — ✔ conferido no código: sem correção a fazer
20. 🐞 Corrigir a exibição de nomes muito longos no cabeçalho de telas pequenas. — ✅ corrigido na 0.50.1
21. 🐞 Impedir que a tela de estudo seja trocada enquanto uma ficha está carregando. — ✔ conferido no código: sem correção a fazer
22. 🐞 Evitar erro quando o localStorage está cheio no celular. — ✅ corrigido na 0.50.1
23. 🐞 Mostrar aviso claro quando o arquivo de importação não existe mais. — ✅ corrigido na 0.50.1
24. 🐞 Conferir o ícone de cada quiz no tema escuro. — ⏳ só dá para conferir olhando no celular
25. 🐞 Corrigir o contraste de texto pequeno sobre o mapa realista. — ⏳ só dá para conferir olhando no celular
26. 🐞 Revisar a rolagem das listas longas em telas com barra de navegação do Android. — ⏳ só dá para conferir olhando no celular
27. 🐞 Conferir se o service worker limpa o cache antigo após atualização. — ✔ conferido no código: sem correção a fazer
28. 🐞 Impedir que o banner de nova versão apareça duas vezes. — ✔ conferido no código: sem correção a fazer
29. 🐞 Tratar erro de rede ao baixar uma ficha que não está no cache offline. — ✔ conferido no código: sem correção a fazer
30. 🐞 Corrigir a tradução de textos que ainda aparecem em português na versão em espanhol. — ✔ conferido no código: sem correção a fazer
31. 🐞 Corrigir a tradução de textos que ainda aparecem em português na versão em inglês. — ✔ conferido no código: sem correção a fazer
32. 🐞 Revisar nomes de estados brasileiros nos três idiomas. — ✔ conferido no código: sem correção a fazer
33. 🐞 Conferir a ordem alfabética das listas de nomes em cada idioma. — ✔ conferido no código: sem correção a fazer
34. 🐞 Impedir que o zoom do mapa saia do limite ao girar o celular. — ✔ conferido no código: sem correção a fazer
35. 🐞 Garantir que a lupa não aumente a fronteira além do vizinho nos casos de ilhas juntas. — ⏳ só dá para conferir olhando no celular
36. 🐞 Corrigir o traço de ilhas que some em alguns zooms intermediários. — ⏳ só dá para conferir olhando no celular
37. 🐞 Revisar a seta de rótulo quando o país está na borda do mapa. — ✔ conferido no código: sem correção a fazer
38. 🐞 Impedir que o rótulo revelado fique fora da tela em países do Pacífico. — ✅ corrigido na 0.50.1
39. 🐞 Corrigir o cálculo do centro de países partidos pela linha de data. — ✔ conferido no código: sem correção a fazer
40. 🐞 Revisar a cópia do mapa mundial quando a janela é muito estreita. — ⏳ só dá para conferir olhando no celular
41. 🐞 Conferir o clique em regiões de geometria inválida nos dados de origem. — ✔ conferido no código: sem correção a fazer
42. 🐞 Corrigir a seleção de vizinhos quando um país não tem fronteira terrestre. — ✔ conferido no código: sem correção a fazer
43. 🐞 Impedir que a pergunta "qual é o maior" repita dois países iguais. — ✅ corrigido na 0.50.1
44. 🐞 Garantir que a rota mais curta não use o mesmo ponto de partida e chegada. — ✔ conferido no código: sem correção a fazer
45. 🐞 Revisar a distância usada na pergunta de rota para países muito pequenos. — ✔ conferido no código: sem correção a fazer
46. 🐞 Corrigir o texto do botão "Próximo" em espanhol. — ✔ conferido no código: sem correção a fazer
47. 🐞 Impedir que a tecla de volume mude o som do jogo sem aviso. — ✔ conferido no código: sem correção a fazer
48. 🐞 Revisar a animação de piscar quando o erro é repetido seguido. — ✔ conferido no código: sem correção a fazer
49. 🐞 Corrigir o registro de estatística quando o quiz é abandonado no meio. — ✔ conferido no código: sem correção a fazer
50. 🐞 Garantir que "zerar progresso" também limpe o recorde de contrarrelógio. — ✅ corrigido na 0.50.1
51. 🐞 Conferir o botão de compartilhar em navegadores sem suporte à API. — ✔ conferido no código: sem correção a fazer
52. 🐞 Impedir que o modo tela cheia fique preso depois de sair do quiz. — ✔ conferido no código: sem correção a fazer
53. 🐞 Corrigir a leitura de números grandes nas estatísticas (separador de milhar). — ✔ conferido no código: sem correção a fazer
54. 🐞 Revisar o texto de "nenhum dado" quando um continente não tem cidades. — ✔ conferido no código: sem correção a fazer
55. 🐞 Garantir que o tamanho grande do texto não corte botões. — ⏳ só dá para conferir olhando no celular
56. 🐞 Conferir o contraste do modo daltonismo nos rótulos de vizinhos. — ⏳ só dá para conferir olhando no celular
57. 🐞 Tratar nome de arquivo inválido na exportação de progresso. — ✔ conferido no código: sem correção a fazer
58. 🐞 Revisar o limite de caracteres do campo de busca. — ✅ corrigido na 0.50.1
59. 🐞 Corrigir a busca que ignora acentos maiúsculos. — ✔ conferido no código: sem correção a fazer
60. 🐞 Garantir que a busca funcione sem internet em todos os idiomas. — ✔ conferido no código: sem correção a fazer

## ⚡ Desempenho (61–100)
61. ⚡ Medir o tempo de desenho de cada mapa em um celular de entrada. ✅ medido em celular lento simulado (0.55.0): Rússia 2,8→2,1 s, mundo 1,5→1,2 s
62. ⚡ Dividir o geometria do Canadá em partes carregadas sob demanda. ✅ arquivo do Canadá caiu de 1,5 MB para 0,8 MB; não foi dividido, o quiz usa as 13 partes
63. ⚡ Simplificar os contornos dos estados quando o zoom está baixo. ✅ contorno leve com zoom baixo (0.55.0)
64. ⚡ Usar uma versão mais leve dos mapas de continente no zoom de visão geral. ✅ contorno leve nos mapas de continente (0.55.0)
65. ⚡ Carregar as fichas de país só quando o usuário abre a tela. ✅ já era assim: Estudo e Extras só carregam quando abertos
66. ⚡ Reduzir o tamanho do arquivo de estados da Rússia. ✅ 2,6 MB para 1,0 MB
67. ⚡ Reduzir o tamanho do arquivo de estados do Brasil. ✅ 724 KB para 320 KB
68. ⚡ Reduzir o tamanho do arquivo de estados da China. ✅ 1,0 MB para 436 KB
69. ⚡ Fazer o relevo realista ser gerado em segundo plano. ✅ feito em pedaços, sem travar o toque (0.56.0)
70. ⚡ Evitar recalcular o enquadramento quando só o idioma muda. ✅ já era assim: o idioma se troca fora do mapa
71. ⚡ Guardar em memória os caminhos já desenhados de um mapa. ✅ já era assim enquanto o mapa está aberto; entre telas não guarda
72. ⚡ Trocar o recálculo de rótulos por cálculo só nos rótulos visíveis. ✅ já era assim: só mede os nomes das cidades que estão na tela
73. ⚡ Usar `will-change` só durante o gesto, para não gastar memória à toa. ✅ 0.56.0
74. ⚡ Medir a memória usada depois de abrir vários quizzes em sequência. ✅ medido: cerca de 36 MB estáveis depois de 3 rodadas de quizzes
75. ⚡ Liberar a memória do mapa anterior ao trocar de quiz. ✅ conferido: a memória volta, sem vazamento
76. ⚡ Pré-carregar o próximo quiz em segundo plano. ✅ o app parado traz o mapa do mundo e o modo domínio (0.56.0)
77. ⚡ Reduzir o número de nós SVG do mapa de cidades. ✅ vizinhos num desenho só (0.56.0)
78. ⚡ Agrupar cidades muito próximas em um só ponto no zoom baixo. — não feito: juntar cidades esconderia o alvo do quiz; tocar em pontos sobrepostos já funciona
79. ⚡ Evitar que o clique espere o desenho terminar. ✅ medido: 27 ms em celular lento simulado
80. ⚡ Usar `requestIdleCallback` para tarefas que não são urgentes. ✅ usado no pré-carregamento (0.56.0)
81. ⚡ Revisar o tamanho dos arquivos JSON usados na tela inicial. ✅ revisado; telas de estatísticas, Sobre e códigos saíram do arquivo inicial (0.56.1)
82. ⚡ Comprimir os arquivos de dados no build (gzip ou brotli). ✅ já era assim: o app publicado sai minificado, mapas em TopoJSON
83. ⚡ Medir o tempo de abertura do app do zero, sem cache. ✅ medido em celular lento simulado: primeira tela em 0,3 s sem cache, servidor local
84. ⚡ Reduzir o tamanho do pacote inicial separando as telas raramente usadas. ✅ 0.56.1
85. ⚡ Carregar a fonte de dislexia só quando ela é ativada. ✅ já era assim: o navegador só lê a fonte quando ligada (mas ela fica guardada para usar sem internet)
86. ⚡ Carregar as imagens de bandeira só quando aparecem. ✅ as bandeiras da lista só carregam quando aparecem (0.56.1)
87. ⚡ Converter imagens de bandeira para formato mais leve. — não feito: as bandeiras são SVG e já viajam compactadas; converter precisa de ferramenta nova
88. ⚡ Revisar o cache do service worker para não baixar tudo de novo a cada versão. ✅ já era assim: só os arquivos que mudam são baixados de novo
89. ⚡ Baixar só as partes da atualização, não o app inteiro. ✅ já era assim no site e no APK; o .exe baixa inteiro
90. ⚡ Reduzir o pré-cache de 36 MB para só o essencial. — não feito: baixar menos quebra o uso sem internet; precisa de decisão do usuário
91. ⚡ Deixar o modo offline funcionar com os dados já baixados quando a rede cai. ✅ já era assim
92. ⚡ Medir os quadros por segundo no gesto de arraste. ✅ medido no Galaxy M32: 57 a 60 quadros por segundo
93. ⚡ Evitar eventos repetidos de redimensionamento da janela. ✅ já era assim: o mapa reage uma vez por quadro
94. ⚡ Usar debounce na busca enquanto o usuário digita. — não precisa: a busca filtra uma lista curta na hora
95. ⚡ Limitar a quantidade de animações ao mesmo tempo. — não precisa: há só duas animações curtas
96. ⚡ Desligar o globo animado quando a tela não está visível. ✅ já era assim: o globo é um desenho parado
97. ⚡ Parar o som quando a aba está em segundo plano. ✅ 0.56.1
98. ⚡ Revisar o uso de `localStorage` em laço, que é lento. — não precisa: cada resposta grava um registro pequeno
99. ⚡ Guardar as estatísticas em um único registro, em vez de muitos. ✅ já era assim: um registro só
100. ⚡ Medir o tempo de exportação de progresso com muitos dados. ✅ medido: 19 ms com 3000 registros

## 🗺️ Mapa e visual (101–150)
101. 🗺️ Revisar as fronteiras que aparecem com círculo vermelho nas fotos enviadas (Saara Ocidental, Peru). ✅ o círculo era o marcador do "Qual é o país marcado?"; agora só aparece em país minúsculo (0.57.0)
102. 🗺️ Descobrir por que o círculo vermelho aparece em volta do país alvo e decidir se fica. ✅ marcador de país pequeno aparecia em todos; agora só nos minúsculos (0.57.0)
103. 🗺️ Corrigir a fronteira entre Marrocos e Saara Ocidental. ✅ Saara Ocidental inteiro, com opção de ponto de vista (0.58.0)
104. 🗺️ Corrigir a fronteira entre Peru e Bolívia no mapa da América do Sul. ✅ a fronteira está certa; o que cortava era o círculo
105. 🗺️ Revisar as fronteiras com linhas grossas e finas misturadas. ✅ o contorno preso no toque já tinha sido corrigido
106. 🗺️ Revisar países com vazio no meio, como se fosse mar. ✅ conferido nos dados: não há vazio, só o do polo
107. 🗺️ Mostrar a legenda de cores só quando o usuário pede. ✅ 0.57.0
108. 🗺️ Adicionar uma bússola discreta no mapa. ✅ 0.57.0
109. 🗺️ Adicionar escala de distância no mapa de estados. ✅ já existia
110. 🗺️ Mostrar a latitude e longitude do ponto tocado, em modo estudo. ✅ 0.57.0
111. 🗺️ Deixar o mar com uma cor diferente da terra no tema claro. ✅ já era assim
112. 🗺️ Adicionar um contorno mais forte para o país que o usuário toca. ✅ 0.57.0
113. 🗺️ Destacar o continente inteiro quando o quiz é de continente. ✅ já era assim: o resto fica em verde escuro
114. 🗺️ Mostrar os vizinhos em verde escuro em todos os mapas de quiz. ✅ completado nos quizzes extras (0.57.0)
115. 🗺️ Revisar a cor dos vizinhos no modo daltonismo. ✅ conferido nas cores, sem mudança
116. 🗺️ Mostrar um marcador para países muito pequenos, sem círculo solto. ✅ já era assim: seta no país revelado
117. 🗺️ Trocar o círculo de marcação por um contorno pontilhado. ✅ 0.57.0
118. 🗺️ Permitir escolher o tamanho do marcador de país pequeno. ✅ 0.57.0
119. 🗺️ Mostrar os nomes das ilhas maiores em mapa de Oceania. ✅ no modo estudo (no quiz entregaria respostas) (0.57.0)
120. 🗺️ Revisar o enquadramento inicial da Oceania para não cortar a Nova Zelândia. ✅ conferido: a Nova Zelândia aparece inteira
121. 🗺️ Revisar o enquadramento inicial da Europa para não cortar Islândia. ✅ decidido pela pessoa: a Islândia não precisa aparecer no enquadramento inicial
122. 🗺️ Revisar o enquadramento do Canadá para mostrar todos os territórios. ✅ já era assim: o mapa do Canadá mostra os territórios do norte (conferido na tela)
123. 🗺️ Mostrar o Ártico em mapa separado. ✅ mapa polar do Ártico, centrado no polo, com dado já no projeto (0.62.0)
124. 🗺️ Mostrar a Antártida em mapa separado com aviso de escala. ✅ mapa polar da Antártida, com aviso de escala (0.62.0)
125. 🗺️ Criar um mapa de estados do Brasil sem cortar o Amapá. ✅ margem dos continentes aumentada: o Amapá já não encosta na borda (conferido no computador, 0.62.0)
126. 🗺️ Revisar o mapa de estados da Austrália com os territórios. ✅ dados completos (AU: estados e territórios); falta olhar a tela
127. 🗺️ Revisar o mapa de estados da Índia com os territórios da União. ✅ dados completos (IN: 36 estados e territórios); falta olhar a tela
128. 🗺️ Mostrar o nome do estado no mapa só quando ele é grande o bastante. — não feito
129. 🗺️ Revisar a posição dos rótulos de cidades que se sobrepõem. ✅ já existia: os rótulos se afastam sozinhos (rotulos.ts)
130. 🗺️ Permitir arrastar o rótulo revelado para outro lugar. — não feito
131. 🗺️ Adicionar o modo "mapa limpo", sem rótulos nenhum. ✅ mapa limpo nas Configurações, sem nenhum nome (0.61.0)
132. 🗺️ Trocar a cor de destaque do erro por uma mais suave. ✅ vermelho de erro mais suave (0.60.0)
133. 🗺️ Revisar o brilho do mapa realista no tema escuro. ✅ relevo mais apagado no tema escuro (0.60.0)
134. 🗺️ Revisar a sombra do relevo nas montanhas. — não feito: exige tratar a imagem de relevo
135. 🗺️ Mostrar rios só depois do primeiro acerto de rios. — não feito
136. 🗺️ Mostrar a costa com traço mais fino no zoom alto. ✅ já era assim: o traço da costa não engrossa com o zoom
137. 🗺️ Revisar o estilo dos oceanos em mapa de estados. — não feito
138. 🗺️ Mostrar o traço das fronteiras internas mais discreto no modo estudo. ✅ fronteiras internas discretas no estudo (0.60.0)
139. 🗺️ Revisar o tamanho do texto de rótulo em telas pequenas. — não feito
140. 🗺️ Trocar o nome de país que sai do mapa por um pequeno aviso embaixo. — não feito
141. 🗺️ Permitir zoom com dois dedos também no mapa de domínio. ✅ já era assim: o mapa de domínio usa o mesmo componente, com pinça
142. 🗺️ Resetar o zoom com um toque duplo. ✅ toque duplo volta ao início quando o mapa está aproximado (0.60.0)
143. 🗺️ Mostrar a posição do usuário no mapa de estudo, só com permissão. ✅ botão "Minha posição" no modo estudo, só com permissão (0.61.0; falta testar no celular)
144. 🗺️ Mostrar o nome do país ao passar o dedo, sem tocar. ❌ excluído pela pessoa: estragaria o quiz
145. 🗺️ Revisar o ponto de partida do zoom em mapas de país grande. — não feito
146. 🗺️ Permitir mover o mapa com teclas de seta no computador. ✅ setas do teclado arrastam o mapa (0.60.0)
147. 🗺️ Mostrar o contorno do mapa no tema claro com mais contraste. ✅ fronteiras mais escuras no tema claro (0.60.0)
148. 🗺️ Mostrar uma moldura ao redor do mapa para indicar os limites. ✅ moldura fina em volta do mapa (0.60.0)
149. 🗺️ Revisar a fonte dos rótulos no mapa para cada idioma. — não feito: as fontes são do sistema
150. 🗺️ Permitir ocultar as cidades do mapa de estudo. — não feito: o mapa de estudo não tem cidades

## 🎮 Jogo e modos (151–200)
151. 🎮 Criar um modo "sobrevivência": um erro e acaba.
152. 🎮 Criar um modo "contagem regressiva" com tempo total fixo.
153. 🎮 Criar um modo de revisão que repete só os erros da última partida.
154. 🎮 Mostrar um resumo dos erros mais comuns ao fim do quiz.
155. 🎮 Dar uma dica (primeira letra) no modo digitar.
156. 🎮 Dar uma dica (região) no modo clicar, com uso limitado por partida.
157. 🎮 Criar um modo "duelo" de dois jogadores no mesmo celular.
158. 🎮 Criar um modo de pontuação com bônus por sequência.
159. 🎮 Mostrar a sequência atual de acertos durante o quiz.
160. 🎮 Mostrar uma animação curta ao bater um recorde.
161. 🎮 Permitir pular uma pergunta com penalidade pequena.
162. 🎮 Permitir escolher o número de perguntas em todos os quizzes.
163. 🎮 Embaralhar as opções de resposta só quando o usuário ativa.
164. 🎮 Mostrar a dificuldade real de cada quiz com base em estatística.
165. 🎮 Criar um nível de dificuldade "especialista" que esconde as fronteiras.
166. 🎮 Revisar a dificuldade "com fronteiras" para os continentes grandes.
167. 🎮 Adicionar um nível "fácil" com menos opções por pergunta.
168. 🎮 Mostrar o motivo do erro quando a resposta é de um país vizinho.
169. 🎮 Mostrar uma pergunta de follow-up depois do erro, como ferramenta de revisão.
170. 🎮 Repetir automaticamente os países errados ao fim da partida.
171. 🎮 Usar o sistema de repetição espaçada (Leitner) em todos os quizzes.
172. 🎮 Mostrar o intervalo da próxima revisão de cada item.
173. 🎮 Criar uma tela de "para revisar hoje".
174. 🎮 Permitir pausar o quiz e voltar depois sem perder o progresso.
175. 🎮 Mostrar a contagem de acertos por tentativa, não só o total.
176. 🎮 Permitir escolher se o nome aparece antes ou depois da resposta.
177. 🎮 Dar um som diferente para o último acerto de um quiz.
178. 🎮 Permitir jogar só com teclado, sem mouse ou toque.
179. 🎮 Mostrar a pontuação com estrelas ao fim de cada quiz.
180. 🎮 Criar um modo de quiz cronometrado por continente.
181. 🎮 Criar um modo "cidade mais próxima" com o mapa.
182. 🎮 Criar um modo de ordenar países por tamanho.
183. 🎮 Criar um modo de ordenar países por população.
184. 🎮 Criar um modo de ordenar países por data de independência.
185. 🎮 Criar um modo de escolher a moeda de cada país no mapa.
186. 🎮 Criar um modo de ligar país e idioma com arrastar e soltar.
187. 🎮 Permitir jogar um quiz sem tocar no mapa, só na lista.
188. 🎮 Adicionar tempo extra quando a resposta é rápida.
189. 🎮 Mostrar um resumo do tempo gasto em cada pergunta.
190. 🎮 Permitir apagar o histórico de um modo sem apagar os outros.
191. 🎮 Criar partidas rápidas de 5 perguntas para o celular.
192. 🎮 Criar partidas longas de 50 perguntas para estudo.
193. 🎮 Permitir escolher quais continentes entram no quiz de mundo.
194. 🎮 Permitir criar um quiz personalizado com os países escolhidos.
195. 🎮 Permitir salvar um quiz personalizado para jogar de novo.
196. 🎮 Mostrar a dica do dia no início do app.
197. 🎮 Criar um modo "errados de ontem" com base no desafio diário.
198. 🎮 Mostrar um gráfico de acertos por dia da semana.
199. 🎮 Permitir ver a pergunta de novo depois da resposta, sem contar.
200. 🎮 Revisar o texto de instruções de cada modo para ficar mais claro.

## 🧩 Quizzes novos (201–280)
201. 🧩 Quiz de bandeiras de estados do Brasil.
202. 🧩 Quiz de bandeiras de províncias do Canadá.
203. 🧩 Quiz de bandeiras de estados dos EUA.
204. 🧩 Quiz de bandeiras de regiões da Itália.
205. 🧩 Quiz de bandeiras de províncias da China.
206. 🧩 Quiz de capitais de estados brasileiros.
207. 🧩 Quiz de capitais de províncias do Canadá.
208. 🧩 Quiz de capitais de estados australianos.
209. 🧩 Quiz de capitais de regiões da Rússia.
210. 🧩 Quiz de capitais de províncias da Argentina.
211. 🧩 Quiz de lagos famosos no mapa.
212. 🧩 Quiz de cordilheiras no mapa.
213. 🧩 Quiz de vulcões ativos no mapa.
214. 🧩 Quiz de penínsulas no mapa.
215. 🧩 Quiz de golfos e baías no mapa.
216. 🧩 Quiz de ilhas do Caribe no mapa.
217. 🧩 Quiz de ilhas do Pacífico no mapa.
218. 🧩 Quiz de ilhas gregas no mapa.
219. 🧩 Quiz de arquipélagos da Indonésia no mapa.
220. 🧩 Quiz de desertos do mundo no mapa.
221. 🧩 Quiz de florestas tropicais no mapa.
222. 🧩 Quiz de idiomas oficiais por país.
223. 🧩 Quiz de idiomas mais falados por continente.
224. 🧩 Quiz de religiões majoritárias por país.
225. 🧩 Quiz de sistemas de governo por país.
226. 🧩 Quiz de datas de independência.
227. 🧩 Quiz de organizações internacionais por país.
228. 🧩 Quiz de membros da União Europeia no mapa.
229. 🧩 Quiz de membros do Mercosul no mapa.
230. 🧩 Quiz de membros da OPEP no mapa.
231. 🧩 Quiz de países sem saída para o mar.
232. 🧩 Quiz de países que fazem fronteira com mais países.
233. 🧩 Quiz de países com mais fusos horários.
234. 🧩 Quiz de países de língua portuguesa no mundo.
235. 🧩 Quiz de países de língua francesa no mundo.
236. 🧩 Quiz de países de língua árabe no mundo.
237. 🧩 Quiz de países de língua espanhola no mundo.
238. 🧩 Quiz de países com dois idiomas oficiais.
239. 🧩 Quiz de países com mais de três idiomas oficiais.
240. 🧩 Quiz de cidades mais populosas por país.
241. 🧩 Quiz de cidades-capitais que não são as maiores.
242. 🧩 Quiz de capitais históricas.
243. 🧩 Quiz de capitais que mudaram de lugar.
244. 🧩 Quiz de rios mais longos por continente.
245. 🧩 Quiz de rios que passam por mais de um país.
246. 🧩 Quiz de deltas famosos no mapa.
247. ✅ 🧩 Quiz de montanhas mais altas por país.
248. ✅ 🧩 Quiz de picos de cada continente.
249. ✅ 🧩 Quiz de pontos turísticos famosos no mapa.
250. ✅ 🧩 Quiz de sítios do Patrimônio Mundial no mapa.
251. ✅ 🧩 Quiz de comidas típicas por país.
252. ✅ 🧩 Quiz de animais símbolo por país.
253. ✅ 🧩 Quiz de esportes nacionais por país.
254. ✅ 🧩 Quiz de instrumentos musicais típicos por país.
255. ✅ 🧩 Quiz de danças típicas por país.
256. ✅ 🧩 Quiz de moedas antigas de países que mudaram de nome.
257. ✅ 🧩 Quiz de nomes antigos de países.
258. ✅ 🧩 Quiz de países que mudaram de nome nos últimos 50 anos.
259. ✅ 🧩 Quiz de fronteiras que mudaram depois de 1990.
260. ✅ 🧩 Quiz de países que deixaram de existir.
261. 🧩 Quiz de territórios dependentes no mapa.
262. 🧩 Quiz de territórios ultramarinos da França no mapa.
263. 🧩 Quiz de territórios do Reino Unido no mapa.
264. 🧩 Quiz de ilhas que pertencem a outro país.
265. 🧩 Quiz de países sem exército.
266. ✅ 🧩 Quiz de países com fronteira com o Brasil.
267. ✅ 🧩 Quiz de países com fronteira com a China.
268. ✅ 🧩 Quiz de países com fronteira com a Rússia.
269. ✅ 🧩 Quiz de países com fronteira com a Índia.
270. ✅ 🧩 Quiz de países com fronteira com a Alemanha.
271. 🧩 Quiz de países com costa no mar Mediterrâneo.
272. 🧩 Quiz de países com costa no oceano Índico.
273. 🧩 Quiz de países com costa no mar Negro.
274. 🧩 Quiz de países com costa no mar do Caribe.
275. 🧩 Quiz de países com costa no mar Báltico.
276. ✅ 🧩 Quiz de estreitos famosos no mapa.
277. ✅ 🧩 Quiz de canais artificiais no mapa.
278. 🧩 Quiz de cidades portuárias mais movimentadas.
279. 🧩 Quiz de aeroportos internacionais por cidade.
280. ✅ 🧩 Quiz de ferrovias famosas no mapa.

## 📚 Dados e fontes (281–320)
281. 📚 Verificar a população de cada país contra uma fonte oficial e registrar a data.
282. 📚 Atualizar as populações de países que mudaram muito desde 2020.
283. 📚 Registrar a fonte de cada capital no `DATA_SOURCES.md`.
284. 📚 Revisar os nomes de capitais marcados para revisão.
285. 📚 Completar os nomes locais de países que ainda não têm entrada.
286. 📚 Completar os nomes locais de estados brasileiros.
287. 📚 Completar os nomes locais de províncias canadenses.
288. 📚 Preencher a população de cidades que hoje não têm dado.
289. 📚 Reduzir as 478 unidades com menos de 50 cidades.
290. 📚 Zerar as 39 unidades sem nenhuma cidade ou esconder se não houver fonte.
291. 📚 Revisar os vizinhos de cada país contra uma fonte aberta.
292. 📚 Revisar a lista de moedas de cada país.
293. 📚 Revisar a lista de idiomas oficiais de cada país.
294. 📚 Criar um script que confere a integridade de todos os JSON.
295. 📚 Criar um teste que falha se algum país não tiver bandeira.
296. 📚 Criar um teste que falha se algum nome não tiver tradução.
297. 📚 Criar um teste que falha se um arquivo de dado não tiver fonte.
298. 📚 Revisar a licença de cada bandeira de estado.
299. 📚 Trocar bandeiras com licença incerta por outras de licença livre.
300. 📚 Registrar a data de download de cada arquivo de dado.
301. 📚 Gerar automaticamente a lista de fontes a partir dos scripts.
302. 📚 Documentar como atualizar cada tipo de dado.
303. 📚 Criar um arquivo de versão de dados separado da versão do app.
304. 📚 Guardar o histórico de mudanças de cada dado.
305. 📚 Revisar os dados de montanhas com altitudes de fontes diferentes.
306. 📚 Revisar os dados de desertos com áreas de fontes diferentes.
307. 📚 Revisar os dados de mares com nomes de fontes diferentes.
308. 📚 Padronizar os nomes de rios entre os três idiomas.
309. 📚 Padronizar os nomes de montanhas entre os três idiomas.
310. 📚 Padronizar os nomes de cidades entre os três idiomas.
311. 📚 Revisar o uso de nomes vindos do modelo, marcados como revisão.
312. 📚 Diminuir o número de nomes marcados para revisão.
313. 📚 Revisar os dados do modo domínio dos EUA.
314. 📚 Completar a ficha de cada país com dado de área.
315. 📚 Completar a ficha de cada país com dado de PIB.
316. 📚 Completar a ficha de cada país com dado de expectativa de vida.
317. 📚 Completar a ficha de cada país com dado de IDH.
318. 📚 Mostrar a data de cada dado na ficha.
319. 📚 Criar uma tela de créditos com todas as fontes.
320. 📚 Permitir abrir a fonte de cada dado a partir da ficha.

## ♿ Acessibilidade e idiomas (321–360)
321. ♿ Conferir o contraste de todos os textos com ferramenta automática.
322. ♿ Garantir que todos os botões tenham nome para leitor de tela.
323. ♿ Garantir que o mapa seja lido por leitor de tela como lista.
324. ♿ Permitir navegar o mapa só com teclado.
325. ♿ Mostrar o foco visível em todos os elementos interativos.
326. ♿ Revisar a ordem de foco em telas com muitos botões.
327. ♿ Revisar o tamanho mínimo de área de toque em todos os botões.
328. ♿ Permitir aumentar o texto além do modo grande.
329. ♿ Revisar as cores do modo daltonismo em todas as telas.
330. ♿ Testar o app com leitor de tela no Android.
331. ♿ Testar o app com leitor de tela no navegador.
332. ♿ Adicionar legendas aos sons de acerto e erro.
333. ♿ Permitir desligar o efeito de piscar.
334. ♿ Revisar textos que dependem só de cor para indicar resultado.
335. ♿ Acrescentar ícone junto da cor de acerto e erro.
336. ♿ Revisar a tradução de todas as mensagens de erro.
337. ♿ Traduzir as instruções de cada tela para espanhol.
338. ♿ Traduzir as instruções de cada tela para inglês.
339. ♿ Traduzir todos os nomes de quiz para espanhol.
340. ♿ Traduzir todos os nomes de quiz para inglês.
341. ♿ Revisar a grafia de nomes em português do Brasil e de Portugal.
342. ♿ Permitir escolher português de Portugal como idioma.
343. ♿ Permitir escolher francês como idioma.
344. ♿ Permitir escolher italiano como idioma.
345. ♿ Permitir escolher alemão como idioma.
346. ♿ Conferir a formatação de números em cada idioma.
347. ♿ Conferir a formatação de datas em cada idioma.
348. ♿ Revisar o texto que sai do idioma quando é longo demais.
349. ♿ Testar o app em idioma com escrita da direita para a esquerda.
350. ♿ Revisar os nomes em alfabeto não latino para transliteração.
351. ♿ Permitir reduzir a velocidade das animações sem desligá-las.
352. ♿ Revisar o modo de contraste alto no tema claro.
353. ♿ Permitir escolher a cor de foco.
354. ♿ Revisar o tamanho de toque dos switches de configuração.
355. ♿ Trocar o texto "Sim/Não" por um rótulo claro em cada chave.
356. ♿ Revisar a legenda de ícones da tela inicial.
357. ♿ Revisar o nome dos botões de ícone para cada idioma.
358. ♿ Testar o app com zoom de 200% do sistema.
359. ♿ Garantir que nenhuma tela corte texto em zoom de 200%.
360. ♿ Adicionar uma página de ajuda com atalhos de teclado.

## 🏅 Progresso e motivação (361–400)
361. 🏅 Criar conquistas para cada quiz concluído pela primeira vez.
362. 🏅 Criar conquista para 100 acertos seguidos.
363. 🏅 Criar conquista para visitar todos os continentes.
364. 🏅 Criar conquista para zerar um quiz sem erros.
365. 🏅 Criar conquista para 30 dias seguidos de desafio.
366. 🏅 Criar conquista para usar o modo lupa.
367. 🏅 Criar conquista para usar o modo daltonismo.
368. 🏅 Criar conquista para aprender 50 capitais.
369. 🏅 Criar conquista para aprender 100 bandeiras.
370. 🏅 Mostrar as conquistas em uma única tela de troféus.
371. 🏅 Mostrar uma barra de progresso geral do mundo.
372. 🏅 Mostrar uma barra de progresso por continente.
373. 🏅 Mostrar uma previsão de quanto falta para zerar um quiz.
374. 🏅 Mostrar o total de países aprendidos por semana.
375. 🏅 Criar metas semanais que o usuário escolhe.
376. 🏅 Avisar quando uma meta semanal foi cumprida.
377. 🏅 Mostrar um resumo do mês ao fim do mês.
378. 🏅 Permitir compartilhar o resumo do mês como imagem.
379. 🏅 Revisar o texto do compartilhamento para ficar claro.
380. 🏅 Criar um "país do dia" que aparece na tela inicial.
381. 🏅 Criar uma curiosidade do dia com fonte registrada.
382. 🏅 Mostrar a sequência de dias de forma discreta.
383. 🏅 Dar uma segunda chance no desafio do dia se o usuário perder a sequência.
384. 🏅 Mostrar o progresso do desafio diário em barra.
385. 🏅 Criar um placar de recordes pessoais por quiz.
386. 🏅 Mostrar o recorde anterior ao bater um novo recorde.
387. 🏅 Mostrar quanto tempo o usuário está estudando por semana.
388. 🏅 Dar um certificado simples ao zerar o mundo inteiro.
389. 🏅 Permitir escolher um avatar com ícones desenhados.
390. 🏅 Mostrar o nível do jogador com base em acertos.
391. 🏅 Mostrar um nível por quiz, não só global.
392. 🏅 Revisar a mensagem de fim de quiz para não ser repetitiva.
393. 🏅 Criar mensagens de encorajamento depois de uma sequência de erros.
394. 🏅 Evitar mensagens de culpa quando a sequência acaba.
395. 🏅 Permitir desligar todas as mensagens de incentivo.
396. 🏅 Mostrar o tempo médio por pergunta nas estatísticas.
397. 🏅 Mostrar o quiz mais jogado de todos.
398. 🏅 Mostrar o quiz com mais erros.
399. 🏅 Sugerir o próximo quiz com base no progresso.
400. 🏅 Permitir ver o histórico de partidas de um quiz.

## 🧪 Testes, build e publicação (401–440)
401. 🧪 Criar testes de ponta a ponta para o fluxo de cada quiz principal.
402. 🧪 Criar teste de regressão para cada bug corrigido na lista acima.
403. 🧪 Criar teste de visual para as telas principais.
404. 🧪 Criar teste de desempenho do desenho do mapa mundial.
405. 🧪 Criar teste de desempenho do desenho do mapa do Canadá.
406. 🧪 Criar teste de tamanho máximo do pacote de build.
407. 🧪 Falhar o build se o pacote passar do limite de tamanho.
408. 🧪 Criar teste de acessibilidade automático nas telas principais.
409. 🧪 Criar teste de tradução que confere se todas as chaves existem em cada idioma.
410. 🧪 Criar teste que confere se todo quiz tem fonte registrada.
411. 🧪 Criar teste de importação e exportação de progresso com dados reais.
412. 🧪 Criar teste de migração de progresso entre versões.
413. 🧪 Criar teste de atualização do service worker.
414. 🧪 Criar teste offline com a rede desligada.
415. 🧪 Testar o app em três tamanhos de tela: celular, tablet e computador.
416. 🧪 Testar o app em Chrome, Firefox e Edge.
417. 🧪 Testar o app no Samsung Internet.
418. 🧪 Testar o APK em dois aparelhos Android diferentes.
419. 🧪 Testar o executável do Windows em tela de 1366×768.
420. 🧪 Montar um roteiro de teste manual para cada versão.
421. 🧪 Registrar em um arquivo os resultados de cada teste manual.
422. 🧪 Automatizar a geração de capturas de tela para a página de cada versão.
423. 🧪 Criar um script que publica o APK e a página na mesma ordem sempre.
424. 🧪 Criar um script que confere a assinatura do APK antes de publicar.
425. 🧪 Criar um script que confere se o `assetlinks.json` bate com o certificado.
426. 🧪 Criar um checklist de release com todos os passos.
427. 🧪 Gerar as notas de versão automaticamente a partir do `PROGRESS.md`.
428. 🧪 Criar um canal de versão beta para testes antes da versão final.
429. 🧪 Permitir ao usuário escolher entre versão estável e beta.
430. 🧪 Criar um registro de erros do app, guardado só no aparelho.
431. 🧪 Permitir exportar o registro de erros para enviar ao desenvolvedor.
432. 🧪 Revisar a política de privacidade do app.
433. 🧪 Garantir que o app não coleta dado pessoal sem aviso.
434. 🧪 Revisar as permissões do APK e remover as que não são usadas.
435. 🧪 Revisar o tamanho do APK e reduzir o que não é usado.
436. 🧪 Revisar a versão mínima do Android suportada.
437. 🧪 Criar um guia de contribuição para o repositório.
438. 🧪 Criar um modelo de relatório de bug para o repositório.
439. 🧪 Documentar a arquitetura do app em um só arquivo.
440. 🧪 Remover código morto identificado pelo analisador do projeto.

## Aprimoramento geral e manutenção (441–500)
441. 🎮 Revisar o tempo de carregamento de cada tela com dados reais.
442. 🎮 Dividir o arquivo `App.tsx` em telas separadas.
443. 🎮 Dividir o arquivo `GeoMap.tsx` em partes menores.
444. 🎮 Revisar nomes de funções que não dizem o que fazem.
445. 🎮 Remover componentes que não são mais usados.
446. 🎮 Padronizar o uso de textos fixos e textos traduzidos.
447. 🎮 Criar um único lugar para as cores do app.
448. 🎮 Criar um único lugar para os espaçamentos do app.
449. 🎮 Revisar o uso de `localStorage` em um módulo só.
450. 🎮 Criar uma camada única de leitura e escrita do progresso.
451. 🎮 Validar os dados de progresso ao ler, para não quebrar com dado antigo.
452. 🎮 Criar versão do formato do progresso para facilitar migrações.
453. 🎮 Revisar o tratamento de erro em todas as chamadas de dados.
454. 🎮 Mostrar uma mensagem amigável quando algum dado falhar ao carregar.
455. 🎮 Criar uma tela de diagnóstico para o suporte, sem dado pessoal.
456. 🎮 Revisar os tipos TypeScript de todos os dados de quiz.
457. 🎮 Remover o uso de `any` que ainda existe no código.
458. 🎮 Revisar o uso de `as` para forçar tipos sem checagem.
459. 🎮 Revisar os avisos do lint e zerá-los.
460. 🎮 Revisar o tamanho das funções mais longas.
461. 🎮 Criar um componente padrão para todos os botões de lista.
462. 🎮 Criar um componente padrão para todas as telas com cabeçalho.
463. 🎮 Revisar o uso de animações com CSS em vez de JavaScript.
464. 🎮 Revisar a transição entre telas para não piscar.
465. 🎮 Melhorar a animação do globo na tela inicial.
466. 🎮 Permitir trocar o globo por um fundo simples.
467. 🎮 Revisar o tamanho do ícone do app em todas as resoluções.
468. 🎮 Criar ícones de quiz desenhados com um só estilo.
469. 🎮 Revisar o espaçamento de todas as telas em tela pequena.
470. 🎮 Revisar a cor do botão de voltar em todas as telas.
471. 🎮 Revisar a ordem dos botões na tela inicial pelo uso.
472. 🎮 Permitir reorganizar os modos da tela inicial.
473. 🎮 Permitir esconder modos que o usuário não usa.
474. 🎮 Revisar a navegação entre estudo e treino.
475. 🎮 Criar um atalho para continuar o último quiz.
476. 🎮 Lembrar a última aba aberta em cada tela.
477. 🎮 Revisar o texto da tela "Sobre" e os créditos.
478. 🎮 Revisar as políticas de dados no texto da tela "Sobre".
479. 🎮 Adicionar número de versão do app e de dados na tela "Sobre".
480. 🎮 Criar uma tela de novidades que mostra a última versão.
481. 🎮 Mostrar as novidades só uma vez por versão.
482. 🎮 Permitir ler o histórico de versões no app.
483. 🎮 Revisar o aviso de nova versão para não cobrir o conteúdo.
484. 🎮 Permitir adiar o aviso de nova versão.
485. 🎮 Revisar a forma como o app pede para ser instalado.
486. 🎮 Criar um aviso de instalação só depois de algum uso.
487. 🎮 Permitir instalar o app como atalho no computador.
488. 🎮 Revisar o modo tela cheia no celular.
489. 🎮 Revisar a orientação da tela em tablets.
490. 🎮 Criar um layout específico para tablets.
491. 🎮 Criar um layout específico para telas grandes de computador.
492. 🎮 Revisar o uso de espaço em telas muito largas.
493. 🎮 Permitir ajustar o tamanho do mapa na tela.
494. 🎮 Revisar o modo de digitação no teclado virtual do celular.
495. 🎮 Revisar a correção automática que altera respostas digitadas.
496. 🎮 Revisar o botão de enviar no teclado virtual.
497. 🎮 Criar um atalho de teclado para o desafio diário.
498. 🎮 Revisar os atalhos de teclado já existentes.
499. 🎮 Revisar o texto de todos os erros do app para ficar claro.
500. 🎮 Fazer uma revisão geral de todas as telas antes de qualquer versão maior.

## Aprovações do usuário (bloco 151–200 e pontuação)

Aprovado pelo usuário em 2026-12-14. Nada disto está implementado ainda.

- **151, 153, 154, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 168, 169, 170, 172, 173, 174, 175, 176, 177, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200: aprovados.**
- **152 (contagem regressiva), com regra nova:** só fica disponível depois que a pessoa completa o quiz inteiro pelo menos uma vez. Depois, o desafio é terminar o quiz mais rápido do que o recorde pessoal dela. Não usar tempo fixo.
- **155, 156, 161, 165, 166, 168, 169 (ajuda e dificuldade):** aprovados.
- **167 (nível fácil com menos opções):** reprovado.
- **171, 172, 173, 170 (revisão e estudo):** aprovados.
- **158, 159, 179 (pontuação e motivação):** aprovados.
- **182, 183, 184, 185, 186, 187, 194, 195 (novos quizzes):** aprovados.
- **Nova ideia de pontuação, aprovada como princípio (valores são exemplo, não regra):** o total de pontos depende dos recursos usados:
  - Com fronteiras e com dica: 25% dos pontos.
  - Com fronteiras e sem dica: 50%.
  - Sem fronteiras e com dica: 75%.
  - Sem fronteiras e sem dica: 100%.
- **Itens que eu tinha marcado como "não recomendo agora" (183, 185 e 178):** o usuário quer ver a proposta de novo, com mais detalhes. Motivo anotado antes, de forma vaga: 183 e 185 dependem de dados novos de fonte aberta (população e moeda), que ainda não estão no projeto; 178 (jogar só com teclado) mexe em todas as telas e é trabalho grande.
- **155 (dica da primeira letra no digitar)** e **156 (dica de região no clicar, 2 por partida)**: implementados, sem publicar (2026-12-14). Dica usada tira o fator de pontos.

## Atualização 2026-12-14 (itens 201 a 221)
- ✅ 211 lagos, 212 cordilheiras, 214 penínsulas, 215 golfos e baías, 216 ilhas do Caribe (só 7 itens), 217 ilhas do Pacífico, 219 ilhas da Indonésia: feitos na 0.69.0.
- ✅ 201 (bandeiras de estados do Brasil) e 203 (bandeiras de estados dos EUA): já existiam no quiz de bandeiras de estados.
- ✅ 220 (desertos): já existia.
- ⏳ 218 ilhas gregas: a fonte tem só 3 ilhas; falta decidir.
- ⏳ 213 vulcões ativos, 221 florestas tropicais, 202, 204 e 205 (bandeiras de províncias), 206 a 210 (capitais de estados e províncias): precisam de decisão ou de download.

## Atualização 2026-12-14 (0.70.0)
- ✅ 206 a 210 capitais de estados e províncias; ✅ 202 bandeiras de províncias do Canadá; ✅ 204 bandeiras de regiões da Itália; ✅ 218 ilhas gregas (14 itens).
- ⏳ 205 bandeiras da China: Wikidata não tem bandeiras para as províncias.
- ⏳ 213 vulcões: fonte é o GVP (Smithsonian); licença a confirmar, e precisa decidir o que é "ativo".
- ⏳ 221 florestas tropicais: a fonte mais completa (WWF ecoregions) tem licença restrita.

## Atualização 2026-12-14 (0.71.0)
- ✅ 213 vulcões: quiz "todos" e quiz "ativos" (última erupção em 2025 ou depois). Fonte: Live Atlas (CC BY 4.0) a partir do Smithsonian GVP.
- ⏳ 205 China: Commons tem só poucas bandeiras de províncias (Tibete, Xinjiang, Hainan, Hong Kong, Macau).
- ⏳ 221 florestas: a fonte aberta é raster (GFW, CC BY 4.0), não polígonos.

- ❌ 221 florestas tropicais: cortado pelo usuário em 2026-12-14.

- ✅ Aba de ajuda (botão ?): feita na 0.72.0. Planejamento em docs/planos/PLANO_AJUDA.md.
- ⏳ 205: só Hong Kong e Macau (licença a conferir); Tibete, Xinjiang e Hainan fora.

## Lote 222–231 (2026-12-14)
- ✅ 222 idioma oficial (já existia). ✅ 224 religião majoritária (2010, Pew via CC BY). ✅ 225 forma de governo. ✅ 226 ano de criação (P571, não é data de independência). ✅ 227 organizações. ✅ 231 sem saída para o mar.
- ⚠ 228, 229, 230: feitos como sim/não em texto, não no mapa (não deu para fazer quiz de mapa agora).
- ❌ 223 idiomas mais falados por continente: sem fonte aberta.

## Lote 232–245 (parte 1, 2026-12-14)
- ✅ 232, 234, 235, 236, 237, 238, 239 feitos na 0.74.0 (dados de countries.json, uma fonte).
- ⏳ 233 fusos horários: countries.json não tem o campo; precisa de fonte.
- ⏳ 240 a 245: a fazer no próximo lote (cidades, capitais históricas, rios).

- ✅ 228, 229, 230: quiz no mapa (clique em um membro), na 0.75.0.
- ✅ 233 fusos: fonte IANA (domínio público), na 0.75.0.
- ℹ️ 223: exceção registrada no CLAUDE.md em 2026-12-14; ainda não feito.
