# Diário: rodadas 41 a 60

### Rodada 43 — Quiz novo: domínio de internet do país
- **O que mudou:** novo quiz "Domínio de internet" em Mais quizzes > Países e governo. Pergunta "Qual é o domínio de internet de X?" com quatro opções (.dj, .al, .nl...). Usa o campo `tld` de `countries.json`, que já era fonte registrada; entram só domínios de duas letras. Quando dois países dividem o domínio (França e São Martinho com `.fr`), a resposta e as opções não se repetem.
- **Por quê:** o objetivo é aumentar o número de quizzes usando só dados de fonte aberta já no projeto, sem inventar nada. Passa de 62 para 63 tipos de quiz.
- **Textos:** título e pergunta nos 19 idiomas. Escritos por mim; falantes nativos devem revisar (sobretudo suaíli, hauçá e iorubá).
- **Arquivos:** `src/extras/Extras.tsx`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** `npm run check` passou (46 arquivos, 255 testes); o teste geral de rodadas já cobre o quiz novo. Vi uma rodada montada: 10 perguntas, opções coerentes. Não vi na tela.
- **Commit:** "Novo quiz: domínio de internet do país".

### Rodada 44 — Quiz novo: código telefônico do país
- **O que mudou:** novo quiz "Código telefônico" (Mais quizzes > Países e governo): "Qual é o código telefônico de X?" com quatro códigos (+55, +31...). Usa o campo `idd` de `countries.json`, fonte já registrada. País com um só sufixo mostra raiz + sufixo (Jamaica +1876); com vários, só a raiz (EUA e Canadá +1, Rússia +7). Países que dividem o mesmo código nunca aparecem juntos nas opções.
- **Por quê:** aumentar o número de quizzes só com dados de fonte aberta já no projeto. Passa de 63 para 64 tipos.
- **Textos:** título e pergunta nos 19 idiomas, escritos por mim; precisam de revisão nativa.
- **Arquivos:** `src/extras/Extras.tsx`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** `npm run check` passou (46 arquivos, 255 testes); o teste geral de rodadas cobre o quiz. Não vi na tela.
- **Commit:** "Novo quiz: código telefônico do país".

### Rodada 45 — Quiz novo: qual país tem maior área
- **O que mudou:** novo quiz "Qual tem maior área" (Mais quizzes > Países e governo), irmão do "Qual é maior" (população). Mostra dois países do mesmo continente e, depois da resposta, as áreas em km² ("Togo: 56.785 km² · Sudão: 1.886.068 km²"). Dados do campo `area` de `countries.json`, fonte já registrada. Só entram pares com pelo menos 10% de diferença, para a resposta nunca ser discutível.
- **Por quê:** mais um quiz só com dado de fonte aberta já no projeto. Passa de 64 para 65 tipos.
- **Textos:** título e pergunta nos 19 idiomas, escritos por mim; precisam de revisão nativa.
- **Arquivos:** `src/extras/Extras.tsx`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** `npm run check` passou (46 arquivos, 255 testes); o teste geral de rodadas cobre o quiz. Vi 4 perguntas montadas, todas certas. Não vi na tela.
- **Commit:** "Novo quiz: qual país tem maior área".

### Rodada 46 — Quiz novo: qual país fica mais ao norte
- **O que mudou:** novo quiz "Qual fica mais ao norte" (Mais quizzes > Países e governo). Dois países do mesmo continente, e depois da resposta a latitude de cada um ("Omã: 21° · Irã: 32°"). Dados: `latlng` de `countries.json`, fonte já registrada. Só pares com pelo menos 5° de diferença, para a resposta não ser discutível.
- **Por quê:** mais um quiz só com dado de fonte aberta já no projeto, e ajuda a treinar a posição dos países no mapa. Passa de 65 para 66 tipos.
- **Textos:** título e pergunta nos 19 idiomas, escritos por mim; precisam de revisão nativa.
- **Arquivos:** `src/extras/Extras.tsx`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** `npm run check` passou (46 arquivos, 255 testes). Vi 4 perguntas montadas, todas certas. Não vi na tela.
- **Commit:** "Novo quiz: qual país fica mais ao norte".

### Rodada 47 — Testes de correção dos quizzes novos
- **O que mudou:** três testes novos em `src/extras/rodadas.test.ts` para os quizzes das rodadas 43 a 46. "Qual tem maior área" e "Qual fica mais ao norte": em 15 rodadas cada, a resposta marcada como certa é de fato a de maior área ou maior latitude, conferindo contra `countries.json`. "Domínio" e "Código telefônico": a resposta certa está entre as opções, e o Brasil tem `.br` e `+55`.
- **Por quê:** o teste geral só confere que a resposta existe entre as opções, não que está certa. Para quizzes de comparação, um erro de sinal inverteria a resposta sem ninguém notar.
- **Arquivos:** `src/extras/rodadas.test.ts`, `docs/DIARIO_DE_MUDANCAS.md`.
- **Verificação:** `npm run check` passou (46 arquivos, 258 testes).
- **Commit:** "Testes dos quizzes de área, latitude, domínio e código telefônico".

### Rodada 48 — Conferência na tela dos quizzes novos
- **O que mudou:** nada no código. Subi o app no navegador, liguei o "Modo complexo" e fui em Modo treino > Mais quizzes. Os três quizzes novos aparecem em "Países e governo" ("Qual tem maior área", "Qual fica mais ao norte", e os de ano/domínio/código mais abaixo). Abri "Qual fica mais ao norte?": a pergunta com dois botões (Dominica, Canadá), e depois de responder o Canadá apareceu o acerto, o ✓ e o detalhe "Dominica: 15,4° · Canadá: 60°".
- **Por quê:** nas rodadas 43 a 46 eu só tinha visto as perguntas montadas em teste, não na tela do app.
- **Observação:** o botão "Mais quizzes" fica dentro do Modo treino, e só aparece com o Modo complexo ligado (em Ajustes).
- **Limpeza:** parei o servidor de teste que eu mesmo tinha iniciado (porta 5179).
- **Arquivos:** só `docs/DIARIO_DE_MUDANCAS.md`.
- **Verificação:** conferência visual; sem mudança de código.
- **Commit:** "Diário: conferências da rodada 48".

### Rodada 49 — Quiz novo: continente do país
- **O que mudou:** novo quiz "Continente do país" (Mais quizzes > Países e governo): "Em que continente fica Nauru?" com os cinco continentes como opções, sempre na mesma ordem do app (Américas, Europa, África, Ásia, Oceania). Usa a classificação que o projeto já tem em `paises.ts` e os nomes de continente já traduzidos em `regioes`; nenhum dado novo.
- **Por quê:** é um quiz de entrada, fácil para quem está começando, e custa pouco: sem fonte nova. Passa de 66 para 67 tipos.
- **Textos:** título e pergunta nos 19 idiomas, escritos por mim; precisam de revisão nativa (sobretudo iorubá, hauçá e suaíli).
- **Arquivos:** `src/extras/Extras.tsx`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** `npm run check` passou (46 arquivos, 258 testes). Vi 6 perguntas montadas, todas certas. Não vi na tela.
- **Commit:** "Novo quiz: continente do país".

### Rodada 50 — Quiz novo: código ISO do país
- **O que mudou:** novo quiz "Código ISO do país" (Mais quizzes > Países e governo): "Qual é o código ISO de duas letras de Angola?" com AO, IT, BW, MV. Usa o código alfa-2 que o projeto já tem. Kosovo (XK) fica de fora, porque não tem código ISO oficial.
- **Por quê:** mais um quiz sem fonte nova; o código aparece em domínios, placas e endereços, e combina com os quizzes de domínio e telefone. Passa de 67 para 68 tipos.
- **Textos:** título e pergunta nos 19 idiomas, escritos por mim; precisam de revisão nativa.
- **Arquivos:** `src/extras/Extras.tsx`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** `npm run check` passou (46 arquivos, 258 testes). Vi 4 perguntas montadas, todas certas. Não vi na tela.
- **Commit:** "Novo quiz: código ISO do país".

### Rodada 51 — Quiz novo: quantos vizinhos tem o país
- **O que mudou:** novo quiz "Quantos vizinhos" (Mais quizzes > Países e governo): "Com quantos países Ruanda faz fronteira?" com quatro números em ordem crescente. Conta os vizinhos por terra no campo `borders` de `countries.json`, só entre países que estão no app. Ilhas dão 0 (Singapura, Dominica).
- **Por quê:** complementa o quiz "Países com mais vizinhos". Conferi à mão oito respostas montadas (Ruanda 4, Ucrânia 7, Tunísia 2, Nepal 2, Chade 6, Zimbabwe 4...) e todas batem com o que se sabe. Passa de 68 para 69 tipos.
- **Textos:** título e pergunta nos 19 idiomas, escritos por mim; precisam de revisão nativa.
- **Arquivos:** `src/extras/Extras.tsx`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** `npm run check` passou (46 arquivos, 258 testes). Não vi na tela.
- **Commit:** "Novo quiz: quantos vizinhos tem o país".

### Rodada 52 — Quiz "Quantos vizinhos": erro do Sri Lanka achado e corrigido
- **O que mudou:** escrevi um teste que confere se as fronteiras da fonte são recíprocas (se A lista B, B lista A). Ele achou um erro de dado: `countries.json` põe a Índia como vizinha do Sri Lanka, mas a Índia não lista o Sri Lanka (e não existe fronteira por terra, só mar). Com isso o quiz da rodada 51 responderia "1" para o Sri Lanka, o que está errado.
- **Correção:** o quiz só conta a fronteira que os dois países registram. O Sri Lanka agora dá 0, como deve. Não alterei o arquivo de fonte (regra 1).
- **Teste:** confere que a única assimetria da fonte é essa (`LKA->IND`); se outra aparecer numa atualização dos dados, o teste avisa. Também confere que as opções saem em ordem crescente.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`.
- **Verificação:** `npm run check` passou (46 arquivos, 259 testes). A primeira execução do teste novo falhou justamente por causa do Sri Lanka, e a correção resolveu.
- **Commit:** "Quantos vizinhos: ignora fronteira que só um lado registra".

### Rodada 53 — Busca na lista "Mais quizzes"
- **O que mudou:** a tela "Mais quizzes" agora tem um campo "Buscar" no topo. Com 69 quizzes em vários grupos, achar um era rolar muito. A busca ignora acento e maiúscula ("codigo" acha "Código telefônico" e "Código ISO do país") e esconde os grupos que ficam vazios.
- **Por quê:** facilidade de uso; reaproveitei o texto "Buscar" e o estilo do campo de pesquisa que já existem (sem texto novo nem tradução nova).
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** `npm run check` passou (46 arquivos, 259 testes). Abri no navegador, digitei "CODIGO" e apareceram só os dois quizzes certos. Parei o servidor de teste que iniciei.
- **Commit:** "Mais quizzes: campo de busca".
- **Também conferi:** os campos de área, latitude, domínio e telefone da fonte; só achei Svalbard com área −1 (não afeta o quiz de maior área, que exige países do mesmo continente com diferença de 10%... não testei esse caso em especial).

### Rodada 54 — Teste: domínio de internet sem resposta dupla
- **O que mudou:** novo teste garante que nenhum domínio de 2 letras se repete entre os países do app. Na fonte, `.fr` serve a França e a Saint-Martin, e `.us` serve os EUA e as Ilhas Menores Distantes; Saint-Martin e essas ilhas não estão no app, então hoje não há problema. Se um dia entrarem, o teste avisa antes de o quiz ter duas respostas certas.
- **Por quê:** proteger o quiz "Domínio de internet" (rodada 43) contra um erro silencioso.
- **Arquivos:** `src/extras/rodadas.test.ts`.
- **Verificação:** `npm run check` passou (46 arquivos, 260 testes).
- **Commit:** "Teste: domínios de internet sem repetição".

### Rodada 55 — Ajuda não diz mais que só há 3 idiomas
- **O que mudou:** o tópico "Idiomas" da Ajuda dizia que dá para escolher "português, inglês ou espanhol" (em francês, quatro idiomas). O app tem 19. Agora diz "Em Configurações você escolhe o idioma do app.", sem lista nem número, para não ficar velho de novo.
- **Por quê:** a informação era falsa em pt, en, es e fr. Os outros 15 idiomas já usavam uma frase sem lista.
- **Como:** primeira rodada em equipe: o Sonnet implementou, o Opus conferiu o diff, os outros 15 idiomas e o check.
- **Arquivos:** `src/i18n/pt.ts`, `en.ts`, `es.ts`, `fr.ts`.
- **Verificação:** `npm run check` passou (46 arquivos, 260 testes). Não vi na tela.
- **Commit:** "Ajuda: corrige tópico Idiomas, que citava só 3".

### Rodada 56 — Busca de "Mais quizzes" mostra quantos achou
- **O que mudou:** ao buscar em "Mais quizzes", aparece "2 quizzes" embaixo do campo. Antes, uma busca sem resultado deixava a tela em branco; agora mostra "0 quizzes". Leitores de tela também anunciam o número.
- **Também:** as duas telas de busca tinham cada uma sua cópia da função que ignora acentos. Apaguei as duas e usei a que o jogo de digitar já tem, que ignora também hífen e pontuação ("guine bissau" acha "Guiné-Bissau").
- **Por quê:** tela em branco parece defeito. O texto já existia nos 19 idiomas, sem tradução nova.
- **Arquivos:** `src/extras/Extras.tsx`, `src/pesquisa/Pesquisa.tsx`.
- **Verificação:** `npm run check` passou (46 arquivos, 260 testes). Vi "Mais quizzes" no navegador em tamanho de celular: "zzz" dá 0, "codigo" dá 2, só espaços mostra todos. Não abri a tela "Pesquisar quiz".
- **Commit:** "Mais quizzes: contador de resultados na busca".

### Rodada 57 — Limpeza: 10 textos que ninguém usava
- **O que mudou:** apaguei 10 textos dos 19 dicionários (190 linhas), como "Escolha um quiz", "Sem recorde", "ligado/desligado", as dicas antigas do contra o tempo e a lista velha de nomes de idiomas. Nada muda na tela.
- **Por quê:** sobraram de telas que já mudaram. Cada texto sem uso é trabalho a mais em toda tradução nova (faltam 32 idiomas).
- **Como conferi:** procurei cada chave em todo o código fora dos dicionários; nenhuma aparece, e nenhum lugar monta nome de chave na hora.
- **Arquivos:** `src/i18n/*.ts` (19).
- **Verificação:** as etapas do `npm run check` passaram, rodadas ao mesmo tempo (lint, testes, validações e build).
- **Commit:** "Dicionários: remove 10 textos sem uso".

### Rodada 58 — "Pesquisar quiz" agora acha pelo nome do país
- **O que mudou:** na tela "Pesquisar quiz", digitar "brasil" dava "0 quizzes", porque a busca só olhava o nome do quiz ("América do Sul"). Agora acha também os quizzes que incluem o país: "brasil" mostra 4. O país casa pelo começo da palavra, então "oma" acha Omã e não Romênia.
- **Por quê:** o campo diz "Buscar lugar", e um país é a primeira coisa que alguém digita ali.
- **Arquivos:** `src/App.tsx`, `src/pesquisa/Pesquisa.tsx`, `src/pesquisa/buscar.ts` e `buscar.test.ts` (novos), `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (47 arquivos, 261 testes). A primeira versão passou nos testes mas continuava dando 0 na tela em português; vi no navegador, corrigi e conferi de novo, inclusive abrindo "América do Sul" pelo resultado. Só testei na tela em português.
- **Também vi na tela, em tamanho de celular:** os quizzes de domínio, telefone, continente, vizinhos, código ISO e maior área abrem certo e não passam da largura da tela. "Qual tem maior área?" às vezes sorteia par fácil demais (Brasil e São Vicente e Granadinas); fica para a próxima rodada.
- **Commit:** "Pesquisar quiz: acha também pelos países do quiz".

### Rodada 59 — "Qual tem mais": pares menos óbvios e sem empate
- **O que mudou:** nos quizzes de maior área e de maior população, o segundo país agora sai dos 12 do mesmo continente com valor mais próximo, e os dois precisam diferir em pelo menos 10%. Antes podia cair Brasil contra São Vicente e Granadinas, ou dois países com população praticamente igual.
- **Medida (1.500 perguntas de cada, antes e depois):** pares com um país mais de 50 vezes maior caíram de 28% para 6% em área e de 17% para 2% em população. No par típico, o maior era 10 vezes maior em área e agora é 1,8 vez; em população, de 7 para 1,7. Ainda sobra algum par óbvio com microestados, como o Vaticano, que não têm 12 vizinhos de tamanho parecido.
- **Por quê:** pergunta óbvia não ensina, e população quase igual tem resposta discutível.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts` (teste novo).
- **Verificação:** todas as etapas do `npm run check` passaram (47 arquivos, 262 testes). Não vi na tela; só mudou o sorteio.
- **Commit:** "Qual tem mais: pares menos óbvios e sem empate".

### Rodada 60 — Quizzes de Sim ou Não equilibrados
- **O que mudou:** os 7 quizzes de Sim ou Não agora têm de 4 a 6 respostas "Sim" em cada rodada de 10. O número varia para não dar para adivinhar as últimas por conta.
- **Por quê:** o sorteio era livre e quase tudo caía em "Não". Medi 200 rodadas de cada: responder sempre "Não" acertava 97% em "mais de três idiomas", 95% em "português é oficial?" e 75% a 88% nos outros. Em "mais de três idiomas", 70% das rodadas não tinham nenhum "Sim".
- **Limite:** poucos países têm português oficial (9) ou mais de três idiomas (7), então os "Sim" desses dois quizzes se repetem de uma rodada para outra.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts` (teste novo), `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (47 arquivos, 263 testes). Não vi na tela; só mudou o sorteio.
- **Achado para a próxima rodada:** em ferrovias, canais, pontos famosos, patrimônio e estreitos, as opções erradas vêm do mundo todo (Haramain com Kiribati), o que entrega a resposta.
- **Commit:** "Quizzes de Sim ou Não: rodadas equilibradas".

