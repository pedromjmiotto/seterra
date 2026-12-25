# Progresso antigo, parte 3

## 0.92.0 (2026-12-17) — cidades só com 80% no quiz de todos os estados

- Cidades e país só liberam com 80% no quiz de todos os estados; quiz de grupo é só treino (legenda na tela).
- Aviso de bloqueio ganha o botão "Ir para o quiz de estados" do país.
- Lista de estados das cidades em 2 colunas.
- Notas de disputa depois das perguntas e tradução de disputas, capital da Guiné Equatorial (Cidade da Paz, conhecimento do modelo, para revisão).

## 0.91.2 (2026-12-16) — botões de modo sem recorde
- Os botões de modo mostram só o nome, lado a lado: Clicar, Digitar e Contra o tempo.
- Contra o tempo só aparece depois da primeira conclusão do quiz.

## 0.91.1 (2026-12-16) — lupa só em ilhas isoladas e microestados
- A lupa (aumento de países pequenos) só age em ilha que não encosta em outra terra, e em Vaticano e San Marino (encravados na Itália).
- Países pequenos encostados em vizinhos (Mônaco, Andorra, Liechtenstein) deixam de ser aumentados e voltam ao tamanho real.

## 0.91.0 (2026-12-16) — tela de modos
- Dificuldade sai da tela de modos (continua nas configurações).
- Clicar, Digitar e Contagem regressiva são selecionáveis; o recorde mostrado é o do modo marcado. Jogar começa com o modo marcado (padrão: Clicar).
- Histórico segue o modo marcado, sem seletor próprio.
- Contagem regressiva continua bloqueada até completar o quiz uma vez.

## 0.90.0 (2026-12-16) — ícone novo e disputas
- Ícone de traço do quebra-cabeça no lugar do emoji em Mais quizzes.
- Territórios disputados (29, para revisão): nota na ficha de estudo de cada país envolvido, com o território dividido ou reivindicado.
- Sebastopol incluída nas regiões russas (nota de disputa).
- Dados de disputas são conhecimento do modelo, sem arquivo de fonte.

## 0.89.2 (2026-12-16) — dados pendentes
- Data de independência de 198 países (item 226, conhecimento do modelo, para revisão).
- Licença das bandeiras de Hong Kong e Macau conferida no Commons (domínio público).
- Regiões russas: retirada a república soviética extinta (Gorno-Altaisk). Crimeia, Donetsk, Lugansk, Zaporíjia e Quérson para decisão.
- Item 205 (bandeiras de províncias chinesas) segue bloqueado: sem fonte de imagem confirmada.
- Aviso de escape no script de cidades corrigido.

## 0.89.1 (2026-12-15) — mapas: corte, arraste e margem nos continentes
- Mapas de continente: só o que passa da moldura é cortado (sem Antártida invadindo o quadro); arraste limitado à área do desenho.
- Margem vertical dos mapas de continente subiu para 40 (Canadá não encosta mais no topo).
- Revisados: Domínio América, quiz de países da Ásia e da Europa, estados do Brasil e da França, estudo por subregião.

## 0.89.0 (2026-12-16)
- Domínio, botões de país no modo cidades: antes de liberar, "Libera com 80% dos estados · faltam N" e barra com a marca em 80%; depois, "Cidades — X%" com a barra do próprio quiz de cidades. Dados em partesPaises.json ganham o total de estados (gerado pelo teste).

## 0.88.1 (2026-12-15)
- Mapas: o botão Estados dos EUA saiu da aba Estados, porque o quiz de Domínio América tem o mesmo mapa com capitais, grupos e cidades. Botões bloqueados piscam ao toque e um aviso curto explica o motivo (país, continente ou cidade).

## 0.88.0 (2026-12-15)
- Domínio, modo cidades: país sem nenhuma cidade liberada fica com cadeado e não abre; o continente sem país liberado também fica bloqueado no menu. Países e cidades desbloqueadas aparecem primeiro, cada grupo em ordem alfabética.

## 0.87.0 (2026-12-15)
- Aba de Bandeiras ganha o seletor Países | Estados. Em Estados, o quiz junta bandeiras de estados, províncias e regiões (Canadá e Itália); a opção errada é sempre do mesmo país.

## 0.86.0 (2026-12-15)
- Mapas: o modo treino virou Países. Os quizzes ficam com o nome do grupo + países (Mundo, Europa, África, Ásia, Oceania). As Américas viraram dois quizzes: América do Norte e Central, e América do Sul e Caribe.
- Novo modo Estados (entre Países e Domínio): quizzes de estados, territórios e províncias de cada país. Inclui Estados dos EUA.
- Domínio agora é só cidades. Cada estado tem cadeado até o país passar de 80% nos quizzes de estados.
- Mais quizzes: só curiosidades. Saíram os quizzes de capitais e bandeiras de estados e regiões, que já estão no modo Estados ou ficaram sem lugar.

## 0.85.0 (2026-12-15)
- Treino de bandeiras e capitais: antes de cada quiz, escolha um dos 7 grupos: América do Norte e Central, América do Sul, Caribe, Europa, Ásia, Oceania e África. Grupos gerados por scripts/dados/build-grupos-regiao.mjs (world.json e UN M49).

## 0.84.1 (2026-12-15)
- Mapas de treino: saíram os botões Ártico e Antártida. Eram só imagens estáticas, sem nada para clicar.

## 0.84.0 (2026-12-15)
- Configurações: novo interruptor "Modo complexo" (desligado por padrão). Desligado, o treino mostra só países, continentes e bandeiras; sem estados EUA, domínio e extras. Ligado, mostra tudo.

## 0.83.5 (2026-12-15)
- Mapas: tirado o gelo do Polo Norte da 0.83.4. O Ártico é mar, não terra, então não há forma para pôr em verde como a Antártida; a versão mantém o enquadramento que inclui o polo.

## 0.83.4 (2026-12-15)
- Mapas: o Polo Norte ganha gelo, como a Antártida embaixo. A forma vem do oceano Ártico (Natural Earth, domínio público, em `data/fontes/ne_10m_oceano_artico.json`) e fica branca. O rótulo de texto da 0.83.3 saiu.
- Mapas: o enquadramento do mundo e dos continentes inclui o polo; faixas de latitude vão até 90° N.

## 0.83.3 (2026-12-15)
- Mapas: o Polo Norte entra no enquadramento do mundo e dos continentes. Faixas de latitude dos continentes e sub-regiões vão até 90° N.

## 0.83.2 (2026-12-15)
- Mapas de continente no zoom mínimo: só arrasta na horizontal. Ao aproximar, a vertical volta.
- Mais correções do loop da noite (rodadas 26 a 37): listas de nomes antigos (13) e mudanças de nome (14) ampliadas; opções erradas de estreitos e vulcões só de países com costa/vulcão; pergunta de ferrovias sem a palavra repetida; pergunta "sem saída para o mar" direta em 15 idiomas (faltam sw, ha, yo). Tudo registrado em `docs/DIARIO_DE_MUDANCAS.md`.
- Novo quiz "Domínio de internet" (Mais quizzes > Países e governo): "Qual é o domínio de internet de X?", dados do campo `tld` de `countries.json`; textos nos 19 idiomas.
- Novo quiz "Código telefônico" (Mais quizzes > Países e governo): "Qual é o código telefônico de X?", dados do campo `idd` de `countries.json`; textos nos 19 idiomas.
- Novo quiz "Qual tem maior área" (Mais quizzes > Países e governo): compara dois países do mesmo continente, com a área em km² de `countries.json` mostrada na resposta; textos nos 19 idiomas.
- Novo quiz "Qual fica mais ao norte" (Mais quizzes > Países e governo): compara a latitude de dois países do mesmo continente (`latlng` de `countries.json`), mostrada na resposta; textos nos 19 idiomas.
- Novo quiz "Continente do país" (Mais quizzes > Países e governo): "Em que continente fica X?" com os cinco continentes como opções; textos nos 19 idiomas.
- Novo quiz "Código ISO do país" (Mais quizzes > Países e governo): "Qual é o código ISO de duas letras de X?"; textos nos 19 idiomas.
- Novo quiz "Quantos vizinhos" (Mais quizzes > Países e governo): "Com quantos países X faz fronteira?", opções numéricas em ordem; dados `borders` de `countries.json`; textos nos 19 idiomas.
- "Pesquisar quiz" acha o quiz também pelos países dentro dele ("brasil" → Mundo inteiro, Américas, América do Sul...); antes dava 0 com "País" escolhido.
- Quizzes de Sim ou Não (sem saída para o mar, idiomas oficiais, dois idiomas, mais de três) agora têm de 4 a 6 "Sim" por rodada; antes responder sempre "Não" acertava de 75% a 97%.
- Quizzes de ferrovias, canais, estreitos, pontos famosos e patrimônio: opções erradas do mesmo continente, sem outro país por onde o lugar também passa (campo `tambem` em `lote3.json`).
- Montanha mais alta: um pico por país e opções do mesmo continente. Vulcões de mesmo nome e lugares de Israel/Palestina sem segunda resposta discutível.
- Quiz "Forma de governo" refeito: cinco respostas que se excluem, traduzidas nos 19 idiomas, 92 países. Antes havia várias respostas certas e valores como "apartheid" e "império".
- Quiz de religião: respostas traduzidas nos 19 idiomas e rodada equilibrada (4 de maioria cristã, 3 muçulmana, 3 de outras).
- Quizzes "Montanha mais alta" e "Pico do continente": nomes dos picos no idioma do app (Wikidata, CC0) e continente traduzido na pergunta.
- Lagos, golfos, cordilheiras, penínsulas e ilhas com nome em 11 idiomas (Natural Earth); quiz de lagos só com os 147 mais conhecidos.
- Montanhas, desertos e mares com nome em 11 idiomas; quiz de mares só com mares e oceanos. Corrigido o indonésio, que mostrava códigos ("Q200952") em 12 quizzes.
- Nomes de países traduzidos em todos os 19 idiomas (CLDR). Antes, 16 idiomas mostravam os países em inglês no app inteiro.
- Modo digitar: aceita outros nomes de países nos 16 idiomas novos e a letra simples no lugar da especial ("Bialorus" para "Białoruś").
- Rios e pontos turísticos com nome no idioma do app (Wikidata, CC0). Pontos que traziam o nome do país na pergunta saíram do quiz.
- Perguntas que entregavam a resposta no nome ("Chile: qual é a moeda?" → "Peso chileno") saíram de moedas, idiomas, montanhas, canais, ferrovias, vulcões, pontos, sítios, pratos e animais.
- Canais, ferrovias e estreitos com nome no idioma do app (Wikidata, CC0), usando a pergunta "Em que país fica: …?".
- Pontos famosos e Patrimônio Mundial com nome no idioma do app (Wikidata, CC0).
- Perguntas em português, francês e italiano no formato "Sudão: qual é o prato típico?", que não precisa de artigo antes do país.
- Quizzes extras mostram o nome do quiz no cabeçalho durante a partida.
- Membros da União Europeia, do Mercosul e da OPEP corrigidos (só membros atuais), e o quiz de organizações passou a dizer o país.
- Quizzes de tocar no mapa (membros e fronteiras) com o mapa com zoom do app, aberto no continente certo, e cada país valendo uma vez só.
- Mapas de continente abrem onde os países do quiz se concentram (a Europa abria na Rússia, e a América do Norte e Central, na costa oeste).
- No quiz de clicar, o mapa se ajusta ao espaço acima do cartão com o nome; no de digitar, os botões de zoom saíram de cima do "Enviar".
- Mapas de estados e de cidades abrem ajustados ao próprio país ou estado (antes, de polo a polo: a Áustria abria na África).
- No mapa do quiz, nome comprido, botões de zoom, mini-mapa e barra do topo não se cobrem mais.
- Tela de escolher quantas cidades: saíram duas frases que confundiam; os botões já dizem quantas cidades cada quiz usa.
- Notas de território disputado também em "Mais quizzes" (perguntas de escolha, ordem de população, membros e vizinhos no mapa). Faltam os quizzes principais de clicar e digitar no mapa.
- Resumo do fim do quiz de mapa voltou a aparecer (estava atrás do mapa desde a 0.63.0); no Digitar, campo, avisos, faltantes e botões ficam num painel na frente do mapa.
- Notas de território disputado também nos quizzes principais de clicar e digitar no mapa.
- Regiões da Espanha, França, Itália, Reino Unido (parte), Uganda e Filipinas com nome no idioma do app (Wikidata); o Digitar aceita também o nome local.
- Corrigido: em 22 países, o quiz de digitar os estados travava em alguns idiomas, porque dois estados ficavam com o mesmo nome.
- Corrigidas as capitais trocadas em 34 estados (27 no Irã) e acrescentadas 29, por conferência com a Wikidata. Madagascar ficou sem quiz de capitais.
- Vietnã: três províncias tinham nome de região e seis tinham a capital de depois da fusão de 2025; corrigido. Capitais sem complementos como "(cidade)" em todos os idiomas.
- Corrigidos os nomes trocados entre estados no Equador (2), na Eritreia (4) e na Guiana (8). Cidades com nível de província (Pequim, Seul, Taipé...) saíram do quiz de capitais.
- Forma brasileira em 24 capitais de estados e 7 estados ("Teerã", "Helsinque", "Stuttgart", "Saxônia").
- Digitar estados e capitais aceita também o nome em inglês ("Kharkiv", "Bavaria", "New York"), em qualquer idioma do app.
- Digitar países e a pergunta "país → capital" aceitam também o nome em inglês, nos 19 idiomas.
- Capitais dos países na forma brasileira ("Moscou", "Copenhague", "Madri"), Taiwan no lugar de "Ilha Formosa", e Botsuana, Malaui, Zimbábue e Djibuti; as formas antigas continuam aceitas no Digitar. `build-world.mjs` voltou a rodar.
- Capitais de estados sem palavra sobrando ("Limassol", não "Limassol Municipality"): 181 nomes limpos nos 19 idiomas.
- Nomes de estados padronizados em 12 países ou mais, e o Digitar aceita o estado sem o tipo no começo ("Astracã" para "Oblast de Astracã").
- Telas de menu revisadas no celular: ícone e nome na mesma linha em "Mapas", cabeçalho sem encostar na lista, e Bandeiras e Capitais na largura da tela.
- Perguntas de bandeiras, capitais e do desafio diário com seta de voltar; a letra do app e a letra para dislexia valem também dentro dos quizzes.
- Quizzes de mapa no celular: escala, mini-mapa, zoom e nota de disputa ficam abaixo da barra mesmo quando ela ocupa duas linhas; dica curta no campo de digitar nos 19 idiomas.
- Rota entre países: ao chegar, aparecem as notas de território em disputa dos países do caminho.
- Fim de jogo dos quizzes de mapa: porcentagem em destaque e pontos com o nome da dificuldade, no lugar de "Fator de recursos".
- Digitar no celular: o mapa usa todo o espaço acima do campo (antes, 42% da altura); ao desistir, encolhe para caber acima da lista de faltantes.
- Digitar capitais de estados: o campo diz "Capitais dos estados"; Compartilhar dos quizzes de estados, capitais e cidades leva o título.
- Ajuda em inglês e espanhol sem as dicas que saíram do jogo; textos sem uso removidos dos 19 idiomas, com teste que liga cada nome de quiz a um quiz.
- Cores do mapa explicadas: item "Legenda de cores" na Ajuda (19 idiomas) e bolinha com a cor do mapa em cada item com erro no fim do jogo.
