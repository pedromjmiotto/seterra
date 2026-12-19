# PeTerra: andamento do PLANO_200

Itens do `docs/planos/PLANO_200.md` ainda não feitos, em lotes de 20, na ordem em que aparecem. Ordem de execução = ordem dos lotes; cada lote vira uma versão (PATCH ou MINOR).

Feitos até a 0.44.1: 21 itens. Pendentes: 183.

## Lote 1 (20 itens)
- [x] 106. 🟡 Procurar "cidades" que são bairros ou povoados de uma casa só nas listas completadas.
- [ ] 109. 🔴 Nomes de regiões agrupadas (Reino Unido, Itália, Espanha) sem tradução. — **não reproduzido na 0.44.3**: os 198 países e os 3.121 estados têm nome em inglês e espanhol. Falta saber em que tela aparece.
- [x] 110. 🟡 Nomes de estados em chinês transliterado, árabe e russo: conferir a grafia em português. — feito na 0.45.1: 61 nomes trocados pelo consenso de GeoNames e Wikidata, com o nome atual como terceiro voto.
- [x] 111. 🟡 Crimeia: decidir como mostrar e registrar a decisão.
- [x] 112. 🟡 Saara Ocidental, Palestina, Kosovo e Taiwan: conferir nomes, fronteiras e coerência entre os modos. — decidido: Saara Ocidental, Palestina, Kosovo e Taiwan ficam na versão final
- [x] 115. 🟡 Unidades muito pequenas (distritos de San Marino, paróquias do Caribe): juntar quando inviáveis de tocar. — feito na 0.46.0 pelo zoom máximo de 1000 vezes (opção B, escolhida pelo usuário)
- [x] 121. 🟡 Rússia aparece muito pequena no celular: abrir aproximado na parte europeia, com botão para ver tudo. — descartado pelo usuário (já corrigido).
- [x] 122. 🟡 Canadá, Noruega e Indonésia: conferir o enquadramento inicial no celular. — feito na 0.46.0: faixa de progresso não corta mais o norte do mapa; 0.46.1: norte da Noruega voltou a aparecer no quiz da Europa; 0.47.0: no celular em pé o continente abre inteiro na largura (Indonésia deixou de ser cortada)
- [x] 123. 🟡 Oceania: ilhas minúsculas quase invisíveis; desenhar um círculo de toque em cada uma. — feito na 0.46.1: cada ilha pequena de país espalhado ganha um alvo de toque
- [x] 124. 🟡 Fiji e Aleutas: conferir se algum estado fica partido nas duas bordas. — conferido na 0.47.0: Fiji, Rússia e Alasca não ficam partidos
- [x] 125. 🟢 Quadro separado para ilhas distantes (Canárias, Açores), como no Havaí. — feito na 0.47.0: Canárias, Açores e Madeira em quadros nos quizzes de regiões; 0.48.0: quadros sobre o mar, na direção de cada ilha
- [x] 126. 🟢 Zoom automático na área do estado ao abrir o quiz de cidades muito juntas. — feito na 0.47.0: quiz de cidades abre aproximado quando elas são muito juntas (até 3 vezes)
- [x] 127. 🟢 Lupa ao segurar o dedo sobre área densa. — feito na 0.46.0: segurar o dedo aproxima 2,5 vezes no ponto tocado
- [x] 128. 🟢 Lista de escolha quando o toque pega várias bolinhas. — feito na 0.45.0
- [x] 129. 🟢 Botão para centralizar no alvo, sem revelar qual é. — feito na 0.45.0
- [x] 130. 🟢 Gesto de dois toques para aproximar, com indicação na primeira vez. — feito na 0.46.0: toque duplo aproxima 2 vezes, com dica na primeira vez
- [x] 131. 🟡 Nomes escondidos por falta de espaço: mostrar ao tocar na bolinha já respondida. — feito na 0.48.0: tocar na bolinha respondida mostra o nome
- [x] 132. 🟢 Escala de distância no canto do mapa. — feito na 0.48.0: barra de distância em km no canto do mapa
- [x] 133. 🟢 Mini-mapa mostrando onde o país fica no mundo. — feito na 0.48.0: mini-mapa nos quizzes de dentro de um país (nos quizzes de países entregaria a resposta)
- [x] 134. 🟢 Opção de mostrar rios e lagos como referência, desligada por padrão. — feito na 0.46.0: rios e lagos em Configurações, desligados por padrão

## Lote 2 (20 itens)
- [ ] 135. 🟢 Simplificar a geometria dos países grandes para o mapa abrir mais rápido.
- [x] 136. 🟡 Medir a fluidez do zoom na Rússia e no Canadá em celular modesto. — medido e corrigido na 0.50.0: zoom de 9–35 para 48–59 FPS em simulação de celular
- [x] 137. 🟢 Cores alternadas entre estados vizinhos no nível "sem fronteiras" desligado. — feito na 0.50.0
- [x] 138. 🟡 Conferir o mapa em tela deitada: botões de zoom não cobrirem o alvo. — conferido na 0.49.0 em tela deitada: botões não cobrem o alvo
- [x] 141. 🟢 Porcentagem de domínio no botão de cada região do menu. — feito na 0.49.0
- [x] 142. 🟢 Selo no país com os estados completos e outro com as cidades completas. — feito na 0.49.0 (o selo das cidades aparece depois de abrir a lista de cidades do país)
- [x] 143. 🟢 Mostrar quantos acertos faltam para liberar as cidades. — feito na 0.49.0
- [x] 144. 🟡 Liberar as cidades com 80% num país de 100 estados é difícil: liberar por blocos. — feito na 0.54.0 (grupos de 10 a 15 vizinhos; países com 20 estados ou mais)
- [x] 145. 🟢 Dividir países grandes em grupos de 10 a 15 estados. — feito na 0.54.0 (grupos de 10 a 15 vizinhos; países com 20 estados ou mais)
- [x] 146. 🟢 Retomar direto o último país jogado. — feito na 0.49.0
- [x] 147. 🟢 Filtro "só o que falta" nas listas. — feito na 0.49.0
- [x] 148. 🟢 Quiz misto com os estados de vários países vizinhos. — descartado pelo usuário
- [x] 149. 🟢 Quiz das capitais de estado dentro do domínio. — feito na 0.50.0 (sem Espanha, Itália e Reino Unido, cujas regiões agrupadas não têm código na fonte)
- [x] 150. 🟡 Palavra "estado" para países com províncias, cantões ou distritos: usar o termo certo. — feito na 0.50.0
- [x] 151. 🟡 Título das estatísticas usa "Modo domínio": mostrar o país junto do estado. — feito na 0.49.0
- [x] 152. 🟢 Recordes por estado visíveis na lista. — já existia: a porcentagem aparece na lista de estados
- [x] 153. 🟢 Medalhas de bronze, prata e ouro por nível de cidades. — feito na 0.49.0: bronze 50%, prata 80%, ouro 100%
- [x] 154. 🟢 Nível "todas as cidades" quando houver menos de 50. — feito na 0.49.0
- [x] 155. 🟢 Aviso claro quando o estado não tem cidades. — feito na 0.49.0: mostra os nomes
- [x] 156. 🟢 Reiniciar o progresso de um país só. — feito na 0.49.0

## Lote 3 (20 itens)
- [ ] 157. 🟡 A lista de 80 províncias é longa: agrupar por letra.
- [ ] 158. 🟢 Domínio do mundo: um painel com todos os continentes.
- [ ] 159. 🟡 Conferir o progresso antigo da América depois das mudanças de dados.
- [ ] 160. 🟢 Sortear um estado ainda não dominado ("me desafie").
- [ ] 161. 🟢 Botão de reiniciar a partida no meio.
- [ ] 162. 🟢 Confirmar saída também por gesto de voltar no modo digitar.
- [ ] 163. 🟡 Contrarrelógio de 60 s é curto para 100 itens: tempo proporcional.
- [ ] 164. 🟢 Penalidade de tempo por erro, opcional.
- [ ] 165. 🟢 Dica opcional: piscar a região ou a metade do mapa certa.
- [ ] 166. 🟢 Dica de primeira letra no modo digitar.
- [ ] 167. 🟢 Autocompletar opcional no modo digitar.
- [ ] 168. 🟢 Contador de quantos faltam por região no modo digitar.
- [ ] 169. 🟢 Ordem dos alvos priorizando os que você erra.
- [ ] 170. 🟡 Revisar o que acontece ao girar o aparelho no meio da partida.
- [ ] 171. 🟡 Revisar o que acontece quando chega uma ligação no meio da partida.
- [ ] 172. 🟢 Vibração curta no erro, com opção de desligar.
- [ ] 173. 🟢 Controle de volume separado.
- [ ] 174. 🟢 Animação curta no acerto, respeitando movimento reduzido.
- [ ] 175. 🟢 Tempo por item na tela final.
- [ ] 176. 🟢 Comparar a partida com a sua melhor.

## Lote 4 (20 itens)
- [ ] 177. 🟢 Modo sem cronômetro.
- [ ] 178. 🟢 Modo treino infinito, sem fim de partida.
- [ ] 179. 🟢 Jogar só os itens marcados como difíceis.
- [ ] 180. 🟢 Quiz aleatório surpresa na tela inicial.
- [ ] 181. 🔴 Revisar os animais e pratos preenchidos de memória, começando pelas ilhas do Pacífico.
- [ ] 183. 🟡 Pratos sem tradução ("Peanut stew", "Judd mat Gaardebounen"): traduzir ou explicar.
- [ ] 184. 🟢 Foto livre do animal e do prato, com crédito.
- [ ] 185. 🟢 Uma linha explicando o que é cada prato.
- [ ] 186. 🟢 Marcar o que é símbolo oficial e o que é popular.
- [ ] 187. 🟢 Quiz "de que país é este prato?".
- [ ] 188. 🟢 Quiz "de que país é este animal?".
- [ ] 189. 🟢 Moeda na ficha.
- [ ] 190. 🟢 Código telefônico e domínio de internet na ficha.
- [ ] 191. 🟢 Lado do volante e fuso horário.
- [ ] 192. 🟢 Religião e forma de governo, só de fonte.
- [ ] 193. 🟢 Maior cidade, quando diferente da capital.
- [ ] 194. 🟢 Mapinha na ficha mostrando o país.
- [ ] 195. 🟢 Ficha abre pelo nome dos vizinhos.
- [ ] 196. 🟡 População da fonte: mostrar o ano.
- [ ] 197. 🟢 Comparar dois países lado a lado.

## Lote 5 (20 itens)
- [ ] 198. 🟢 Cartões de revisão que viram (frente e verso).
- [ ] 199. 🟢 Ler a ficha em voz alta.
- [ ] 200. 🟢 Marcar ficha como favorita.
- [ ] 202. 🟡 Menu do modo domínio com seis botões iguais: mostrar progresso e mapa.
- [ ] 203. 🟢 Ícones próprios por continente (Europa e África usam o mesmo globo).
- [ ] 204. 🟢 Tela inicial com atalhos para o que está pendente.
- [ ] 205. 🟢 Busca global: digitar um país e ver tudo dele.
- [ ] 206. 🟢 Voltar ao mesmo ponto da lista depois de jogar.
- [ ] 207. 🟢 Transição simples entre telas.
- [ ] 208. 🟢 Esqueleto de carregamento no lugar de "Carregando".
- [ ] 209. 🟢 Barra de progresso ao baixar um país grande.
- [ ] 210. 🟡 Revisar textos longos em espanhol e inglês nos botões.
- [ ] 211. 🟢 Modo paisagem com lista ao lado do mapa.
- [ ] 212. 🟢 Cabeçalho fixo nas listas longas.
- [ ] 213. 🟢 Botão "voltar ao topo".
- [ ] 214. 🟢 Confirmar antes de apagar o progresso.
- [ ] 215. 🟢 Ajuda dentro do app.
- [ ] 216. 🟢 Tela "novidades" depois de atualizar.
- [ ] 217. 🟢 Avisar quando há versão nova na web.
- [ ] 218. 🟢 Tela de créditos e licenças completa e atualizada (inclui OpenStreetMap).

## Lote 6 (20 itens)
- [ ] 219. 🟢 Temas de cor extras.
- [ ] 220. 🟢 Escolher a ordem dos blocos da tela inicial.
- [ ] 221. 🟢 Calendário de atividade do ano.
- [ ] 222. 🟢 Sequência de dias com "congelar um dia".
- [ ] 223. 🟢 Resumo semanal.
- [ ] 224. 🟢 Metas por continente.
- [ ] 225. 🟢 Coleção de bandeiras desbloqueadas.
- [ ] 226. 🟢 Coleção de animais e pratos descobertos.
- [ ] 227. 🟢 Passaporte com carimbo por país dominado.
- [ ] 228. 🟢 Tempo total jogado.
- [ ] 229. 🟢 Número de cidades diferentes já acertadas.
- [ ] 230. 🟢 Ranking pessoal dos quizzes mais rápidos.
- [ ] 231. 🟡 Conferir se o progresso aguenta 137 mil cidades sem estourar o armazenamento do navegador.
- [ ] 233. 🟢 Backup automático em arquivo.
- [ ] 234. 🟢 Importar progresso juntando com o atual, sem substituir.
- [ ] 235. 🟢 Transferir progresso por código ou QR.
- [ ] 236. 🟡 Testar importar um backup de versão antiga.
- [ ] 237. 🟢 Perfis para mais de uma pessoa no aparelho.
- [ ] 238. 🟢 Modo professor: exportar resultados de uma turma.
- [ ] 239. 🟢 Certificado em imagem ao dominar um continente.

## Lote 7 (20 itens)
- [ ] 240. 🟢 Desafio semanal maior.
- [ ] 241. 🟢 Jogar tudo só com teclado no computador, com atalhos.
- [ ] 242. 🟡 Com 80 regiões, a navegação por Tab fica longa: navegar por setas.
- [ ] 243. 🟢 Padrões (listras) além da cor para quem é daltônico.
- [ ] 244. 🟢 Alto contraste.
- [ ] 245. 🟢 Respeitar o tamanho de fonte do sistema em todas as telas.
- [ ] 246. 🟡 Conferir o app com leitor de tela do Android.
- [ ] 247. 🟢 Legenda para os sons.
- [ ] 248. 🟢 Áreas de toque mínimas de 44 px em todos os botões.
- [ ] 249. 🟢 Mensagens de erro anunciadas pelo leitor de tela.
- [ ] 250. 🟡 Conferir nomes de países em espanhol e inglês no domínio.
- [ ] 253. 🟢 Escolher o idioma na primeira abertura.
- [ ] 254. 🟢 Nomes locais dos lugares como opção.
- [ ] 255. 🟢 Aceitar resposta digitada em qualquer idioma do app.
- [ ] 256. 🟢 Japonês.
- [ ] 257. 🟢 Chinês.
- [ ] 258. 🟢 Árabe, com leitura da direita para a esquerda.
- [ ] 259. 🟢 Hindi.
- [ ] 260. 🟢 Russo.
- [ ] 261. 🔴 O app guarda cerca de 31 MB para uso offline: baixar por continente, sob escolha.

## Lote 8 (20 itens)
- [ ] 262. 🟢 Tela para ver e apagar o que foi baixado.
- [ ] 263. 🟡 O arquivo da Rússia tem 2,7 MB: simplificar.
- [ ] 264. 🟡 O arquivo principal tem 840 KB: separar o que não é usado na abertura.
- [ ] 265. 🟢 Formato mais compacto para as cidades.
- [ ] 266. 🟢 Geometria em TopoJSON, sem fronteiras repetidas.
- [ ] 267. 🟡 Medir o tempo para abrir o domínio de um país grande.
- [ ] 268. 🟢 Processar a geometria fora da linha principal.
- [ ] 269. 🟡 Medir memória depois de abrir vários países.
- [ ] 270. 🟢 Liberar da memória os países que não estão em uso.
- [ ] 271. 🟡 Testar a primeira instalação com internet lenta.
- [ ] 272. 🟡 Testar a atualização de uma versão antiga direto para a nova.
- [ ] 273. 🟡 Testar sem internet cada modo, do zero.
- [ ] 274. 🟢 Aviso quando um conteúdo ainda não foi baixado e não há internet.
- [ ] 275. 🟡 Conferir o consumo de bateria numa partida longa.
- [ ] 276. 🟢 Limite de tamanho por arquivo verificado nos testes.
- [ ] 277. 🟢 Comprimir os dados no .exe.
- [ ] 278. 🟡 Ver se o APK abre sem internet na primeira vez.
- [ ] 279. 🟢 Medição automática de tamanho a cada versão.
- [ ] 280. 🟢 Remover dados e imagens sem uso do projeto (só com sua autorização).
- [ ] 281. 🟢 Teste de ponta a ponta do clique no mapa num navegador de verdade.

## Lote 9 (20 itens)
- [ ] 282. 🟢 Teste do modo digitar para todos os países.
- [ ] 283. 🟢 Teste que compara imagens das telas principais.
- [ ] 284. 🟢 Teste dos textos: nenhuma chave faltando em algum idioma.
- [ ] 285. 🟢 Teste das fichas: todo país com os campos esperados.
- [ ] 286. 🟢 Conferência das licenças de todas as fontes em um só lugar.
- [ ] 287. 🟡 Registrar a versão e a data de cada download de dados.
- [ ] 288. 🟡 Guardar os arquivos completos do GeoNames ou anotar como baixar de novo.
- [ ] 289. 🟢 Um comando único para publicar uma versão.
- [ ] 290. 🟢 Notas de versão geradas a partir do histórico.
- [ ] 291. 🔴 Nomes internos ainda falam "América" para dados do mundo todo: renomear.
- [ ] 292. 🟡 O App.tsx está grande: dividir por tela.
- [ ] 293. 🟢 Componente único para os modos domínio dos EUA e do mundo.
- [ ] 294. 🟡 Revisar os avisos de instalação de pacotes e as vulnerabilidades.
- [ ] 295. 🟢 Atualizar dependências com os testes passando.
- [ ] 296. 🟢 Canal de teste antes de publicar para todos.
- [ ] 297. 🟢 Forma simples de você reportar um erro de dentro do app.
- [ ] 298. 🟡 Escolher outro nome antes de divulgar: "PeTerra" lembra "Seterra".
- [ ] 299. 🟢 Página pública de apresentação do app.
- [ ] 300. 🟡 Testar no seu celular cada continente e anotar o que falhar.
- [ ] 1. Itens 101 a 104: qualidade das cidades recém-adicionadas.

## Lote 10 (3 itens)
- [ ] 2. Itens 181 e 182: revisar os animais e pratos que vieram de memória.
- [ ] 3. Itens 231 e 232: não perder o progresso.
- [ ] 4. Itens 261 e 263: tamanho do app.

## Precisa da sua decisão antes de fazer
- 111 Crimeia: como mostrar e registrar.
- 112 Saara Ocidental, Palestina, Kosovo e Taiwan: qual nome e fronteira usar.
- 298 Nome do app: confirmar antes de divulgar.
- 181 e 183: animais e pratos vêm do conhecimento do modelo, permitido pela exceção registrada no CLAUDE.md, mas precisam de revisão sua.
