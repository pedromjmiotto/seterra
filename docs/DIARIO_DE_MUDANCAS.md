# Diário de mudanças do PeTerra

Este arquivo guarda **todas** as mudanças feitas no projeto, em linguagem simples.
Cada entrada diz: o que mudou, por quê, em quais arquivos e se foi verificado.
Para você me perguntar depois, use o número da rodada (por exemplo, "o que foi a rodada 7?").

**Como ler cada entrada**
- **O que mudou:** o efeito para quem joga ou para quem mexe no projeto.
- **Por quê:** o problema que a mudança resolve.
- **Arquivos:** onde mexi.
- **Verificação:** `npm run check` passou (lint, testes, validações e build) ou não.
- **Commit:** o código do commit no branch `melhorias-noite`.

Regras que valem para todas as rodadas: dados só de fonte aberta registrada em `DATA_SOURCES.md`; nada de CDN; sem publicar versão, sem gerar APK, sem push no `main`.

---

## Antes do loop (19/12/2026)

### Base: commit `b0096b8`
- **O que mudou:** interface em 16 idiomas novos (fr, de, it, nl, pl, ro, cs, sv, hu, id, sw, ha, yo, az, uz, fil); capitais, nomes de estados e notas de disputa traduzidos; fontes Noto Sans para escritas não latinas; dados brutos em `data/fontes/`; scripts em `scripts/dados`, `scripts/validacao`, `scripts/release`; planos em `docs/`.
- **Por quê:** abrir o app para mais idiomas e deixar o repositório organizado e reproduzível.
- **Verificação:** `npm run check` passou (40 arquivos de teste, 150 testes, build ok).
- **Cópia de segurança:** `C:\Users\User\Seterra-copia-2026-12-19` (estado antes do commit).

---

## Rodadas do loop (branch `melhorias-noite`)

_As rodadas aparecem abaixo, da mais antiga para a mais nova._

### Rodada 1 — Registro do trabalho de idiomas no PROGRESS.md
- **O que mudou:** o `PROGRESS.md` agora tem uma seção "Sem versão ainda" que conta o que foi feito desde a 0.92.0: 16 idiomas novos, capitais e estados traduzidos, fontes para outras escritas e a reorganização das pastas.
- **Por quê:** a regra 7 do projeto manda registrar cada parte no `PROGRESS.md`, e esse trabalho ainda não estava lá.
- **Arquivos:** `PROGRESS.md`, `docs/DIARIO_DE_MUDANCAS.md`.
- **Verificação:** só texto mudou; `npm run check` rodado no fim da rodada.
- **Commit:** "Registra no PROGRESS o trabalho de idiomas e a reorganização".

### Rodada 2 — Remoção da página temporária de benchmark
- **O que mudou:** apaguei `src/dev/Benchmark.tsx`, a página que rodava um roteiro de desempenho do mapa-múndi (aberta com `?bench`). O contador de FPS (`?fps`) continua.
- **Por quê:** o próprio arquivo dizia "TEMPORÁRIO… remover depois dos testes", só funcionava no modo de desenvolvimento e ninguém mais usava. Menos código para manter.
- **Arquivos:** `src/dev/Benchmark.tsx` (apagado), `src/main.tsx`.
- **Verificação:** `npm run check` passou (40 arquivos de teste, 150 testes, build ok). O arquivo está no Git e pode ser recuperado se for preciso.
- **Commit:** "Remove a página temporária de benchmark".

### Rodada 3 — Limpeza de aviso no script de vulcões
- **O que mudou:** tirei duas variáveis (`lat` e `lon`) que o script `build-vulcoes.mjs` declarava e nunca usava.
- **Por quê:** eram os únicos avisos de lint que eram lixo de verdade. Os outros avisos (efeitos de React com lista de dependências curta, e arquivos que exportam mais que componentes) são intencionais e mudá-los poderia quebrar o jogo, então deixei como estão.
- **Arquivos:** `scripts/dados/build-vulcoes.mjs`.
- **Verificação:** `npm run check` passou (40 arquivos de teste, 150 testes, build ok).
- **Commit:** "Tira variáveis sem uso do script de vulcões".

### Rodada 4 — Auditoria dos dados dos quizzes e correção de um nome de lago
- **O que mudou:** rodei uma auditoria em todos os arquivos de dados dos quizzes (nomes vazios, repetidos, com espaços sobrando, sem tradução). O único erro real era o lago "Lago de  Erepecu", com dois espaços no nome. O script `build-lugares.mjs` agora limpa espaços repetidos nos nomes (pt, en e es) e o `lugares.json` foi gerado de novo; só esse nome mudou.
- **Por quê:** o nome vem do Natural Earth já com o erro, e no modo digitar quem escreve com um espaço só não acertaria.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`.
- **Verificação:** comparei o arquivo novo com o anterior e só esse nome mudou; `npm run check` passou (40 arquivos de teste, 150 testes, build ok).
- **Nomes repetidos (resolvido na rodada 7):** lagos e cordilheiras com o mesmo nome em lugares diferentes não geram problema no quiz; ver a rodada 7.
- **Commit:** "Limpa espaços repetidos nos nomes de lugares".

### Rodada 5 — Conferência dos dicionários de idiomas e "animal nacional" em espanhol
- **O que mudou:** conferi os 18 dicionários (os 16 novos, mais en e es) contra o português: nenhum texto ficou vazio e nenhum dos 16 novos ficou igual ao português. Em espanhol, "Animal símbolo" (jeito português de dizer) virou "Animal nacional", e a pergunta ficou "¿Cuál es el animal nacional de …?".
- **Por quê:** o texto antigo era compreensível, mas soava como português; "animal nacional" é o termo natural em espanhol.
- **Arquivos:** `src/i18n/es.ts`.
- **Verificação:** `npm run check` passou (40 arquivos de teste, 150 testes, build ok).
- **Limite da conferência:** ela só mostra texto não traduzido ou vazio; não mede se a tradução está boa. Isso ainda precisa de falantes nativos.
- **Commit:** "Espanhol: animal nacional no lugar de animal símbolo".

### Rodada 6 — Teste que impede nomes com espaço duplo
- **O que mudou:** novo teste `src/data/nomesLimpos.test.ts`. Ele abre todos os arquivos JSON de dados e falha se algum nome (`pt`, `en` ou `es`) tiver espaço duplo ou espaço no começo ou no fim.
- **Por quê:** o erro "Lago de  Erepecu" (rodada 4) veio de uma fonte aberta. Sem o teste, ele poderia voltar na próxima vez que um script de dados for rodado de novo.
- **Arquivos:** `src/data/nomesLimpos.test.ts` (novo).
- **Verificação:** o teste passa nos 40 arquivos de dados e o `npm run check` completo passou (41 arquivos de teste, 190 testes, build ok).
- **Tropeço desta rodada:** a primeira versão do teste usava `node:fs`, e o build recusou porque o app não tem os tipos do Node. Eu commitei sem olhar o resultado final do check, então esse commit saiu com o build quebrado. Corrigi logo em seguida trocando por `import.meta.glob` do Vite, e passei a olhar o código de saída do check antes de commitar.
- **Commits:** "Teste: nomes dos dados sem espaço duplo" (com o build quebrado) e "Teste de nomes: lê os JSON pelo Vite" (corrige).

### Rodada 7 — Conferência de três pontos, sem mudar código
- **O que mudou:** nada no código. Conferi três coisas e anotei o resultado.
  1. **Idioma da página:** o app já atualiza o atributo `lang` do HTML a cada troca de idioma (`src/config.ts`). Isso ajuda leitores de tela e a escolha certa da fonte. Está certo.
  2. **Nomes repetidos em lagos e cordilheiras:** a função que sorteia as quatro opções (`quatro`, em `src/extras/Extras.tsx`) já tira das opções erradas qualquer lugar com o mesmo nome da resposta certa. Então "Grand Lake" ou "Serra Nevada" nunca aparecem duas vezes na mesma pergunta. Não precisa de correção.
  3. **Peso das fontes:** as fontes para escritas ainda sem idioma no jogo (árabe, hebraico, indianas, tailandesa, chinesa, japonesa, coreana etc.) somam cerca de 8,7 MB e entram no pacote que o app guarda para funcionar sem internet. Hoje ninguém consegue escolher esses idiomas, então é peso sem uso por enquanto. Não removi, porque foi pedido instalar essas fontes para quando os idiomas chegarem. Se esses idiomas demorarem, vale tirar.
- **Por quê:** evitar "consertar" o que já funciona e deixar registrado o que foi checado.
- **Arquivos:** `docs/DIARIO_DE_MUDANCAS.md`.
- **Verificação:** nenhuma mudança de código; o último `npm run check` (rodada 6) passou.
- **Commit:** "Diário: conferências da rodada 7".

### Rodada 8 — Quiz novo: "Ano de independência do país"
- **O que mudou:** novo quiz em "Mais quizzes", grupo "Países e governo". A pergunta é "Em que ano {país} se tornou independente?", com quatro anos como opção. Usa os 156 países de `independencia.json` que têm data e nenhuma observação especial (países com datas ambíguas, como França, Portugal ou Hungria, ficam de fora de propósito). O nome do quiz e a pergunta foram escritos nos 19 idiomas do app.
- **Por quê:** o arquivo de datas de independência (item 226) existia mas nenhum quiz o usava. É um quiz a mais sem precisar de dado novo.
- **Arquivos:** `src/extras/Extras.tsx`, `src/i18n/*.ts` (19), `src/data/independencia.test.ts` (novo), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** `npm run check` passou (42 arquivos de teste, 192 testes, build ok). O teste novo confere o formato e a faixa dos anos, e que o quiz tem pelo menos 100 países e 30 anos diferentes.
- **Atenção:** as datas vêm do conhecimento do modelo (exceção que você autorizou em 2026-12-16) e continuam marcadas para sua revisão. As frases nos 16 idiomas novos foram escritas pelo modelo e precisam de revisão de falantes nativos. Não abri o app para ver o quiz na tela.
- **Commit:** "Novo quiz: ano de independência do país".

### Rodada 9 — Controles nativos escuros no tema claro (corrigido) e teste do quiz novo na tela
- **O que mudou:** corrigi um defeito visual em `src/index.css`. Com o tema em "automático" e o computador no modo claro, o app marcava os controles do navegador como escuros. Resultado: o seletor de Idioma nas Configurações aparecia como uma caixa escura com texto cinza, quase ilegível (e a barra de rolagem também escurecia). Agora o escurecimento automático só vale quando o sistema está mesmo no modo escuro; o tema escuro escolhido à mão continua igual.
- **Como achei:** abri o app no navegador do app (servidor de desenvolvimento), liguei o "Modo complexo" e olhei as Configurações com uma captura de tela.
- **Teste na tela do quiz da rodada 8:** apareceu em "Mais quizzes" com o nome "Ano de independência do país". A pergunta saiu certa ("Em que ano Bielorrússia se tornou independente?"), com quatro anos diferentes e boa aparência.
- **Para olhar depois (não mexi):** as perguntas usam o nome do país sem artigo ("Bielorrússia" em vez de "a Bielorrússia"). Esse é o padrão que os outros quizzes já têm; arrumar bem exige uma regra de artigos por país e idioma.
- **Arquivos:** `src/index.css`.
- **Verificação:** `npm run check` passou (42 arquivos de teste, 192 testes, build ok); confirmei na tela o seletor claro no tema claro e escuro no tema escuro. O servidor de teste que eu abri foi encerrado.
- **Commit:** "Tema automático: controles nativos escuros só com o sistema escuro".

### Rodada 10 — Ícones iguais nos quizzes de países da lista de Mapas
- **O que mudou:** na lista de Mapas > Países, três quizzes (América do Norte e Central, América do Sul e Caribe, Europa) apareciam com o ícone de mapa dobrado, enquanto Mundo, África, Ásia e Oceania usavam o globo. Agora todos usam o globo. A tela da Europa já usava o globo no cabeçalho, então a lista estava inconsistente com ela.
- **Por quê:** os ícones estavam ligados a nomes antigos de quiz (`europa`, `america`); os nomes atuais (`cont:Europa`, `grupo:norte-central`, `grupo:sul-caribe`) caíam no ícone padrão. A tela de estatísticas usa a mesma função e também fica certa.
- **Como achei:** abri o app em tamanho de celular (375 pixels) no navegador do app e olhei as telas inicial, Modo treino e Mapas.
- **Arquivos:** `src/components/icones.ts`.
- **Verificação:** `npm run check` passou (42 arquivos de teste, 192 testes, build ok) e conferi na tela depois da mudança. O navegador voltou ao tamanho normal e o servidor de teste que eu abri foi encerrado.
- **Commit:** "Ícone de globo nos quizzes de Europa e Américas".

### Rodada 11 — Anos em ordem nos quizzes de ano
- **O que mudou:** nos quizzes "Ano de criação do país" e "Ano de independência do país", as quatro opções agora aparecem em ordem cronológica (por exemplo 1948, 1960, 1964, 1991) em vez de embaralhadas.
- **Por quê:** com anos, a ordem natural ajuda a comparar e a raciocinar ("foi antes ou depois da Segunda Guerra?"). Embaralhado, o jogador perde tempo só lendo.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** `npm run check` passou (42 arquivos de teste, 192 testes, build ok). Não conferi na tela desta vez; a mudança é uma ordenação simples e o tipo foi checado pelo build.
- **Commit:** "Opções de ano em ordem cronológica".

### Rodada 12 — Procura por código e dados sem uso (nada para apagar)
- **O que mudou:** nada no app. Só este registro.
- **Por quê:** o objetivo pede apagar o que não é necessário. Procurei arquivos de código que ninguém importa e arquivos de dados que ninguém cita.
- **Resultado:** o único arquivo de código sem importador é `src/main.tsx`, que é a entrada do app (normal). Os arquivos de dados "sem citação" (`cities/`, `estadosAmerica/`, `study/`) são carregados em bloco por `import.meta.glob`, então estão em uso. Os avisos do lint que sobram são os já conhecidos e intencionais.
- **Arquivos:** `docs/DIARIO_DE_MUDANCAS.md`.
- **Verificação:** só leitura; não mudei código, então não precisei rodar o `npm run check` de novo (o último, da rodada 11, passou).
- **Commit:** "Diário: conferências da rodada 12".

### Rodada 13 — Teste com datas de independência bem conhecidas
- **O que mudou:** novo teste em `src/data/independencia.test.ts` que confere o ano de 10 países cuja data todo mundo sabe (Brasil 1822, EUA 1776, Índia 1947, México 1821, Argentina 1816, Nigéria 1960, Quênia 1963, Paquistão 1947, Ucrânia 1991, Angola 1975).
- **Por quê:** os dados do quiz vêm do conhecimento do modelo e esperam revisão sua. Esse teste impede que uma edição futura estrague as datas mais óbvias sem ninguém notar. Conferi os dez valores antes: estão certos.
- **Arquivos:** `src/data/independencia.test.ts`.
- **Verificação:** `npm run check` passou (42 arquivos, 193 testes, build ok).
- **Commit:** "Teste: datas de independência conhecidas".

### Rodada 14 — Teste geral das rodadas dos quizzes extras
- **O que mudou:** novo teste `src/extras/rodadas.test.ts`. Ele monta uma rodada de cada um dos quizzes extras e confere, em cada pergunta, que a resposta certa está entre as opções e que não há opções repetidas. Para isso a função `montar` em `src/extras/Extras.tsx` passou a ser exportada (nenhuma outra mudança no app).
- **Por quê:** são 61 tipos de quiz e só alguns tinham teste. Um erro de dados que repetisse uma opção ou perdesse a resposta certa passaria despercebido. Agora o `npm run check` pega isso.
- **Limite honesto:** os quizzes que precisam das formas do mapa (como "Nomear no mapa") não entram, porque o teste não carrega o mapa; ele exige que pelo menos 40 dos 61 sejam verificados, para não passar vazio.
- **Arquivos:** `src/extras/rodadas.test.ts`, `src/extras/Extras.tsx`.
- **Verificação:** a primeira tentativa falhou no `npm run check` (erro de tipo no teste, nada foi commitado); corrigi e o check passou. Nenhum problema de dados apareceu.
- **Commit:** "Teste geral das rodadas dos quizzes extras".

### Rodada 15 — Teste também pega texto quebrado nas perguntas
- **O que mudou:** o teste geral das rodadas (`src/extras/rodadas.test.ts`) agora também confere que o texto da pergunta e o rótulo de cada opção não estão vazios e não contêm "undefined", "NaN" nem "[object".
- **Por quê:** esses são os sinais típicos de um dado faltando ou de um texto mal montado, e apareceriam só para o jogador. Agora o `npm run check` avisa antes.
- **Resultado:** nenhum problema encontrado nos quizzes verificados.
- **Arquivos:** `src/extras/rodadas.test.ts`.
- **Verificação:** `npm run check` passou.
- **Commit:** "Teste: sem texto quebrado nas perguntas extras".

### Rodada 16 — Quais quizzes extras ficam de fora do teste geral (só leitura)
- **O que mudou:** nada no app. Só este registro.
- **Por quê:** o teste da rodada 14 ignora quizzes que dão erro sem o mapa. Quis saber se algum erro escondia um defeito de verdade.
- **Resultado:** 11 quizzes dão rodada vazia só porque dependem do mapa (Nomear no mapa, Rota, Ordem e os de fronteira/membros: UE, Mercosul, OPEP, Brasil, China, Rússia, Índia, Alemanha). Isso é esperado. Nenhum quiz dá erro de programa.
- **Para olhar depois (não mexi):** três quizzes têm poucas perguntas por rodada, por terem lista curta de dados: Estreitos (3), Moedas antigas (3) e Países que mudaram de nome (5). Não é bug, mas a rodada acaba cedo; ampliar exige novos dados de fonte registrada.
- **Arquivos:** `docs/DIARIO_DE_MUDANCAS.md`. Usei um teste temporário e apaguei em seguida.
- **Verificação:** sem mudança de código, então não rodei o `npm run check` de novo (o da rodada 15 passou).
- **Commit:** "Diário: conferências da rodada 16".

### Rodada 17 — Teste: toda pergunta traduzida cita o país
- **O que mudou:** novo teste `src/i18n/perguntas.test.ts`. Para cada um dos 19 idiomas, ele chama cada pergunta com nome de país dos quizzes de países e confere que o nome aparece no texto.
- **Por quê:** as traduções foram feitas em lote para 19 idiomas. Uma pergunta que esquecesse o nome do país ("Em que ano … se tornou independente?") seria um quiz impossível de entender, e ninguém notaria sem falar o idioma.
- **Resultado:** nenhum defeito achado; as perguntas de todos os idiomas citam o país.
- **Arquivos:** `src/i18n/perguntas.test.ts`.
- **Verificação:** `npm run check` passou.
- **Commit:** "Teste: perguntas traduzidas citam o país".

### Rodada 18 — Teste: nomes de quiz únicos e não vazios em cada idioma
- **O que mudou:** novo teste `src/i18n/titulos.test.ts`. Em cada um dos 19 idiomas, confere que os nomes dos quizzes extras no menu não estão vazios e que nenhum nome se repete.
- **Por quê:** com tradução em lote, dois quizzes podiam acabar com o mesmo nome (por exemplo, duas formas de dizer "Rios"). No menu o jogador não saberia qual é qual.
- **Resultado:** nenhum problema; todos os nomes são distintos em todos os idiomas.
- **Arquivos:** `src/i18n/titulos.test.ts`.
- **Verificação:** `npm run check` passou.
- **Commit:** "Teste: nomes de quiz únicos em cada idioma".

### Rodada 19 — Bug: nomes de 6 quizzes saíam no idioma errado (português, inglês e espanhol)
- **O que mudou:** em `src/i18n/pt.ts`, `en.ts` e `es.ts`, seis nomes de quiz estavam trocados: Capitais de províncias do Canadá, de estados australianos, de regiões da Rússia e de províncias da Argentina, e Bandeiras de províncias do Canadá e de regiões da Itália. Quem usava o app em português via esses seis em **espanhol**; quem usava em inglês ou em espanhol via em **português**. Agora cada idioma mostra o seu (o inglês ganhou tradução nova, por exemplo "Capitals of Canadian provinces").
- **Como achei:** comparei os nomes de quiz do inglês com os dos outros idiomas e vi seis iguais ao espanhol.
- **Por quê importa:** é a primeira coisa que a pessoa lê no menu, e o idioma principal do app (português) estava errado nesses seis.
- **Teste novo:** `src/i18n/titulos.test.ts` agora garante que o nome em inglês nunca repete o do português nem o do espanhol (nomes de uma palavra só ficam de fora, porque podem coincidir de verdade).
- **Arquivos:** `src/i18n/pt.ts`, `src/i18n/en.ts`, `src/i18n/es.ts`, `src/i18n/titulos.test.ts`.
- **Verificação:** `npm run check` passou. Não vi na tela; a conferência foi pelos textos e pelo teste.
- **Para revisão sua:** as seis traduções em inglês foram escritas por mim.
- **Commit:** "Corrige nomes de 6 quizzes trocados entre pt, en e es".

### Rodada 20 — Mais um texto em português nos idiomas inglês e espanhol
- **O que mudou:** a linha de fonte das cidades ("Fonte: Natural Earth 10m, cidades mais populosas de cada país (domínio público).") aparecia em **português** também no inglês e no espanhol. Agora o inglês diz "Source: Natural Earth 10m, most populous cities of each country (public domain)." e o espanhol "Fuente: Natural Earth 10m, ciudades más pobladas de cada país (dominio público).". Também ajustei no espanhol "América Central (incl. Caribe)" para "(incl. el Caribe)".
- **Como achei:** comparei todos os textos de cada idioma com os do português e listei os que eram idênticos e longos. Os outros 16 idiomas estão limpos; no espanhol sobraram só frases que valem nos dois idiomas.
- **Arquivos:** `src/i18n/en.ts`, `src/i18n/es.ts`.
- **Verificação:** `npm run check` passou. Não vi na tela. As duas traduções novas foram escritas por mim e esperam sua revisão.
- **Commit:** "Fonte das cidades traduzida em inglês e espanhol".

### Rodada 21 — Teste permanente: frase longa não pode ficar em português em outro idioma
- **O que mudou:** novo teste `src/i18n/copias.test.ts`. Em 17 idiomas (todos menos português e espanhol), nenhuma frase longa pode ser igual à do português. Nomes de fontes de dados (Natural Earth, Wikidata etc.) e links ficam de fora.
- **Por quê:** nas rodadas 19 e 20 achei textos que ficaram em português no inglês e no espanhol. Com isso virando teste, o `npm run check` pega o próximo caso sozinho.
- **Limite:** o espanhol fica de fora porque coincide de verdade com o português em frases curtas; ele continua conferido à mão. Frases curtas também não entram.
- **Arquivos:** `src/i18n/copias.test.ts`.
- **Verificação:** `npm run check` passou.
- **Commit:** "Teste: frases longas não ficam em português em outros idiomas".

### Rodada 22 — Varredura de textos quebrados em todos os idiomas e um acerto em romeno
- **O que mudou:** varri os textos dos 19 idiomas atrás de sobras de programação (`{`, `}`, `$`, "undefined", "TODO"), espaços duplos e textos vazios. Não achei nenhum problema. O único item que apareceu é `ordemResposta`, que termina com espaço de propósito ("Ordem certa: "), e é assim em todos os idiomas.
- **Acerto pequeno:** em romeno, "Ordine corectă:" virou "Ordinea corectă:" (forma com artigo, a que um falante usaria). Escrito por mim; espera revisão de um falante.
- **Arquivos:** `src/i18n/ro.ts`.
- **Verificação:** `npm run check` passou.
- **Commit:** "Romeno: Ordinea corectă".

### Rodada 23 — Espanhol: "Animal nacional por país" no menu
- **O que mudou:** em `src/i18n/es.ts`, o nome do quiz de animal símbolo estava igual ao português ("Animal símbolo por país"). Em espanhol o normal é "Animal nacional", e a pergunta do próprio quiz já usava essa forma (rodada 5). Agora o menu diz "Animal nacional por país".
- **Como achei:** listei as frases do espanhol idênticas às do português (12). As outras 11 valem nos dois idiomas ("Últimos 10 resultados", "Mapa realista", "Capital → país" etc.).
- **Arquivos:** `src/i18n/es.ts`.
- **Verificação:** `npm run check` passou. Escrito por mim; espera revisão de falante nativo.
- **Commit:** "Espanhol: Animal nacional por país".

### Rodada 24 — PROGRESS.md em dia
- **O que mudou:** a seção "Sem versão ainda" do `PROGRESS.md` ganhou duas linhas: as correções que o loop fez (seletor de idioma, ícones, anos em ordem, nomes de quiz e textos no idioma errado) e os testes novos.
- **Por quê:** a regra do projeto pede `PROGRESS.md` atualizado; sem isso, quem abrir o projeto não saberia dessas mudanças.
- **Arquivos:** `PROGRESS.md`.
- **Verificação:** só texto; `npm run check` passou mesmo assim.
- **Commit:** "PROGRESS: correções e testes do loop da noite".

### Rodada 25 — Teste que prova a ordem dos anos (rodada 11)
- **O que mudou:** o arquivo `src/extras/rodadas.test.ts` ganhou um teste para os dois quizzes de ano (criação e independência): cada pergunta tem 4 opções, todas com anos diferentes, em ordem crescente.
- **Por quê:** na rodada 11 mudei a ordem das opções sem ver na tela. Agora a mudança está provada por teste e não volta a quebrar sem aviso.
- **Arquivos:** `src/extras/rodadas.test.ts`.
- **Verificação:** `npm run check` passou.
- **Commit:** "Teste: opções dos quizzes de ano em ordem".

### Rodada 26 — Quizzes de moedas antigas, nomes antigos e países que mudaram de nome ficaram maiores
- **O que mudou:** em `scripts/dados/build-lote3-memoria.mjs` (e no `src/data/lote3Memoria.json` regenerado), as listas curtas ganharam fatos muito conhecidos:
  - Moedas antigas: de 3 para 12 (marco alemão, franco francês, lira italiana, peseta, escudo português, florim holandês, dracma, libra irlandesa, zaire).
  - Nomes antigos: de 9 para 13 (Zaire, Daomé, Basutolândia, Bechuanalândia).
  - Países que mudaram de nome: de 5 para 14 (Ceilão, Pérsia, Sião, Costa do Ouro, Rodésia do Norte, Daomé, Zaire, Basutolândia, Bechuanalândia).
- **Por quê:** a rodada 16 mostrou que esses três quizzes só tinham 3 a 5 perguntas, e a partida acabava cedo.
- **Fonte:** conhecimento do modelo, permitido pela exceção do usuário de 2026-12-14 (itens 256, 257 e 258 do CLAUDE.md), registrado em `DATA_SOURCES.md` e marcado para revisão sua.
- **Para olhar depois:** esses valores ficam em português dentro do dado, nos 19 idiomas (limite que já existia nas listas antigas).
- **Arquivos:** `scripts/dados/build-lote3-memoria.mjs`, `src/data/lote3Memoria.json`, `DATA_SOURCES.md`.
- **Verificação:** `npm run check` passou, incluindo o teste geral das rodadas. Só as três listas mudaram (conferi lista por lista). Não vi na tela.
- **Commit:** "Mais perguntas em moedas antigas, nomes antigos e mudanças de nome".

### Rodada 27 — Correção de um erro meu da rodada 26 (moedas antigas)
- **O que mudou:** na rodada 26 eu tinha colocado 9 moedas antigas no quiz "Moeda antiga". Ao olhar uma rodada de perguntas montada, vi que a pergunta diz "Qual era a moeda de X **antes da mudança de nome**?". Isso serve para Zimbábue, Sri Lanka e Gana, mas fica errado para Alemanha, França, Itália, Espanha, Portugal, Países Baixos, Grécia e Irlanda, que passaram ao euro sem mudar de nome. Tirei essas oito. Ficou o Zaire (a República Democrática do Congo mudou de nome em 1997), e o quiz agora tem 4 moedas.
- **Por quê:** pergunta com enunciado errado é pior do que rodada curta.
- **Para olhar depois:** o quiz de moedas continua curto (4). Para crescer sem erro, a pergunta teria de mudar nos 19 idiomas (por exemplo "Qual era a moeda de X antes da atual?"). Não fiz agora porque é uma tradução em lote.
- **Arquivos:** `scripts/dados/build-lote3-memoria.mjs`, `src/data/lote3Memoria.json`, `DATA_SOURCES.md`.
- **Verificação:** `npm run check` passou. As listas de nomes antigos (13) e de mudança de nome (14) da rodada 26 ficaram como estavam; conferi uma rodada de cada e as perguntas fazem sentido.
- **Commit:** "Moedas antigas: só países que mudaram de nome".

### Rodada 28 — Leitura de perguntas reais de oito quizzes (só leitura)
- **O que mudou:** nada no app. Só este registro.
- **Por quê:** na rodada 27 achei um erro de enunciado só olhando uma rodada montada. Repeti o método em mais oito quizzes: esportes, instrumentos, danças, fronteiras que mudaram, países extintos, estreitos, "dois idiomas oficiais" e canal-país.
- **Resultado:** todas as perguntas amostradas têm enunciado coerente e a resposta certa fica entre as opções (ex.: "Qual é o instrumento típico de Argentina?" com Bandoneón; "De qual país surgiu Eritreia?" com Etiópia). Nenhum erro de dado.
- **Observações pequenas (não mexi):** (1) o estreito de Dardanelos aparece com países sem costa entre as opções (Eslováquia, Bielorrússia), o que facilita o acerto; escolher só países com costa seria melhor; (2) os nomes de país continuam sem artigo ("de Mongólia").
- **Arquivos:** `docs/DIARIO_DE_MUDANCAS.md`. Usei um teste temporário e apaguei em seguida.
- **Verificação:** sem mudança de código, então não rodei o `npm run check` (o da rodada 27 passou).
- **Commit:** "Diário: conferências da rodada 28".

### Rodada 29 — Quiz de estreitos: opções erradas só de países com costa
- **O que mudou:** no quiz "Estreitos" (`src/extras/Extras.tsx`), as três opções erradas agora vêm só de países que têm costa. Antes podiam aparecer países sem saída para o mar (por exemplo Eslováquia e Bielorrússia), que ninguém escolheria para um estreito.
- **Por quê:** achei isso na rodada 28 lendo uma pergunta real: "Em que país fica o Dardanelos?" com países sem mar entre as opções, o que entregava a resposta.
- **Teste novo:** `src/extras/rodadas.test.ts` confere que nenhuma opção do quiz de estreitos é país sem saída para o mar. Dados de "sem saída" vêm do `quizPaises.json` (Wikidata), já registrado.
- **Não resolvido:** o quiz continua com 3 estreitos; ampliar exige fonte ou exceção autorizada.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`.
- **Verificação:** `npm run check` passou. Não vi na tela.
- **Commit:** "Estreitos: opções só de países com costa".

### Rodada 30 — Arrumei uma frase confusa do diário e conferi os dois "Congo"
- **O que mudou:** só texto. Reescrevi uma frase da rodada 29 que citava o Quênia como exemplo e se corrigia no meio. Agora diz apenas "por exemplo Eslováquia e Bielorrússia".
- **Conferência:** no quiz "Tem dois idiomas oficiais?", os dois países chamados Congo aparecem com nomes diferentes ("Congo" e "República Democrática do Congo"), então a pergunta não fica ambígua. Amostrei uma rodada inteira e as 10 perguntas estão bem formadas.
- **Arquivos:** `docs/DIARIO_DE_MUDANCAS.md`.
- **Verificação:** sem mudança de código; o `npm run check` da rodada 29 passou.
- **Commit:** "Diário: conferências da rodada 30".

### Rodada 31 — Quiz de ferrovias: palavra "ferrovia" repetida na pergunta
- **O que mudou:** a pergunta do quiz de ferrovias saía como "Em que país fica a ferrovia **Ferrovia** Trans-iraniana?", porque muitos nomes de ferrovia já começam com "Ferrovia" e o modelo da pergunta também diz "ferrovia". Agora o código tira a palavra repetida do começo do nome: "Em que país fica a ferrovia Trans-iraniana?" (e "a ferrovia do Panamá", "a ferrovia de alta velocidade Pequim–Xangai"). Em `src/extras/Extras.tsx`.
- **Como achei:** olhei perguntas reais de 12 quizzes montados (método da rodada 28). Os outros 11 estavam bem.
- **Teste novo:** `src/extras/rodadas.test.ts` confere, em 20 rodadas, que a pergunta nunca repete "ferrovia ferrovia".
- **Para olhar depois (não mexi):** alguns nomes de ferrovia vêm do Wikidata em inglês ("Darjeeling Himalayan Railway", "Belgrade–Bar railway") e continuam assim; o nome "Primeira Ferrovia Transcontinental" ainda repete a palavra no meio. Também vi, só para revisão sua, que o animal símbolo da Costa Rica aparece como "Cariacu" (nome pouco comum) e o de San Marino como "Águia".
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`.
- **Verificação:** `npm run check` passou (46 arquivos, 254 testes). Não vi na tela.
- **Commit:** "Ferrovias: pergunta sem a palavra repetida".

### Rodada 32 — Quizzes de vulcões: opções erradas só de países que têm vulcão
- **O que mudou:** em "Em que país fica o vulcão X?" (vulcões e vulcões ativos), as opções erradas vinham de qualquer país do mesmo continente. Para o Krakatau apareciam Catar, Jordânia e Coreia do Sul; para o Akan, Emirados Árabes e Israel. Países sem vulcão entregavam a resposta. Agora as opções erradas vêm só de países que têm algum vulcão no quiz (do mesmo continente quando há pelo menos 4; senão, do mundo). Em `src/extras/Extras.tsx`.
- **Como achei:** olhei uma pergunta de cada um dos 36 quizzes ainda não lidos, o mesmo método das rodadas 28 e 31.
- **Teste novo:** `src/extras/rodadas.test.ts` confere que toda opção desses dois quizzes é país com vulcão.
- **Para olhar depois (não mexi):** (1) nos quizzes de lagos, golfos e rios, muitos nomes vêm em inglês, francês ou russo ("Sturgeon Lake", "Gulf of Finland", "Golfe du Lion"), sem tradução; corrigir pede tradução de nomes com fonte, fora do alcance de uma rodada; (2) "Grande Erg Oriental" e "Grand Erg Ocidental" estão escritos de forma diferente nos desertos; (3) a pergunta "X não tem saída para o mar?" com Sim/Não pode confundir pela dupla negação.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`.
- **Verificação:** `npm run check` passou (46 arquivos, 255 testes). Não vi na tela.
- **Commit:** "Vulcões: opções só de países com vulcão".

### Rodada 33 — Pergunta de "sem saída para o mar" sem dupla negação
- **O que mudou:** a pergunta do quiz "Países sem saída para o mar" era "X não tem saída para o mar?" com Sim/Não. Quem respondia "Não" estava dizendo "tem saída", uma dupla negação que confunde. Reescrevi de forma direta em 10 idiomas: português ("X é um país sem saída para o mar?"), espanhol, francês, alemão, italiano, holandês, polonês, romeno, tcheco e sueco. O inglês já era direto ("Is X landlocked?").
- **O que não muda:** a resposta certa continua a mesma ("Sim" quando o país não tem mar); só o enunciado ficou mais claro.
- **Não fiz:** os outros oito idiomas (húngaro, indonésio, suaíli, hauçá, iorubá, azeri, uzbeque e filipino) continuam na forma antiga, porque não tenho certeza de uma frase direta e natural neles. Fica para revisão de falante nativo.
- **Arquivos:** `src/i18n/pt.ts`, `es.ts`, `fr.ts`, `de.ts`, `it.ts`, `nl.ts`, `pl.ts`, `ro.ts`, `cs.ts`, `sv.ts`.
- **Verificação:** `npm run check` passou (46 arquivos, 255 testes). Frases escritas por mim, sem revisão nativa. Não vi na tela.
- **Commit:** "Pergunta de país sem saída para o mar sem dupla negação".

### Rodada 34 — Conferi os nomes dos desertos "Erg" (sem mudança)
- **O que mudou:** nada no código. Investiguei por que "Grande Erg Oriental" e "Grand Erg Ocidental" aparecem escritos de forma diferente no quiz de desertos.
- **O que achei:** os nomes vêm direto dos rótulos do Wikidata em `src/data/fisica.json`, que mistura grafias ("Grand Erg Occidental", "Gran Erg Oriental", "Grande Erg Oriental"...). Não há script que gere esses nomes, e corrigir à mão seria alterar dado de fonte, o que a regra 1 do projeto proíbe.
- **Para o usuário decidir:** autorizar uma lista de nomes em português revisada para desertos, marcada para revisão.
- **Arquivos:** só `docs/DIARIO_DE_MUDANCAS.md`.
- **Verificação:** sem mudança de código; o `npm run check` da rodada 33 passou.
- **Commit:** "Diário: conferências da rodada 34".

### Rodada 35 — Conferência sem mudança
- **O que mudou:** nada. Procurei o tipo de quiz "capitalMaior", que apareceu vazio numa amostra. Ele não existe no código: o nome veio de uma lista de teste minha, então não é defeito.
- **Por quê:** os defeitos fáceis de achar nos quizzes já foram corrigidos nas rodadas 28 a 33. O que sobra pede dado de fonte ou decisão do usuário (nomes de desertos, lagos e rios sem tradução, lista de moedas antigas, dicionários de mais idiomas).
- **Arquivos:** só `docs/DIARIO_DE_MUDANCAS.md`.
- **Verificação:** sem mudança de código.
- **Commit:** "Diário: conferências da rodada 35".

### Rodada 36 — Procura de pendências no código (sem mudança)
- **O que mudou:** nada. Procurei marcas de "TODO", "FIXME" e "XXX" em `src/` (fora dos dicionários de idiomas) e não achei nenhuma. A árvore de trabalho está limpa.
- **Por quê:** confirmar que não há trabalho esquecido no código antes de seguir.
- **Arquivos:** só `docs/DIARIO_DE_MUDANCAS.md`.
- **Verificação:** sem mudança de código.
- **Commit:** "Diário: conferências da rodada 36".

### Rodada 37 — Pergunta de "sem saída para o mar" direta em mais 5 idiomas
- **O que mudou:** continuação da rodada 33. Reescrevi a pergunta sem dupla negação em húngaro, indonésio, azeri, uzbeque e filipino ("Apakah X negara tanpa akses ke laut?" etc.). Ficam na forma antiga só suaíli, hauçá e iorubá.
- **Por quê:** "X não tem saída para o mar?" com Sim/Não confunde; a forma direta evita erro de resposta.
- **Arquivos:** `src/i18n/hu.ts`, `id.ts`, `az.ts`, `uz.ts`, `fil.ts`.
- **Verificação:** `npm run check` passou. Frases escritas por mim, sem revisão nativa.
- **Commit:** "Sem saída para o mar: pergunta direta em mais 5 idiomas".

### Rodada 38 — PROGRESS.md em dia
- **O que mudou:** acrescentei ao `PROGRESS.md` (seção "Sem versão ainda") um resumo das correções das rodadas 26 a 37, que ainda não estavam lá.
- **Por quê:** a regra 7 do projeto pede o progresso atualizado.
- **Arquivos:** `PROGRESS.md`, `docs/DIARIO_DE_MUDANCAS.md`.
- **Verificação:** só texto; sem mudança de código.
- **Commit:** "PROGRESS: correções das rodadas 26 a 37".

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

### Rodada 61 — "Em que país fica": opções melhores e sem segunda resposta certa
- **O que mudou (1):** em ferrovias, canais, estreitos, pontos famosos e patrimônio, as opções erradas agora são do mesmo continente. Antes vinham do mundo todo, e a ferrovia Haramain (Arábia Saudita) aparecia com Kiribati.
- **O que mudou (2):** corrigi um erro de dado. 11 ferrovias e 2 canais passam por mais de um país, mas o projeto guardava um só. A Rail Baltica podia aparecer com Letônia e Estônia, e só a Letônia contava como certa. Os outros países agora ficam guardados e nunca aparecem como opção errada.
- **Por quê:** a mudança 1 sozinha faria o erro da 2 acontecer muito mais vezes, porque os países vizinhos estão no mesmo continente.
- **Fonte:** os países extras já estavam no arquivo do Wikidata guardado no projeto; o script é que ficava só com o último. O resto do `lote3.json` ficou idêntico.
- **Arquivos:** `scripts/dados/build-lote3.mjs`, `src/data/lote3.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts` (teste novo), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (47 arquivos, 264 testes). Não vi na tela.
- **Limite:** o arquivo da fonte foi cortado em 200 linhas na consulta, então pode faltar algum país de alguma ferrovia.
- **Commit:** "Em que país fica: opções do continente e lugares que cruzam fronteira".

### Rodada 62 — Montanhas, vulcões e pontos turísticos sem segunda resposta certa
- **Montanha mais alta:** 11 registros estavam repetidos, então o mesmo país podia cair duas vezes na rodada. As Maldivas tinham até uma cidade ("Cidade Addu", 2,4 m) como montanha mais alta. Agora há um pico por país, o de maior altitude na fonte. A Colômbia tem dois picos empatados: o segundo nunca aparece como opção errada. As opções erradas agora são montanhas do mesmo continente.
- **Vulcões:** "Cerro Azul" existe no Equador e no Chile. Os dois não aparecem mais juntos.
- **Pontos turísticos:** já vinham filtrados para um só país. Só mudei os lugares de Israel e Palestina: um nunca aparece como opção errada do outro, porque Jerusalém é disputada.
- **Arquivos:** `scripts/dados/build-lote3.mjs`, `src/data/lote3.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts` (3 testes novos), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (47 arquivos, 267 testes). Conferi que os registros de montanha vieram da fonte e que o resto do arquivo ficou idêntico. Não vi na tela.
- **Commit:** "Montanhas, vulcões e pontos: sem segunda resposta certa".

### Rodada 63 — Quiz "Forma de governo" refeito
- **O problema:** as opções eram os valores crus da fonte. Apareciam "apartheid" para a África do Sul, "império" para o México e "Democracia Herrenvolk" para a Libéria. "República" e "república parlamentarista" vinham juntas, então podia haver várias respostas certas. E tudo saía em português nos 19 idiomas.
- **O que mudou:** agora são sempre cinco opções que se excluem: monarquia constitucional, monarquia absoluta, república presidencialista, semipresidencialista e parlamentarista. A pergunta virou "Qual é a forma de governo de X?".
- **Países:** 92, só os que têm uma única categoria na fonte. 12 ficaram de fora porque o valor da fonte parece errado, antigo ou discutível (lista em `DATA_SOURCES.md`, para revisão).
- **Como:** o Opus definiu as categorias e os países de fora; o Sonnet programou e traduziu; o Opus revisou e trocou a pergunta em húngaro, que estava estranha.
- **Traduções para revisar:** principalmente iorubá, hauçá e suaíli.
- **Arquivos:** `src/extras/governo.ts` e `governo.test.ts` (novos), `src/extras/Extras.tsx`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (48 arquivos, 271 testes). Vi na tela em português, em tamanho de celular.
- **Commit:** "Forma de governo: cinco categorias que se excluem, traduzidas".

### Rodada 64 — Quiz de religião traduzido e equilibrado
- **Tradução:** as respostas ("Cristãos", "Muçulmanos"...) apareciam em português em todos os idiomas. Agora as 7 estão nos 19 idiomas e usam o nome da religião ("Cristianismo", "Islamismo"), que combina melhor com a pergunta. Escritas por mim; precisam de revisão nativa, principalmente hauçá, iorubá e suaíli.
- **Equilíbrio:** cerca de dois terços dos países têm maioria cristã, então chutar sempre a mesma resposta quase bastava. Agora cada rodada tem 4 países de maioria cristã, 3 de maioria muçulmana e 3 de outras.
- **Limite:** só 19 registros da fonte são de outras religiões ou sem religião, então esses 3 se repetem mais de uma rodada para outra.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/religiao.test.ts` (novo), `src/i18n/*.ts` (19), `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (49 arquivos, 273 testes). Não vi na tela.
- **Levantamento:** comparei as opções de todos os quizzes em português, inglês e alemão. Ainda ficam em português ou em grafia única: montanha mais alta, pico do continente, prato típico, animal símbolo, esportes, instrumentos, danças, moedas antigas, nomes antigos, países que mudaram de nome, fronteiras que mudaram, lagos, golfos e várias ilhas.
- **Commit:** "Religião: respostas traduzidas e rodada equilibrada".

### Rodada 65 — Nomes de montanhas no idioma do app
- **O problema:** nos quizzes "Montanha mais alta" e "Pico do continente", os picos apareciam em português em todos os idiomas ("Evereste" em alemão). A pergunta do continente também ("Ásia", "Europa").
- **O que mudou:** 195 picos ganharam o nome em cada idioma, tirado do Wikidata, a mesma fonte do quiz. O continente da pergunta agora é traduzido.
- **Limite:** onde o Wikidata não tem o nome no idioma, aparece em inglês. É comum em hauçá, iorubá, filipino, azerbaijano e uzbeque.
- **Escrito por mim:** só o nome "Antártida" nos 19 idiomas; precisa de revisão.
- **Arquivos:** `scripts/dados/build-nomes-picos.mjs`, `src/data/nomesPicos.json`, `data/fontes/wikidata-lote3/nomes-picos.json`, `src/extras/picos.test.ts` (novos), `src/extras/Extras.tsx`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (50 arquivos, 276 testes). Vi os dois quizzes na tela em alemão, e também o de religião da rodada 64.
- **Commit:** "Montanhas: nomes dos picos no idioma do app".

### Rodada 66 — Lagos e golfos com nome em português e no idioma do app
- **O problema:** em português, o quiz mostrava "Bay of Bengal" e "Great Bear Lake". O script lia o campo `NAME_PT`, mas nos lagos e golfos ele se chama `name_pt`.
- **Nomes:** lagos e golfos agora têm nome em português. Lagos, golfos, cordilheiras, penínsulas e ilhas também saem em francês, alemão, italiano, holandês, polonês, sueco, húngaro e indonésio. Nos outros 8 idiomas aparece o inglês.
- **Menos lagos:** eram 743, muitos desconhecidos. Ficaram os 147 mais importantes segundo a fonte, sem repetidos. O arquivo caiu de 2,7 MB para 1,8 MB.
- **Limite:** a fonte escreve alguns lagos sem a palavra "Lago" ("Grande Urso", "Vitória"). Deixei como está.
- **Falta:** montanhas, desertos, mares, rios e ilhas gregas usam outros scripts e continuam só em português, inglês e espanhol, ou em grafia única.
- **Erro no caminho:** rodei o `build-extras.mjs` antes de ler, e ele também consulta a internet e reescreve arquivos. Parei no meio; só o `src/data/pontos.json` tinha mudado, e voltei à versão commitada.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`, `src/extras/lugares.test.ts`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (50 arquivos, 277 testes). Vi os quizzes de golfos e lagos na tela em português.
- **Commit:** "Lagos e golfos: nomes traduzidos e só os lagos conhecidos".

### Rodada 67 — Montanhas, desertos e mares; códigos no lugar dos nomes em indonésio
- **Erro grave corrigido:** em indonésio, 12 quizzes (rios, lagos, montanhas, ilhas, pontos turísticos e outros) mostravam códigos como "Q200952" e "lago-51" no lugar dos nomes. O código do idioma indonésio é `id`, o mesmo nome do campo identificador do lugar. O erro é antigo.
- **Erro da rodada 66 corrigido:** pelo mesmo motivo, os nomes em indonésio tinham sobrescrito o identificador de parte dos lugares. Agora ficam em `nomeId`.
- **Mais idiomas:** montanhas, desertos e mares saem também em francês, alemão, italiano, holandês, polonês, sueco, húngaro e indonésio (Natural Earth).
- **Quiz de mares:** pergunta "Que mar ou oceano é esse?", mas tinha 24 golfos, baías, estreitos e canais. Saíram; ficaram 48.
- **Quiz de desertos:** saíram Punjab e Caatinga, que não são desertos; ficaram 33.
- **Script mais seguro:** essa parte saiu do `build-extras.mjs`, que usa a internet, e foi para o `build-lugares.mjs`, que não usa.
- **Falta:** rios e pontos turísticos continuam só em português, inglês e espanhol. Em indonésio, os nomes dos países aparecem em inglês.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `scripts/dados/build-extras.mjs`, `src/data/fisica.json`, `src/data/lugares.json`, `src/extras/Extras.tsx`, `src/i18n/idiomas.ts`, `src/textos.ts`, `src/extras/indonesio.test.ts` (novo), `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** lint, testes (51 arquivos, 279 testes), validações e build passaram. Vi mares, lagos, rios e pontos turísticos na tela em indonésio.
- **Commit:** "Indonésio sem códigos no lugar dos nomes; mares e desertos revistos".

### Rodada 68 — Nomes de países em todos os idiomas
- **O problema:** só português, inglês e espanhol tinham nomes de países. Nos outros 16 idiomas, todos os países apareciam em inglês no app inteiro: quizzes, mapas, modo estudo e pesquisa.
- **O que mudou:** os 16 idiomas agora têm os nomes do CLDR, a base aberta do consórcio Unicode. Ficam num arquivo do projeto (74 KB), então funcionam sem internet e em qualquer aparelho.
- **Por que não o pacote já instalado:** ele traz nomes longos ou errados em alguns idiomas e não tem iorubá nem filipino.
- **Limite:** em filipino, 84% dos nomes são iguais aos do inglês na própria fonte.
- **Falta:** no modo de digitar, os apelidos aceitos (como "EUA") só existem em português, inglês e espanhol.
- **Arquivos:** `scripts/dados/build-nomes-paises.mjs` e `src/data/nomesPaisesCldr.json` (novos), `src/data/nomesPaises.ts`, `src/data/nomesPaises.test.ts`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (51 arquivos, 282 testes). Vi dois quizzes na tela em indonésio.
- **Commit:** "Nomes de países traduzidos nos 19 idiomas".

### Rodada 69 — Digitar nomes de países em todos os idiomas
- **O problema:** no modo digitar, os 16 idiomas que ganharam nomes de países na rodada 68 só aceitavam o nome exato. Em alemão, "Elfenbeinküste" e "USA" eram recusados. Em francês era preciso digitar "Myanmar Birmanie". Em polonês, "Bialorus" sem o ł não valia.
- **Outros nomes:** 15 dos 16 idiomas agora aceitam nomes alternativos, tirados de fontes abertas. Em iorubá não há fonte com outros nomes.
- **Letras especiais:** ł, ø, đ, ß, æ, œ, ı, ə, ɓ, ɗ, ƙ e ƴ valem também como letra simples. Isso vale para todos os idiomas e para as pesquisas.
- **Congo:** "Congo" sozinho não é aceito como apelido, porque há dois países. Em polonês e hauçá continua valendo para a República do Congo, que tem esse nome na fonte.
- **Capitais:** conferi a cobertura. Há entre 166 e 193 países com capital traduzida em cada idioma; onde falta, aparece em inglês ou português.
- **Arquivos:** `src/game/normalizar.ts`, `src/data/nomesAceitos.json`, `src/data/nomesAceitos.test.ts` (novos), `src/game/typeMode.ts`, `src/data/aliases.ts`, `scripts/dados/build-nomes-paises.mjs`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (52 arquivos, 286 testes). Não vi na tela; os testes usam as mesmas funções do jogo.
- **Commit:** "Digitar: outros nomes e letras simples em todos os idiomas".

### Rodada 70 — Rios e pontos turísticos no idioma do app
- **O problema:** rios e pontos turísticos só tinham nome em português, inglês e espanhol. Nos outros 16 idiomas apareciam em inglês.
- **O que mudou:** os 230 lugares usam agora o nome do Wikidata em cada idioma ("Donau", "Freiheitsstatue").
- **Limite:** onde o Wikidata não tem o nome, aparece em inglês. Isso vale para todos em filipino e para muitos em iorubá, hauçá, suaíli e uzbeque.
- **Respostas entregues:** alguns pontos tinham o nome do país na pergunta, como "Grande Zimbabwe" e "Ilha de Moçambique". Saíram do quiz.
- **Arquivos:** `scripts/dados/build-nomes-lugares.mjs`, `src/data/nomesLugares.json`, `data/fontes/wikidata-lote3/nomes-lugares.json`, `src/extras/nomesLugares.test.ts` (novos), `src/extras/Extras.tsx`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (53 arquivos, 289 testes). Vi os dois quizzes na tela em alemão.
- **Commit:** "Rios e pontos turísticos no idioma do app".

### Rodada 71 — Perguntas que entregavam a resposta
- **O problema:** em português, 59 de 168 perguntas de moedas e 47 de 169 de idiomas traziam o país na própria resposta ("Chile" → "Peso chileno", "Polônia" → "polonês"). Havia casos isolados em montanhas, canais, ferrovias, vulcões, pontos turísticos, sítios, pratos e animais ("Canal do Panamá", "Monte Camarões").
- **O que mudou:** uma regra única compara o começo das palavras e tira essas perguntas do sorteio, em todos os idiomas.
- **Moedas:** restam cerca de 80 países em português. As opções erradas agora só vêm de moedas que são resposta de algum país, para "Euro" não se destacar. País em que uma das moedas entrega a resposta sai inteiro, para uma moeda secundária não virar resposta.
- **Limites:** gentílico de raiz diferente ainda passa ("Iene japonês"). Euro e franco CFA aparecem mais vezes do que antes. Esportes, danças e nomes antigos não usam a regra, porque têm poucas perguntas.
- **Arquivos:** `src/extras/entrega.ts` e `entrega.test.ts` (novos), `src/extras/Extras.tsx`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (54 arquivos, 291 testes). Li uma amostra das rodadas de moedas e idiomas, mas não vi na tela.
- **Commit:** "Perguntas não entregam mais o país no nome da resposta".

### Rodada 72 — Canais, ferrovias e estreitos no idioma do app
- **O problema:** os nomes só existiam em português, e a pergunta em inglês saía "In which country is the do Panamá railway?".
- **O que mudou:** 97 dos 98 lugares usam o nome do Wikidata em cada idioma ("Nord-Ostsee-Kanal", "Ligne de Semmering").
- **Pergunta:** os três quizzes usam agora "Em que país fica: …?", que já existia nos 19 idiomas. Evita artigo errado e "Railway railway". Os três moldes antigos foram apagados.
- **Segunda resposta certa:** há um "Canal du Centre" na França e outro na Bélgica. Um não aparece mais como erro do outro.
- **Limite:** onde o Wikidata não tem o nome, aparece em inglês (quase todos em filipino, iorubá, hauçá e suaíli). O "Canal through Walcheren" saiu, por não ter sido achado. Estreitos continua com 3 perguntas.
- **Arquivos:** `scripts/dados/build-nomes-vias.mjs`, `src/data/nomesVias.json`, `data/fontes/wikidata-lote3/nomes-vias.json`, `src/extras/nomesVias.test.ts` (novos), `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, os 19 arquivos de `src/i18n/`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (55 arquivos, 293 testes). Li amostras em português, inglês, polonês e suaíli, mas não vi na tela.
- **Commit:** "Canais, ferrovias e estreitos no idioma do app".

### Rodada 73 — Pontos famosos e Patrimônio Mundial no idioma do app
- **O problema:** os dois quizzes mostravam os nomes em português em todos os idiomas.
- **O que mudou:** 35 lugares usam o nome do Wikidata em cada idioma ("Eiffelturm", "Wieża Eiffla"). A pergunta também é agora "Em que país fica: …?", e os dois moldes antigos foram apagados.
- **Centros históricos:** nos outros idiomas, vários aparecem com o nome da cidade ("Edinburgh"), porque o oficial fica vago ("Old Town").
- **Erro meu corrigido:** desde as rodadas 65 e 70, Monte Fuji, Olímpia e Nessebar podiam aparecer em japonês, grego ou cirílico em suaíli, hauçá, iorubá, filipino, azerbaijano e uzbeque. Agora aparecem em inglês, e um teste impede a volta.
- **Teste instável corrigido:** o teste da rodada 70 falhava ao acaso, por sortear poucas rodadas. Agora sorteia até achar o nome.
- **Limites:** ficam 19 pontos e 17 sítios, por causa da regra da rodada 71. Onde falta o nome no idioma, aparece em inglês.
- **Arquivos:** `scripts/dados/nome-wikidata.mjs` (novo), `build-nomes-vias.mjs`, `build-nomes-lugares.mjs`, `build-nomes-picos.mjs`, os três arquivos de nomes em `src/data/`, `data/fontes/wikidata-lote3/nomes-vias.json`, `src/extras/Extras.tsx`, `nomesVias.test.ts`, `nomesLugares.test.ts`, os 19 arquivos de `src/i18n/`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (55 arquivos, 294 testes), e os testes de nomes passaram 8 vezes seguidas. Li todas as perguntas em português, inglês, alemão e filipino, mas não vi na tela.
- **Commit:** "Pontos famosos e Patrimônio Mundial no idioma do app".

### Rodada 74 — Perguntas sem artigo errado
- **O problema:** saía "Qual é o prato típico de Estados Unidos?" e "símbolo de Sudão". Francês e italiano tinham o mesmo erro ("de Soudan", "di Sudan"). As fontes dos nomes não trazem o artigo.
- **O que mudou:** as perguntas põem o país na frente, como o quiz de moedas já fazia: "Estados Unidos: qual é o prato típico?". São 31 frases em português e 32 em francês e italiano. Evita também "Bolívia foi criado".
- **Rota e fronteira:** agora dizem "Vá pelos vizinhos: Suécia → Jordânia" e "Toque em um vizinho deste país: Brasil".
- **Limites:** alemão, romeno e outros idiomas não foram mexidos. As frases em francês e italiano são minhas e pedem revisão de um falante nativo.
- **Arquivos:** `src/i18n/pt.ts`, `fr.ts`, `it.ts`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (55 arquivos, 294 testes). Vi na tela, em tamanho de celular e em português, 21 quizzes com as frases novas e os 10 das rodadas 71 a 73.
- **Commit:** "Perguntas sem artigo errado antes do país".

### Rodada 75 — Nome do quiz durante a partida
- **O problema:** ao abrir um dos "Mais quizzes", a tela só tinha uma seta solta no topo. Não dava para saber qual quiz estava aberto.
- **O que mudou:** a partida usa a mesma faixa azul das outras telas, com o nome do quiz e o botão de voltar.
- **Repetições retiradas:** o título dobrado em "Ordem por população" e a segunda seta de voltar em "Bandeiras > Estados", que já tem cabeçalho e abas.
- **Código:** o cabeçalho fica num só lugar, em vez de sete setas espalhadas.
- **Arquivos:** `src/extras/Extras.tsx`, `src/App.tsx`, `src/perguntas/Perguntas.css`, os 19 arquivos de `src/i18n/`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (55 arquivos, 294 testes). Vi cinco telas em tamanho de celular e uma em tela larga, e o voltar funcionou.
- **Commit:** "Nome do quiz no cabeçalho durante a partida".

### Rodada 76 — Membros errados de organizações
- **O problema:** o quiz aceitava como certos cinco países que não são membros: Reino Unido (União Europeia), México (Mercosul), Angola, Indonésia e Emirados Árabes (OPEP). O script nunca olhou a data de saída.
- **O que mudou:** os membros foram baixados de novo do Wikidata, com a data de saída, e quem já saiu ficou de fora.
- **Pergunta sem sentido:** "Organização de cada país" perguntava "A qual destas organizações este país pertence?" sem dizer o país. Agora o nome vem na frente.
- **Duas respostas certas:** a Venezuela está no Mercosul e na OPEP, e só uma era aceita. Saiu desse quiz.
- **Para revisar:** a Venezuela está suspensa do Mercosul, mas o quiz do mapa ainda a aceita como membro.
- **Arquivos:** `scripts/dados/baixar-organizacoes.mjs`, `data/fontes/wikidata-lote3/organizacoes.json`, `src/extras/organizacoes.test.ts` (novos), `scripts/dados/build-quiz-paises.mjs`, `src/data/quizPaises.json`, `src/extras/Extras.tsx`, `DATA_SOURCES.md`, `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (56 arquivos, 296 testes). Nenhum outro dado dos países mudou. Vi o quiz de organizações na tela.
- **Commit:** "Só membros atuais nos quizzes de organizações".

### Rodada 77 — Quizzes de tocar no mapa
- **Mapa pequeno:** os quizzes de membros (União Europeia, Mercosul, OPEP) e de fronteiras (Brasil, China, Rússia, Índia, Alemanha) mostravam o mundo inteiro bem pequeno, sem zoom. Agora usam o mesmo mapa do resto do app, com zoom, e abrem no continente quando quase todas as respostas são dele. A OPEP continua no mundo.
- **Resposta repetida:** dava para tocar no mesmo país nas 10 rodadas e acertar tudo. Agora cada país vale uma vez e fica marcado. A rodada termina com 10 países, ou com todos, se forem menos (Mercosul 6, vizinhos do Brasil 9).
- **Nome do país tocado:** aparece no acerto e no erro. Antes, o erro não dizia em que país a pessoa tocou.
- **Textos apagados:** as frases "Isso mesmo…" e "Esse país não é membro…" saíram dos 19 idiomas, porque ficaram sem uso.
- **Fora da contagem:** a Guiana Francesa (vizinha do Brasil), Hong Kong e Macau (vizinhos da China) não são países do app. Tocar na Guiana Francesa não faz nada.
- **Arquivos:** `src/extras/mapaDosMembros.ts` e `src/extras/mapaDosMembros.test.ts` (novos), `src/extras/Extras.tsx`, `src/i18n/*.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (57 arquivos, 298 testes). Joguei a rodada do Brasil até o fim no tamanho de computador; no celular, vi Mercosul, União Europeia e OPEP abertos. China, Rússia, Índia e Alemanha não foram abertos na tela.
- **Commit:** "Mapa com zoom e sem repetição nos quizzes de tocar no mapa".

### Rodada 78 — O mapa abre no lugar certo
- **O problema:** no celular, o quiz da Europa abria em cima da Rússia, e o da América do Norte e Central abria na costa oeste, com a América Central fora da tela. O mapa abria no meio entre as duas pontas, e um país muito comprido ou um território distante puxava tudo.
- **O que mudou:** quando o quiz não cabe na largura da tela, o mapa abre onde os países se concentram, com cada país pesando igual. Quando cabe, nada muda.
- **Fronteiras da Rússia:** abria no mundo inteiro, bem pequeno. Agora abre na Europa e na Ásia, onde estão todos os vizinhos dela.
- **Fronteiras da Alemanha e União Europeia:** a Europa ficou no centro do mapa.
- **Ainda falta:** o cartão com o nome do país cobre o sul do mapa na abertura (por exemplo, Grécia e Panamá).
- **Arquivos:** `src/components/GeoMap.tsx`, `src/extras/mapaDosMembros.ts`, `src/extras/mapaDosMembros.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (57 arquivos, 298 testes). Vi no celular Europa, América do Norte e Central, Ásia, África e Oceania, e no tamanho de computador as duas primeiras. Os mapas de estados e o modo estudo usam o mesmo código e não foram abertos.
- **Commit:** "Mapa de continente abre onde os países se concentram".

### Rodada 79 — Nada escondido embaixo no mapa
- **Quiz de clicar:** o cartão com o nome do país cobria o sul do mapa (Grécia, sul da Itália, Panamá), e no zoom inicial não dava para arrastar para cima. Agora o mapa se ajusta ao espaço acima do cartão.
- **Quiz de digitar:** no celular, os botões de zoom ficavam por baixo do botão "Enviar". Foram para o topo, à direita.
- **Conferido da rodada 78:** o quiz de estados do Brasil e o modo estudo da Europa Ocidental abrem no lugar certo.
- **Para uma próxima rodada:** no celular, o Brasil abre pequeno no quiz de estados.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (57 arquivos, 298 testes). Depois tirei duas linhas repetidas do CSS e refiz só o build. Vi no celular Europa, as duas Américas, mundo, digitar, estados do Brasil e estudo; no tamanho de computador, a Europa.
- **Commit:** "Mapa do quiz não fica escondido pelo cartão nem os botões pelo Enviar".

### Rodada 80 — Mapas de estados abrem no país certo
- **O problema:** os mapas de estados abriam de polo a polo, sempre centrados no equador. A Áustria abria na costa da África, sem aparecer na tela; El Salvador e Chile ficavam minúsculos.
- **O que mudou:** o mapa abre ajustado ao próprio país, com um pouco dos vizinhos em volta. Vale para o quiz de estados, o de capitais, a escolha do estado e o quiz de cidades (ajustado ao estado). Os Estados Unidos, a Espanha e Portugal já abriam assim.
- **Toque duplo:** nos mapas que já abriam aproximados, ele nunca aproximava. Agora aproxima, e o toque duplo seguinte volta ao início.
- **Limite:** países de ilhas muito espalhadas (Bahamas, Maldivas, Seicheles) mostram todas as ilhas, então cada uma continua pequena.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/GeoMap.tsx`, `src/dominio/DominioAmerica.tsx`, `src/components/enquadrarPais.test.ts` (novo).
- **Verificação:** todas as etapas do `npm run check` passaram (58 arquivos, 299 testes). O teste novo confere que todos os estados ficam dentro da tela em todos os países com arquivo de estados, menos Espanha e Portugal, que têm teste próprio. Vi no celular Áustria, El Salvador, Chile, Brasil, França, Rússia e as cidades do Tirol; no tamanho de computador, o Brasil.
- **Commit:** "Mapas de estados e cidades abrem ajustados ao país".

### Rodada 81 — Botões e nomes sem sobreposição
- **Nome comprido:** no celular, nomes como "Auvergne-Rhône-Alpes" ficavam por cima dos botões de zoom. Os botões subiram para acima do cartão, e nomes com mais de 18 letras usam letra menor, em até duas linhas na maioria dos casos.
- **Erro meu da rodada 79, corrigido:** no modo Digitar dos quizzes de um país, os botões que levei para o topo ficaram embaixo do mini-mapa, e o "+" sumia. Agora ficam abaixo do mini-mapa.
- **Modo Digitar:** a barra do topo cobria o norte do mapa (França, por exemplo). O mapa agora fica entre a barra e o campo de texto.
- **Arquivos:** `src/game/JogoTela.css`, `src/game/ClickGame.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (58 arquivos, 299 testes). Vi no celular França e África no modo Digitar e Argentina no de clicar, trocando na mão o nome da tela por um de 50 letras (Terra do Fogo, Antártida e Ilhas do Atlântico Sul); no tamanho de computador, a França.
- **Commit:** "Nomes compridos, zoom e mini-mapa sem sobreposição no quiz".

### Rodada 82 — Tela de cidades sem frases confusas
- **O que mudou:** saíram da tela de escolher o quiz de cidades as frases "Este estado tem 50 cidades no dado" e "Este estado tem só N cidades; o quiz usa todas elas".
- **Por quê:** o projeto guarda só parte das cidades (na maioria dos estados, 50 ou mais). As frases davam a entender que o estado inteiro tinha só aquelas. Os botões já dizem o que importa: "Top 10 cidades" ou "Todas as cidades (12)".
- **Limpeza:** os dois textos saíram dos 19 idiomas, junto com um campo do código que só servia para mostrar o aviso.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`, `src/game/dominio.ts`, `src/game/dominio.test.ts`, `src/i18n/*.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (58 arquivos, 299 testes). Vi a tela do Tirol no celular e li o texto das de Viena e Vorarlberg. Não abri um estado com menos de 50 cidades.
- **Commit:** "Tela de cidades sem as frases que confundiam".

### Rodada 83 — Notas de disputa em "Mais quizzes"
- **O que mudou:** depois de responder sobre um país com território disputado, a nota explicativa agora aparece também em "Mais quizzes": nas perguntas de escolha, na ordem de população e nos mapas de membros e vizinhos (embaixo do mapa).
- **Por quê:** a regra do projeto pede a nota depois de cada pergunta sobre esses países, e ela só existia nas Perguntas de bandeiras, capitais e países.
- **Como funciona:** cada pergunta informa de que países trata. Quando há dois países (qual é maior, quem faz fronteira), valem os dois, sem repetir a mesma nota.
- **Ainda falta:** nos quizzes principais de clicar e digitar no mapa, a nota não aparece. Também não aparece em "Rota entre países" nem nas bandeiras de estados.
- **Arquivos:** `src/extras/Extras.tsx`, `src/components/NotasDisputa.tsx`, `src/perguntas/Perguntas.tsx`, `src/extras/disputas.test.ts` (novo).
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 300 testes). O teste novo pegou três casos que eu tinha deixado passar (Ucrânia, Sudão do Sul e Irã). Vi no celular a Índia e a Rússia no mapa de vizinhos da China e a Malásia em "Países sem saída para o mar".
- **Commit:** "Notas de território disputado em Mais quizzes".

### Rodada 84 — Resumo final de volta e notas de disputa no mapa
- **Erro grave corrigido (Clicar):** ao terminar um quiz de clicar no mapa, o resumo (tempo, pontos, erros, "Treinar só os erros", "Jogar de novo") ficava escondido atrás do mapa. Vem da versão 0.63.0, quando o mapa passou a ocupar a tela inteira. Agora aparece num cartão embaixo, e os botões de zoom sobem.
- **Erro corrigido (Digitar):** a lista de países citados empurrava o campo de texto para o meio do mapa, e o aviso de nome errado, os faltantes e os botões finais ficavam atrás dele. Agora tudo isso fica num painel na frente. A lista de citados começa fechada, para não cobrir o mapa.
- **Notas de disputa:** depois de acertar (ou ter revelado) um país com território disputado, aparece uma linha com os nomes das disputas; tocar nela abre a explicação. O jogo não para. Some quando o próximo país não tem disputa.
- **Arquivos:** `src/game/ClickGame.tsx`, `src/game/TypeGame.tsx`, `src/components/NotasDisputa.tsx`, `src/game/JogoTela.css`, `src/game/ClickGame.css`, `src/game/TypeGame.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 300 testes). Nenhum teste automático confere sobreposição na tela; isso foi visto no navegador. No celular: América do Sul e Ásia no Clicar, Europa e Ásia no Digitar. No tamanho de computador: resumo da América do Sul e França no Digitar. "Treinar só os erros" recomeçou só com os 2 errados.
- **Commit:** "Resumo final visível e notas de disputa nos quizzes de mapa".

### Rodada 85 — Nomes das regiões no idioma do app
- **O que mudou:** as regiões da Espanha, França, Itália, Uganda, Filipinas e parte das do Reino Unido apareciam só no nome local ou em inglês ("Bretagne", "Cataluña", "Sicily"). Agora têm nome no idioma do app quando a fonte traz ("Bretanha", "Catalunha", "Sicília"). Nas Filipinas, português e italiano ficaram como estavam, porque os nomes da fonte são raros ou têm erro.
- **Digitar:** aceita o nome traduzido e o local ("Bretanha" ou "Bretagne", "Madrid" para "Comunidade de Madrid").
- **Erro antigo corrigido:** em 22 países (Argentina, Rússia, Ucrânia, Peru e outros), o quiz de digitar os estados travava ao abrir em alguns idiomas, porque dois estados tinham o mesmo nome. Português, inglês e espanhol não eram afetados. Nesses casos os dois usam agora o nome em inglês.
- **O que ficou de fora:** 70 das 173 regiões não tiveram par confiável na fonte, e em países como Eslovênia e Irlanda só parte teve; continuam como estavam.
- **Arquivos:** `scripts/dados/build-nomes-regioes.mjs` (novo), `data/fontes/wikidata-regioes.json` (novo), `src/data/estadosAmericaNomes.json`, `src/game/dominio.ts`, `src/data/estadosAmerica.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 301 testes). Um teste novo abre o modo Digitar de todos os países nos 19 idiomas. No celular, digitei nomes nos quizzes da França e da Espanha.
- **Commit:** "Nomes das regiões no idioma do app e fim dos estados repetidos".

### Rodada 86 — Capitais de estados trocadas
- **O que mudou:** o quiz de capitais tinha a cidade errada em 34 estados, 27 deles no Irã (Teerã aparecia como capital de Hormozgan, e Xiraz como capital de Teerã). Os outros 7 ficam no Afeganistão (2), Bósnia, Laos, Peru, Sudão e Ilhas Salomão. Em outros 5 estados, só as traduções estavam erradas (Bélgica, Costa do Marfim, Nepal, Rússia e Togo).
- **Por quê:** o Irã renumerou os códigos dos estados, e o mapa usa os antigos. Agora o script confere o código com o nome do estado.
- **Capitais novas:** 29, em Marrocos, Bósnia, Guiné e outros.
- **Capitais retiradas:** 8. Seis são de Madagascar: eram das províncias antigas, e a fonte não separa as regiões atuais. Por isso, Madagascar ficou sem quiz de capitais. Toamasina provavelmente estava certa, mas saiu junto. As outras duas eram de Moscou e da cidade de Port Louis, e foram para a região certa.
- **Digitar:** duas capitais que só diferem no acento ("Gardez" e "Gardēz") travariam o quiz; agora contam como nome repetido e ficam fora.
- **Nomes corrigidos em outros idiomas:** 7 estados, como o noroeste de Singapura, que em francês aparecia como "Angleterre du Nord-Ouest".
- **Arquivos:** `scripts/dados/conferir-estados.mjs` (novo), `data/fontes/wikidata-estados-conferidos.json` (novo), `src/data/capitaisEstados.json`, `src/data/estadosAmericaNomes.json`, `src/data/partesPaises.json`, `src/game/dominio.ts`, `src/dominio/DominioAmerica.tsx`, `src/data/estadosAmerica.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 303 testes). Dois testes novos: o quiz de capitais abre no modo Digitar em todos os países e idiomas, e cinco capitais corrigidas são conferidas. Não abri o app no navegador nesta rodada.
- **Commit:** "Capitais de estados trocadas, principalmente no Irã".

### Rodada 87 — Províncias do Vietnã
- **O que mudou:** três províncias apareciam com nome de região: "Sudeste" agora é Đồng Nai, "Nordeste" é Bac Kan e "Delta do Rio Vermelho" é Hung Yen.
- **Capitais do Vietnã:** seis províncias tinham a capital de depois da fusão de 2025, mas o mapa mostra as províncias antigas. Gia Lai voltou a ter Pleiku, por exemplo. Hanói e Cidade de Ho Chi Minh saíram do quiz de capitais, porque a fonte dava um bairro como sede.
- **Nomes de capitais mais limpos:** complementos como "(cidade)" e "(Tunísia)" saíram dos nomes em todos os idiomas e países.
- **Por quê:** a fonte do mapa mistura região com província, e a Wikidata já traz as sedes novas.
- **Arquivos:** `scripts/dados/conferir-estados.mjs`, `data/fontes/wikidata-estados-conferidos.json`, `src/data/capitaisEstados.json`, `src/data/estadosAmericaNomes.json`, `src/data/partesPaises.json`, `src/data/estadosAmerica.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 303 testes), com conferências novas para Pleiku, Đồng Nai e os parênteses. Não abri o app no navegador nesta rodada.
- **Commit:** "Nomes e capitais das províncias do Vietnã".

### Rodada 88 — Estados com o nome trocado no mapa
- **O que mudou:** em três países, o mapa mostrava o nome de um estado no lugar de outro. No Equador, Napo e Tungurahua estavam invertidos. Na Eritreia, 4 regiões estavam trocadas, e na Guiana, 8. Isso afetava os quizzes de estados, de capitais e de cidades.
- **Por quê:** o erro vem da fonte do mapa. Achei comparando cada capital com as cidades que ficam dentro do estado.
- **Capitais retiradas:** 9 cidades que são a própria província (Pequim, Xangai, Tianjin, Chongqing, Seul, Busan, Taipé, Keelung e Taichung) tinham um bairro como capital.
- **Efeito no progresso salvo:** nos três países, o progresso das cidades fica no mesmo lugar do mapa, agora com o nome certo.
- **Arquivos:** `scripts/dados/conferir-estados.mjs`, `src/data/capitaisEstados.json`, `src/data/estadosAmericaNomes.json`, `src/data/partesPaises.json`, `src/data/estadosAmerica.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 304 testes), com um teste novo que confere se a capital fica dentro do estado. No navegador, os quizzes de capitais do Equador, do Irã e do Vietnã aceitaram as capitais corrigidas, e no Equador elas acenderam a província certa.
- **Achado para a próxima rodada:** "Teerã" não é aceito, porque a lista usa a forma de Portugal ("Teerão").
- **Commit:** "Estados com o nome trocado no Equador, na Eritreia e na Guiana".

### Rodada 89 — Nomes na forma brasileira
- **O que mudou:** 24 capitais de estados e 7 estados usavam a forma de Portugal ou uma forma rara. Agora usam a brasileira: "Teerã" (era "Teerão"), "Helsinque" (era "Helsínquia"), "Stuttgart" (era "Estugarda"), "Saxônia" (era "Saxónia").
- **Por quê:** no quiz de capitais do Irã, quem digitava "Teerã" não acertava.
- **O que não entrou:** a fonte também traz nomes brasileiros pouco usados, como "Sujuão" para Sichuan. Escolhi à mão só os que melhoram, e a lista está marcada para revisão.
- **Arquivos:** `scripts/dados/build-nomes-ptbr.mjs` (novo), `data/fontes/wikidata-ptbr.json` (novo), `src/data/capitaisEstados.json`, `src/data/estadosAmericaNomes.json`, `src/data/estadosAmerica.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 305 testes), com um teste novo para cinco desses nomes. Não abri o app no navegador nesta rodada.
- **Commit:** "Capitais e estados na forma brasileira".

### Rodada 90 — Nome em inglês também vale no Digitar
- **O que mudou:** nos quizzes de digitar estados e capitais de estados, o nome em inglês também conta como acerto: "Kharkiv" para "Carcóvia", "Bavaria" para "Baviera", "New York" para "Nova York".
- **Por quê:** vários nomes em português são pouco conhecidos, e quem sabia o lugar perdia o ponto.
- **Cuidado tomado:** se o nome em inglês de um estado for igual ao nome de outro, ele não vale, para não acertar o lugar errado.
- **Arquivos:** `src/game/dominio.ts`, `src/dominio/DominioAmerica.tsx`, `src/data/estadosAmerica.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 306 testes). No navegador, testei as capitais da Ucrânia e os estados da Alemanha e dos Estados Unidos: o nome em inglês acerta, e repetir em português não conta duas vezes.
- **Commit:** "Digitar estados e capitais aceita o nome em inglês".

### Rodada 91 — Países e capitais também em inglês no Digitar
- **O que mudou:** digitar países no mapa e responder "país → capital" aceitam o nome em inglês: "Germany" para "Alemanha", "Athens" para "Atenas". Vale nos 19 idiomas do app.
- **Por quê:** a rodada 90 fez isso só para os estados; nos países, o nome em inglês ainda contava como erro.
- **Cuidado tomado:** um nome em inglês que já é de outro país no idioma não vale. Em país com mais de uma capital (África do Sul, Bolívia), o inglês vale só com o app em português ou inglês, porque nos outros idiomas a ordem das capitais muda.
- **Arquivos:** `src/data/aliases.ts`, `src/data/nomesPaises.ts`, `src/perguntas/Perguntas.tsx`, `src/data/nomesAceitos.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 308 testes). Um teste avulso mostrou que os nomes em inglês de todos os países são aceitos em todos os idiomas. No navegador, testei três países e quatro capitais da Europa.
- **Achado para a próxima rodada:** as capitais dos países estão na forma de Portugal ("Moscovo", "Copenhaga", "Teerão").
- **Commit:** "Digitar países e capitais aceita o nome em inglês".

### Rodada 92 — Capitais e países na forma brasileira
- **O que mudou:** 13 capitais trocadas: Moscou, Copenhague, Helsinque, Amsterdã, Mônaco, Teerã, Madri, Islamabad, Montevidéu, San Salvador, Skopje, Valeta e Vilnius. Cinco países também: Taiwan (aparecia como "Ilha Formosa" em alguns quizzes), Botsuana, Malaui, Zimbábue e Djibuti.
- **Por quê:** a fonte usa a grafia de Portugal, e o app é em português do Brasil.
- **Digitar:** as formas antigas ("Moscovo", "Madrid", "Zimbabwe") continuam valendo, e agora também "Países Baixos", "Riad" e "Nova Délhi".
- **Conserto junto:** o script que gera os dados dos países (`build-world.mjs`) estava quebrado, procurando um arquivo que mudou de pasta. Rodado de novo, mudou só esses nomes e a posição de Taiwan na ordem alfabética.
- **Arquivos:** `scripts/dados/build-world.mjs`, `scripts/dados/capitais-pt.mjs`, `src/data/world.json`, `src/data/estadosAmericaPaises.json`, `src/data/geo.ts`, `src/data/aliases.ts`, `src/data/nomesPaises.ts`, `src/perguntas/Perguntas.tsx`, `src/data/nomesAceitos.test.ts`, `docs/planos/REVISAO_MUNDO.md`, `DATA_SOURCES.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 309 testes). No navegador, vi os cinco países com o nome novo e "Madrid" aceito para a Espanha; as outras capitais ficaram só nos testes.
- **Commit:** "Capitais e países na forma brasileira".

### Rodada 93 — Capitais de estados sem palavra sobrando
- **O que mudou:** 181 nomes de capitais de estados, somando todos os idiomas, perderam o tipo do município: "Limassol Municipality" virou "Limassol", "Muan County" virou "Muan", "Taitung City" virou "Taitung".
- **Por quê:** a fonte traz o nome do município ou distrito, e no modo Digitar a pessoa precisava escrever a palavra a mais.
- **Cuidado tomado:** onde a palavra faz parte do nome ("Spanish Town", "Belize City", "Ciudad Victoria"), nada mudou.
- **Erros da fonte corrigidos junto:** Dapaong (Togo) aparecia em inglês como "Durum Town", e Benin City aparecia em hauçá com o nome de outra cidade; em hauçá ela agora usa o nome em inglês.
- **Arquivos:** `scripts/dados/build-nomes-ptbr.mjs`, `src/data/capitaisEstados.json`, `src/data/estadosAmerica.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 310 testes). Li a lista das mudanças. Não abri no navegador, porque só mudaram dados.
- **Commit:** "Capitais de estados sem o tipo do município".

### Rodada 94 — Nomes de estados sem tipo misturado
- **O que mudou:** 127 nomes de estados limpos, somando os idiomas. "Prefeitura de Boffa" virou "Boffa", como os vizinhos dela na Guiné; "Absheron Economic Region" virou "Absheron"; "Bicol (Region V)" virou "Bicol".
- **Nomes em inglês no português:** "Kiev City" virou "Cidade de Kiev", "Lima Province" virou "Província de Lima" e "Neutral Zone" virou "Zona Neutra".
- **Digitar:** o estado vale sem o tipo no começo: "Astracã" para "Oblast de Astracã". Se o nome curto já for de outro estado, não vale: "Kiev" continua sendo a região, e a cidade é "Cidade de Kiev".
- **Por quê:** no mesmo país, uns nomes tinham o tipo e outros não, e quem digitava só o nome perdia o ponto.
- **Arquivos:** `scripts/dados/build-nomes-ptbr.mjs`, `src/data/estadosAmericaNomes.json`, `src/game/dominio.ts`, `src/game/dominio.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 310 testes). Li a lista das mudanças em português, inglês e espanhol. No navegador, testei Rússia, Ucrânia e Filipinas no modo Digitar.
- **Ficou de fora:** as regiões das Filipinas continuam em inglês no português ("Central Luzon"), porque a fonte não traz a tradução.
- **Commit:** "Nomes de estados sem o tipo misturado".

### Rodada 95 — Menus arrumados no celular
- **O que mudou:**
  - Em "Mapas", o ícone ficava numa linha e o nome em outra; agora ficam lado a lado.
  - Em "Modo treino", o cabeçalho encostava no primeiro botão; agora há um espaço.
  - O ícone de quebra-cabeça de "Mais quizzes" aparecia cortado embaixo; agora aparece inteiro.
  - Em "Bandeiras" e "Capitais", o cabeçalho e os botões ficavam encolhidos; agora usam a largura da tela, como nas outras.
- **Por quê:** eram defeitos visíveis logo nas primeiras telas do app.
- **Arquivos:** `src/index.css`, `src/components/IconesInicio.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 310 testes). No navegador, em 375x812, vi treino, Mapas, Bandeiras, estudo e desafio diário; em 1024x768, só Bandeiras. "Capitais" usa a mesma tela de Bandeiras, mas não a abri depois do conserto.
- **Achado para a próxima rodada:** as telas de perguntas usam uma letra diferente do resto do app.
- **Commit:** "Menus arrumados no celular".

### Rodada 96 — Seta de voltar nas perguntas e letra certa nos quizzes
- **O que mudou:**
  - As perguntas de bandeiras, de capitais e do desafio diário ganharam a seta de voltar. Antes, na tela, só dava para sair respondendo as 10.
  - No desafio diário, sair pela seta guarda o que já foi respondido, e "Continuar" retoma na pergunta seguinte.
  - Os quizzes de clicar, de digitar e de perguntas usavam a letra do sistema. Agora usam a do app, e a opção de letra para dislexia, que não funcionava dentro deles, passou a funcionar.
  - Com a letra para dislexia, o botão "Enviar" passava da borda no celular; agora cabe.
  - O enunciado das perguntas ficou sempre no centro.
- **Por quê:** a pessoa ficava presa na rodada, e a opção de acessibilidade não valia onde mais importa.
- **Arquivos:** `src/perguntas/Perguntas.tsx`, `src/perguntas/Perguntas.css`, `src/diario/Diario.tsx`, `src/game/ClickGame.css`, `src/game/TypeGame.css`, `src/telas.test.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 311 testes), com um teste novo da seta e do desafio que continua. No navegador, em 375x812, vi bandeiras, capitais e Vizinhos, e as capitais também com a letra para dislexia. Os quizzes de mapa não foram abertos com a letra nova.
- **Commit:** "Seta de voltar nas perguntas e letra do app nos quizzes".

### Rodada 97 — Quizzes de mapa sem peças sobrepostas no celular
- **O que mudou:**
  - A barra do topo quebra em duas linhas com a letra para dislexia e em alguns idiomas (espanhol, francês, indonésio, suaíli e hauçá). Ela cobria a escala do mapa. Agora a escala, o mini-mapa, os botões de zoom e a nota de disputa começam mais abaixo no celular.
  - Com a letra para dislexia, um nome comprido, como "Rio Grande do Sul", cobria um botão de zoom. Agora usa letra menor.
  - A dica do campo de digitar aparecia cortada ("Digite o nome e pressione Ente"). Ficou "Digite o nome", nos 19 idiomas; o botão "Enviar" ao lado já mostra o que fazer.
- **Por quê:** no celular, peças da tela ficavam umas por cima das outras.
- **Arquivos:** `src/game/JogoTela.css`, `src/components/MiniMapa.css`, `src/i18n/*.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 311 testes). No navegador, em 375x812, vi os estados do Brasil em Clicar e Digitar, com as duas letras. A altura da barra foi medida nos 19 idiomas, mas as telas só foram abertas em português. A nota de disputa e o fim de jogo mudaram de altura e não foram abertos.
- **Commit:** "Quizzes de mapa sem peças sobrepostas no celular".

### Rodada 98 — Notas de disputa na rota entre países
- **O que mudou:** ao chegar ao destino, o quiz "Rota entre países" mostra as notas de território em disputa dos países por onde a pessoa passou. O botão "Nova rodada" fica antes delas, porque uma rota pode juntar várias.
- **Por quê:** a nota de disputa deve aparecer depois de cada pergunta sobre um país em disputa, e faltava neste quiz.
- **O que conferi e não mudei:**
  - O fim de jogo e a nota de disputa no mapa, no celular, não têm nada coberto.
  - O quiz de bandeiras de estados não tem território em disputa na lista, então não precisa da nota.
  - Os mapas de continente abrem pequenos no celular em pé (a América do Sul ocupa cerca de três quartos da largura), porque mostram de polo a polo. Isso foi pedido do usuário em 15/12/2026, então ficou como está.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 311 testes). No navegador, em 375x812, joguei rotas até uma passar por países em disputa (Alemanha → Mauritânia) e vi as notas. Não há teste automático novo para isso.
- **Commit:** "Notas de disputa na rota entre países".

### Rodada 99 — Resumo do fim de jogo mais claro
- **O que mudou:**
  - "Pontos: 120 · Fator de recursos: 50%" virou "Pontos: 120 (Com fronteiras: 50%)", em Clicar e Digitar, nos 19 idiomas. O cálculo dos pontos não mudou.
  - No Clicar, a porcentagem de acerto aparece grande, logo abaixo de "Fim de jogo". Antes ficava no meio do texto, do mesmo tamanho do resto.
  - O resumo ficou mais compacto, e o mapa respondido aparece mais.
- **Por quê:** "Fator de recursos" não dizia que a metade dos pontos vem de jogar com as fronteiras visíveis.
- **Arquivos:** `src/game/pontos.ts`, `src/game/pontos.test.ts`, `src/game/ClickGame.tsx`, `src/game/ClickGame.css`, `src/game/TypeGame.tsx`, `src/i18n/*.ts` (texto antigo removido).
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 312 testes), com um teste novo do texto. No navegador, joguei América do Sul e Caribe em Clicar até o fim e vi o resumo no celular e no computador. O fim do Digitar e os outros idiomas não foram abertos na tela.
- **Commit:** "Resumo do fim de jogo mais claro".

### Rodada 100 — Mapa maior no modo Digitar do celular
- **O que mudou:**
  - No celular, o mapa do modo Digitar usa todo o espaço entre a barra do topo e o campo. A América do Sul abre quase duas vezes maior.
  - Ao desistir, a lista de faltantes ocupa até metade da tela, e o mapa encolhe para caber na outra metade.
- **Por quê:** uma regra antiga, de antes da tela cheia, limitava o mapa a 42% da altura. O continente ficava pequeno e sobrava uma faixa de mar vazia embaixo.
- **O que conferi e não mudei:** país acertado de primeira fica branco no mapa. É a cor escolhida pelo usuário (Parte 19), então ficou.
- **Arquivos:** `src/game/TypeGame.css`, `src/game/JogoTela.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 312 testes). No navegador, em 375x812, vi América do Sul, África e Europa abrindo, e a desistência na América do Sul. Também abri em 375x450, para imitar o teclado aberto. Não testei num celular de verdade nem os mapas de estados.
- **Commit:** "Mapa maior no modo Digitar do celular".

### Rodada 101 — Quiz de capitais identificado e nomes trocados de idioma
- **O que mudou:**
  - Ao digitar capitais de estados, o campo vazio diz "Capitais dos estados" (ou regiões, províncias), nos 19 idiomas. Antes dizia só "Digite o nome", e a tela era igual à do quiz de estados.
  - "Compartilhar" nos quizzes de estados, de capitais e de cidades saía sem o nome do quiz. Agora sai, por exemplo, "Chile · Capitais das regiões".
  - O nome do quiz de capitais brasileiras estava trocado entre os idiomas: em português aparecia "Capitales de estados de Brasil"; em espanhol e em inglês, aparecia em português. Corrigi os três.
- **Por quê:** a pessoa não sabia se era para escrever o estado ou a capital, e o texto compartilhado ficava com um buraco.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`, `src/game/TypeGame.tsx`, `src/i18n/pt.ts`, `src/i18n/es.ts`, `src/i18n/en.ts`, `src/telas.test.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 313 testes), com um teste novo do campo. No navegador, em 375x812, vi os quizzes de regiões e de capitais do Chile e o texto compartilhado. O compartilhar das cidades não foi aberto.
- **Commit:** "Quiz de capitais identificado e nomes trocados de idioma".

### Rodada 102 — Textos antigos que sobraram nos idiomas
- **O que mudou:**
  - A Ajuda em inglês e em espanhol ainda explicava as dicas (primeira letra, região), que saíram do jogo em 15/12/2026. Removi o item e a menção na pontuação. Os outros 17 idiomas já estavam certos.
  - Em alemão, "Welches Gebirgszug" virou "Welcher Gebirgszug".
  - Apaguei dos 19 idiomas 13 textos que nada usava: 9 nomes de quizzes que não existem mais e 4 frases antigas.
- **Correção da rodada 101:** o nome "Capitales de estados de Brasil", que corrigi lá, era de um desses quizzes apagados. O erro não aparecia na tela. As outras duas correções daquela rodada valem.
- **Por quê:** a Ajuda prometia algo que o jogo não tem, e texto morto confunde quem for revisar as traduções.
- **Arquivos:** `src/i18n/*.ts`, `src/i18n/titulos.test.ts`.
- **Verificação:** comparei os 19 dicionários por programa e não achei outro texto no idioma errado. Todas as etapas do `npm run check` passaram (59 arquivos, 314 testes), com um teste novo: todo nome de quiz tem quiz, e todo quiz tem nome. Não abri a tela de Ajuda no navegador.
- **Commit:** "Textos antigos removidos dos idiomas".

### Rodada 103 — Cores do mapa explicadas
- **O que mudou:**
  - A Ajuda ganhou o item "Legenda de cores": branco, acertou de primeira; amarelo, acertou depois de errar; vermelho, não acertou. Vale nos 19 idiomas.
  - No fim do modo Clicar, cada item da lista "Itens com erro" tem uma bolinha com a mesma cor que ele tem no mapa.
- **Por quê:** o jogo usava as três cores sem explicar em lugar nenhum.
- **Arquivos:** `src/i18n/*.ts`, `src/game/ClickGame.tsx`, `src/game/ClickGame.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (59 arquivos, 314 testes). No navegador, em 375x812, joguei com erros e vi o resumo e a Ajuda em português. As frases nos outros 18 idiomas são tradução minha e pedem revisão de falantes nativos. Com as cores para daltonismo, o vermelho do mapa é um laranja escuro, e o texto continua dizendo "vermelho".
- **Commit:** "Cores do mapa explicadas".

### Rodada 104 — Respostas legíveis no tema escuro
- **O que mudou:** nos quizzes de pergunta, a letra da resposta certa (verde) e da errada (vermelha) agora é sempre escura.
- **Por quê:** no tema escuro a letra era clara sobre fundo claro. O contraste era de 1,2 na certa e 1,6 na errada, e o mínimo recomendado é 4,5. Era difícil ler justamente a resposta.
- **Arquivos:** `src/perguntas/Perguntas.css`.
- **Verificação:** medi no navegador, em 375x812 e com o tema escuro forçado, o contraste dos textos no início, treino, Mais quizzes, Vizinhos, desafio, estudo, ajuda, configurações, pesquisa, Clicar, Digitar, fim de jogo e Domínio América. Só essas duas cores estavam ruins, e agora passam, também com as cores para daltonismo. Textos sobre imagem ou degradê e nomes dentro do mapa ficaram fora da medição. Todas as etapas do `npm run check` passaram (59 arquivos, 314 testes).
- **Commit:** "Respostas legíveis no tema escuro".

### Rodada 105 — Contraste alto no tema automático
- **O que mudou:**
  - Com o tema automático e o aparelho no escuro, "Contraste alto" agora deixa as bordas brancas e os textos secundários mais claros.
  - Nesse mesmo caso, o traço das fronteiras no mapa usa a cor do tema escuro. Antes usava a do claro. A diferença é pequena.
- **Por quê:** a opção só funcionava para quem escolhia o tema à mão. No automático com o sistema escuro, que é o padrão do app, ligar não mudava nada.
- **Arquivos:** `src/index.css`, `src/components/GeoMap.css`.
- **Verificação:** medi as cores no navegador nas 12 combinações de sistema (claro, escuro), tema (automático, escuro, claro) e contraste (ligado, desligado). O automático ficou igual ao tema correspondente nas bordas e nos textos, e o tema claro não mudou. Todas as etapas do `npm run check` passaram (59 arquivos, 314 testes).
- **Commit:** "Contraste alto no tema automático".

### Rodada 106 — Quizzes de pergunta só com o teclado
- **O que mudou:**
  - Depois de responder, o foco vai para o botão "Próxima". Basta apertar Enter para seguir.
  - Na pergunta seguinte de escolha, o foco vai para o enunciado, e um Tab chega à primeira opção. Nas de digitar, continua indo para o campo.
  - No fim do jogo, o foco vai para o título.
- **Por quê:** ao responder, o botão escolhido era desligado e o foco se perdia. O Enter não fazia nada, e era preciso procurar "Próxima" com Tab a cada pergunta.
- **Arquivos:** `src/components/focar.ts` (novo), `src/perguntas/Perguntas.tsx`, `src/perguntas/Perguntas.css`, `src/extras/Extras.tsx`, `src/estudo/Estudo.tsx`.
- **Verificação:** no navegador, joguei Vizinhos com Tab, Enter e Espaço, e Capital → país digitando: acertar com Enter não pula a pergunta. Com o mouse, em 375x812, o contorno de foco não aparece e a tela não rola. Não abri na tela o quiz de ordem por população nem a revisão de cidades do estudo, que receberam a mesma mudança, e não testei com leitor de tela. Todas as etapas do `npm run check` passaram.
- **Commit:** "Quizzes de pergunta jogáveis pelo teclado".

### Rodada 107 — Rota pelo teclado e Ordem sem rolar a tela
- **O que mudou:**
  - Em "Rota entre países", a cada passo o foco vai para o caminho percorrido, e um Tab chega ao primeiro vizinho. Ao chegar, vai para "Nova rodada".
  - Em "Ordem por população", as notas de disputa agora ficam depois de "Ordem certa!" e do botão "Próxima".
- **Por quê:** na Rota, o foco se perdia a cada passo. Na Ordem, as notas dos quatro países podiam empurrar o resultado e o botão para fora da tela.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** no navegador, em 375x812, fiz uma rota até o fim, desfiz um passo e comecei outra, conferindo o foco em cada etapa. Joguei uma rodada da Ordem até "Próxima"; os países dessa rodada não tinham nota de disputa, então não vi a nova posição das notas na tela. Todas as etapas do `npm run check` passaram (314 testes).
- **Commit:** "Rota pelo teclado e notas da Ordem depois do botão".

### Rodada 108 — Placar da Ordem por população
- **O que mudou:**
  - Cada rodada vale um acerto, e só quando a ordem inteira sai sem erro. O resultado final é sempre "de 10".
  - Quem erra e depois completa a ordem lê "Certo, mas não de primeira: não conta ponto.", a mesma frase dos outros quizzes.
- **Por quê:** o placar contava cada país tocado. Mostrava "1/10" ao lado de "Acertos: 4", e o resultado final saía de um total que mudava com os erros.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** no navegador, em 375x812, joguei as 10 rodadas errando 3 de propósito: o resultado foi "7 de 10", e a partida nova começou do zero. Vi também as notas de disputa depois do botão, que tinha faltado ver na rodada 107. Todas as etapas do `npm run check` passaram (314 testes).
- **Commit:** "Placar da Ordem por população conta rodadas".

### Rodada 109 — População dos países atualizada
- **O que mudou:**
  - A população de 195 países agora vem do Banco Mundial, toda de 2025. Vaticano, Taiwan e Saara Ocidental não estão nessa fonte e continuam com a Wikidata.
  - A tela Sobre credita o Banco Mundial (CC BY 4.0).
- **Por quê:** os números da Wikidata misturavam anos. A Somália aparecia com 11 milhões (são 19,7), e a Índia, com menos gente que a China. Comparando com 2024, 36 países estavam pelo menos 10% fora. A troca muda a ordem em 260 pares de países, o que afeta as respostas certas de "Ordem por população" e "O que é maior".
- **Arquivos:** `scripts/dados/build-fichas.mjs`, `data/fontes/banco-mundial-populacao.json` (novo), `src/data/fichasPaises.json`, `src/components/Sobre.tsx`, `DATA_SOURCES.md`.
- **Verificação:** comparei a ficha antes e depois: só a população mudou, e nenhum país ficou sem número. Todas as etapas do `npm run check` passaram (314 testes). Não abri os quizzes nem a tela Sobre no navegador.
- **Commit:** "População dos países do Banco Mundial (2025)".

### Rodada 110 — Ordem por população sem quase empates
- **O que mudou:** os quatro países de cada rodada têm pelo menos 10% de diferença de população entre si.
- **Por quê:** o sorteio era livre, e cerca de 15% das rodadas tinham dois países quase empatados. Nesses casos a ordem certa dependia do ano ou da fonte do número. Os quizzes de maior população e maior área já seguiam essa regra.
- **Arquivos:** `src/extras/logica.ts`, `src/extras/Extras.tsx`, `src/extras/logica.test.ts`.
- **Verificação:** teste novo com 500 sorteios. No navegador, joguei 3 rodadas da Ordem e uma pergunta de maior população, e os números de 2025 (rodada 109) aparecem. Todas as etapas do `npm run check` passaram (315 testes).
- **Commit:** "Ordem por população sem quase empates".

### Rodada 111 — Maior área sem respostas discutíveis
- **O que mudou:** no quiz de maior área, os dois países têm pelo menos 15% de diferença (antes, 10%). Saara Ocidental, Marrocos e Chipre saíram desse quiz.
- **Por quê:** comparei as áreas usadas no jogo com as calculadas do desenho do mapa (Natural Earth). Não achei número errado, mas alguns pares davam uma resposta numa fonte e outra na outra. Alemanha e Noruega trocam se Svalbard conta; Tchéquia e Sérvia, se o Kosovo conta. A área dos três países retirados depende de quem conta o território disputado.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`.
- **Verificação:** teste novo com 50 rodadas. Todas as etapas do `npm run check` passaram (316 testes). Não abri o quiz no navegador. Resta um par que as fontes ordenam de forma diferente: Nauru e Tuvalu, ilhas pequenas demais para medir bem no mapa.
- **Commit:** "Maior área sem respostas discutíveis".

### Rodada 112 — Fronteiras conferidas com o mapa
- **O que mudou:**
  - O Sri Lanka, que é uma ilha, não aparece mais como vizinho da Índia em Vizinhos, na Rota, na ficha de estudo nem em "países com mais vizinhos".
  - "Quantos vizinhos" não pergunta mais sobre Brasil, Suriname, França e Espanha. A conta deles muda se a Guiana Francesa ou Gibraltar entra: o jogo dizia 9 para o Brasil, e a conta mais comum é 10.
- **Por quê:** a fonte traz essa fronteira errada, só do lado do Sri Lanka. O erro tinha sido contornado apenas em "quantos vizinhos".
- **Arquivos:** `scripts/dados/build-fichas.mjs`, `scripts/dados/build-paises-idiomas.mjs`, `src/data/fichasPaises.json`, `src/data/paisesIdiomas.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** comparei as 319 fronteiras da ficha com os contornos da Natural Earth. Só duas não aparecem no mapa: a do Sri Lanka, errada, e Djibuti–Somália, certa (o mapa desenha a Somalilândia à parte). Nos dados, só o Sri Lanka mudou. Teste novo garante que toda fronteira vale para os dois lados. Todas as etapas do `npm run check` passaram (317 testes). Não abri os quizzes no navegador.
- **Commit:** "Fronteiras conferidas com o mapa".

### Rodada 113 — Moedas com uma resposta só
- **O que mudou:** o quiz de moedas só pergunta sobre países que têm uma moeda na fonte. Em português, saíram Essuatíni, Palestina e Saara Ocidental; em francês, também o Butão.
- **Por quê:** nos países com várias moedas, o jogo sorteava qualquer uma como certa. A resposta de Essuatíni podia ser o rand sul-africano, em vez do lilangeni.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/entrega.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** comparei as 184 moedas únicas com a Wikidata e nenhuma está errada. Antes disso, conferi os 45 países sem saída para o mar com a fonte e com a costa do mapa: também sem erro. O teste de moedas agora exige a mesma resposta sempre que o país se repete. Todas as etapas do `npm run check` passaram (317 testes). Não abri o quiz no navegador.
- **Commit:** "Moedas com uma resposta só".

### Rodada 114 — Idiomas oficiais confirmados por duas fontes
- **O que mudou:** nos sete quizzes de idioma oficial, só vira resposta o idioma que as duas fontes (mledoze e Wikidata) trazem. O que só uma traz não entra nem como certo nem como errado.
- **Por quê:** a lista usada tinha respostas erradas ou discutíveis. O francês aparecia como oficial no Mali, em Burkina Faso e no Níger, que o tiraram; o russo, no Turcomenistão e no Uzbequistão.
- **Efeito:** nove lugares não aparecem mais em "qual destes idiomas é oficial?", porque as fontes não concordam em nenhum idioma: Áustria, Burkina Faso, Saara Ocidental, Grécia, Mali, Níger, Taiwan, Uruguai e Estados Unidos. Em alguns o motivo é só o jeito de registrar o idioma, como o grego e o alemão da Áustria.
- **Arquivos:** `scripts/dados/baixar-idiomas-oficiais.mjs` (novo), `scripts/dados/build-paises-idiomas.mjs`, `data/fontes/wikidata-idiomas-oficiais.json` (novo), `src/data/paisesIdiomas.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** teste novo joga 30 rodadas de seis desses quizzes e confere que nenhuma pergunta usa idioma duvidoso. Todas as etapas do `npm run check` passaram (318 testes). Não abri os quizzes no navegador. A ficha de estudo ainda mostra a lista antiga de idiomas.
- **Commit:** "Idiomas oficiais confirmados por duas fontes".

### Rodada 115 — Alemão da Áustria e da Suíça
- **O que mudou:**
  - A ficha de estudo da Áustria mostra "alemão", e não mais "Austro-Bavarian German", em inglês. A da Suíça mostra "alemão", e não mais "alemão (Suíça)".
  - Nos quizzes de idioma, o alemão volta a valer para Áustria e Suíça. O grego fica confirmado para a Grécia, e o comoriano, para Comores.
- **Por quê:** a fonte registra o alemão desses dois países como dialeto, e a Wikidata não traz código para o grego e o comoriano. Na rodada 114, isso fez parecer que as fontes discordavam.
- **O que não mudei:** a ficha tem o título "Idiomas", não "Idiomas oficiais". Por isso ela continua com a lista completa, como o francês no Mali e o lingala no Congo.
- **Arquivos:** `scripts/dados/build-paises-idiomas.mjs`, `scripts/dados/build-fichas.mjs`, `src/data/paisesIdiomas.json`, `src/data/fichasPaises.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** na ficha, só Áustria e Suíça mudaram, e vi as duas no navegador. Todas as etapas do `npm run check` passaram (318 testes). Alguns idiomas raros ainda aparecem em inglês na ficha, como "Belizean Creole".
- **Commit:** "Alemão da Áustria e da Suíça".

### Rodada 116 — Nomes dos idiomas na ficha de estudo
- **O que mudou:** a ficha de estudo mostra traduzidos os idiomas que saíam em inglês, como "herero", "língua comoriana" e "crioulo belizenho". Os nomes agora ficam num arquivo do jogo.
- **Por quê:** o jogo pedia os nomes ao navegador, que não traz os idiomas menos comuns.
- **Arquivos:** `scripts/dados/build-nomes-linguas.mjs` (novo), `data/fontes/wikidata-nomes-linguas.json` (novo), `src/data/nomesLinguas.json` (novo, 43 KB), `src/estudo/Estudo.tsx`, `src/extras/lugares.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** vi a ficha da Namíbia, com nove idiomas, no navegador. Teste novo confere que todo idioma da ficha tem nome em português; só o barwe, do Zimbábue, não tem na fonte e fica em inglês. Todas as etapas do `npm run check` passaram (320 testes). Em outros idiomas do jogo, 21 dos 138 nomes ainda faltam em pelo menos um, e lá aparece o inglês.
- **Commit:** "Nomes dos idiomas na ficha de estudo".

### Rodada 117 — Moedas e idiomas nos 19 idiomas do jogo
- **O que mudou:** os nomes de moedas e idiomas dos quizzes e dos cartões de estudo vêm de arquivos do jogo, e não mais do navegador.
- **Por quê:** no navegador, os nomes de idiomas não existem em azerbaijano nem em uzbeque, e o quiz "qual destes idiomas é oficial?" ficava sem perguntas. Em hauçá e iorubá, moedas e idiomas apareciam em português. Os testes não viam isso porque rodam fora do navegador, com a lista completa.
- **Arquivos:** `scripts/dados/build-nomes-linguas.mjs`, `scripts/dados/build-cartoes-paises.mjs` (comentário), `src/data/nomesMoedas.json` (novo, 73 KB), `src/extras/Extras.tsx`, `src/estudo/Estudo.tsx`, `src/extras/entrega.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** no navegador, montei as rodadas de moedas, idiomas e "francês é oficial?" em hauçá, iorubá, azerbaijano, uzbeque e português: todas com 10 perguntas e nomes no idioma certo. Teste novo confere as rodadas de moedas e idiomas nos 19 idiomas. Todas as etapas do `npm run check` passaram (322 testes).
- **Commit:** "Moedas e idiomas nos 19 idiomas do jogo".

### Rodada 118 — Ilhas gregas com quatro opções
- **O que mudou:**
  - O quiz de ilhas gregas voltou a ter quatro opções. Antes, só aparecia a resposta certa. No de ilhas do Caribe, algumas perguntas tinham três opções e agora têm quatro.
  - Lugares minúsculos ganham um círculo vermelho no mapa. Lipsi, por exemplo, não dava para ver. Vale também para ilhas do Pacífico, lagos e penínsulas pequenas.
  - Saíram as duas ilhotas gregas de mesmo nome, Strongyli e Strongili. O quiz fica com 12 ilhas.
- **Por quê:** o jogo tira das opções erradas os lugares a menos de uns 950 km do certo, para não misturar cordilheiras que se sobrepõem. As ilhas gregas ficam todas dentro dessa distância.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`.
- **Verificação:** montei no navegador todos os quizzes de "Mais quizzes" nos 19 idiomas, menos os de tela própria (mapas, rota e ordem) e "Nomear no mapa". Não achei nome vazio, opção repetida nem pergunta sem resposta certa. Vi o quiz de ilhas gregas na tela de celular. Teste novo exige quatro opções nos 12 quizzes de lugar. Todas as etapas do `npm run check` passaram (323 testes).
- **Commit:** "Ilhas gregas com quatro opções".

### Rodada 119 — Mapa maior nos quizzes de membros e vizinhos
- **O que mudou:** nos quizzes "Membros da União Europeia", "Membros do Mercosul" e "Países com fronteira com…", o mapa ocupa 55% da altura da tela. No celular, os países abrem com mais que o dobro do tamanho. Os botões de zoom ficam dentro do mapa.
- **Por quê:** o mapa era uma faixa baixa e deixava metade da tela vazia. Países como Luxemburgo ficavam pequenos demais para o dedo.
- **O que não mudei:** o enquadramento, que continua indo até o polo, como você pediu para os mapas de continente. O mapa da OPEP, que mostra o mundo inteiro, continua igual.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** no navegador, em tamanho de celular, vi os mapas da Alemanha, da União Europeia, do Brasil e da Rússia; acertei a França e errei a Espanha no da Alemanha, e os dois marcaram certo. Vi também o da Alemanha em tela de computador. Todas as etapas do `npm run check` passaram (323 testes). Não testei num celular de verdade.
- **Commit:** "Mapa maior nos quizzes de membros e vizinhos".

### Rodada 120 — Nota de disputa embaixo do botão "Próxima"
- **O que mudou:** nos quizzes de escolha e nos de digitar da tela de perguntas, a nota sobre território em disputa aparece embaixo do botão "Próxima". A nota continua aparecendo nas mesmas perguntas, com o mesmo texto.
- **Por quê:** antes ela vinha em cima e empurrava o botão para baixo, ainda mais em países com várias disputas, como a China. Na Ordem por população isso já estava assim desde a rodada 107.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Perguntas.tsx`.
- **Verificação:** no navegador, em tamanho de celular, joguei "Qual tem maior área" até aparecer a nota do Essequibo: ela ficou embaixo do botão. Não abri os quizzes de bandeiras e capitais, que receberam a mesma troca. Quem usa leitor de tela parte do botão e encontra a nota logo depois; não testei com um leitor. Todas as etapas do `npm run check` passaram (323 testes).
- **Commit:** "Nota de disputa embaixo do botão Próxima".

### Rodada 121 — Posição das capitais conferida
- **O que mudou:** a posição de Niamei, capital do Níger, foi corrigida nos dados. Ela estava 538 km a leste do lugar certo.
- **Por quê:** a fonte tem duas cidades chamadas "Niamey", e o script pegava a que não é a capital. O jogo ainda não desenha esse ponto, então ninguém via o erro; ele apareceria num quiz que usasse a posição das capitais.
- **O que conferi:** comparei as capitais dos países com a Wikidata. As outras 197 ficam a até 12 km do ponto dela. El Aaiún (Saara Ocidental) ficou sem comparação. Em 7 países a Wikidata lista outro número de capitais, como Colombo no Sri Lanka e Yaren em Nauru; não mudei nenhum.
- **Arquivos:** `scripts/dados/build-world.mjs`, `src/data/world.json`, `src/data/quizzesMundo.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** rodei o script de novo e só Niamei mudou. Teste novo para ela. Todas as etapas do `npm run check` passaram (324 testes).
- **Commit:** "Posição de Niamei corrigida".

### Rodada 122 — Nome embaixo de cada bandeira depois da resposta
- **O que mudou:**
  - No quiz "País → bandeira", depois da resposta cada bandeira mostra o nome do país. O ✓ e o ✗ ficam ao lado do nome.
  - As bandeiras das perguntas ganharam uma borda cinza fina.
  - O treino de capitais mostra o ícone de prédio no cabeçalho, igual ao do menu, no lugar de uma bandeira.
  - No quiz de digitar, quem desiste não lê mais a mesma resposta duas vezes ("Resposta: Asgabate" e "Faltantes: Asgabate").
- **Por quê:** quem errava lia "Resposta: Kuwait", que já estava na pergunta, e não descobria de quem era a bandeira escolhida. O ✓ e o ✗ ficavam por cima da bandeira. A borda que existia era branca, e a parte branca de bandeiras como a do Japão sumia no botão.
- **Arquivos:** `src/perguntas/Perguntas.tsx`, `src/perguntas/Perguntas.css`, `src/perguntas/GruposRegiao.tsx`, `src/App.tsx`.
- **Verificação:** joguei no navegador, em tamanho de celular, os quizzes da Ásia de bandeiras (nos temas claro e escuro) e de "País → capital". A nota de disputa da rodada 120 também apareceu embaixo do botão nos dois. Não abri "Capital → país". Todas as etapas do `npm run check` passaram (324 testes).
- **Commit:** "Nome embaixo de cada bandeira depois da resposta".

### Rodada 123 — Estados dos EUA: nomes aceitos e bandeiras certas
- **O que mudou:**
  - No modo Digitar do quiz de estados dos EUA, "New York", "Nova York", "New Jersey", "Louisiana" e os outros nomes em inglês agora valem. Antes só valiam o nome em português do jogo e a sigla.
  - Três estados e uma região passaram para a forma brasileira da fonte: New Hampshire, Nova Jérsei, Oregon e Vêneto. As formas antigas dos estados continuam aceitas no Digitar.
  - O quiz "De que estado é esta bandeira?" não usa mais 6 territórios dos EUA, como Guam e Porto Rico, que não são estados. Num deles, a bandeira era a própria bandeira dos Estados Unidos.
  - Depois da resposta, esse quiz mostra o país do estado.
- **Por quê:** quem escrevia "Nova York" recebia erro, e a pergunta da bandeira dos EUA não tinha resposta justa.
- **O que ficou:** "Luisiana" e "Nova Iorque" continuam como nome principal, porque a fonte não traz outra forma brasileira. As imagens dos 6 territórios continuam na pasta do projeto, sem uso.
- **Arquivos:** `src/data/siglasEua.ts`, `src/data/geo.ts`, `src/data/bandeirasEstados.json`, `src/data/bandeirasRegioes.json`, `src/extras/Extras.tsx`, `src/App.tsx`, `src/dominio/DominioAmerica.tsx`, `src/data/nomesAceitos.test.ts`, `scripts/dados/build-extras.mjs`, `scripts/dados/build-bandeiras-regioes.mjs`, `DATA_SOURCES.md`.
- **Verificação:** no navegador, montei 150 rodadas do quiz de bandeiras e nenhuma trouxe território; vi uma pergunta respondida em tamanho de celular. Os nomes aceitos no Digitar foram conferidos por um teste novo, não na tela. Todas as etapas do `npm run check` passaram (325 testes). Não rodei de novo os dois scripts de dados.
- **Commit:** "Mais nomes aceitos nos estados dos EUA e bandeiras sem territórios".

### Rodada 124 — Lista dos erros no fim da rodada
- **O que mudou:** no fim da rodada dos quizzes de bandeiras, de capitais e de escolha em "Mais quizzes", aparece a lista das perguntas erradas com a resposta certa. Nas de bandeira, a bandeira aparece junto. Na tela de fim de bandeiras e capitais, a seta de voltar foi para a esquerda, como no resto do jogo.
- **Por quê:** a tela só dizia "Você acertou 3 de 10", e a pessoa não tinha como rever o que errou.
- **O que ficou de fora:** o Desafio diário vai direto para o calendário no fim, então não mostra a lista. "Rota entre países", "Ordem por população" e os quizzes de tocar no mapa também não mostram.
- **Arquivos:** `src/perguntas/Erros.tsx` (novo), `src/perguntas/Perguntas.tsx`, `src/perguntas/Perguntas.css`, `src/extras/Extras.tsx`.
- **Verificação:** no navegador, em tamanho de celular, joguei rodadas inteiras de "País → bandeira", "Capital → país", "País → capital" e "Moedas"; o número de itens na lista bateu com os erros nas que li inteiras, e a lista some ao começar outra rodada. O título da lista já existia nos 19 idiomas; só vi em português. Todas as etapas do `npm run check` passaram (325 testes). Não há teste automático para a lista.
- **Commit:** "Lista dos erros no fim da rodada".

### Rodada 125 — Erros no Desafio diário e saída da revisão de cidades
- **O que mudou:**
  - Ao terminar o Desafio diário, a lista das perguntas erradas com a resposta certa aparece embaixo do placar.
  - A revisão de cidades ("Em qual estado fica Buffalo?") ganhou a seta de voltar.
  - O botão voltar do Android, durante a Revisão do dia, volta para a tela da revisão.
  - A revisão de cidades aceita o nome do estado em inglês e, nos Estados Unidos, também a sigla e formas como "Nova York".
- **Por quê:** o desafio só pode ser feito uma vez por dia e não mostrava o que a pessoa errou. Na revisão de cidades, só dava para sair respondendo tudo.
- **O que ficou de fora:** a lista só aparece logo depois de jogar. Quem sai da tela, ou para no meio e continua depois, não a vê, porque o jogo guarda só o placar.
- **Arquivos:** `src/diario/Diario.tsx`, `src/estudo/Estudo.tsx`, `src/perguntas/Perguntas.tsx`.
- **Verificação:** no navegador, em tamanho de celular, joguei o desafio inteiro (2 acertos e 8 itens na lista). Na revisão de cidades, respondi "New York", usei a seta e usei o voltar do navegador, que é o mesmo do Android. Usei duas cidades de teste e depois devolvi os dados salvos como estavam. Todas as etapas do `npm run check` passaram (325 testes). Não testei num celular de verdade.
- **Commit:** "Erros no Desafio diário e saída da revisão de cidades".

### Rodada 126 — Pesquisa por apelido e nome em inglês
- **O que mudou:**
  - A Pesquisa acha os quizzes quando a pessoa escreve um apelido do país ou o nome em inglês, como "EUA" ou "Germany". Vale para quizzes de países, de estados e de cidades.
  - Na tela inicial, o primeiro cartão não encosta mais na faixa azul.
  - A lupa do cabeçalho da Pesquisa é a do próprio jogo, no lugar do emoji do sistema.
- **Por quê:** "EUA" não achava nada, embora o jogo aceite esse nome como resposta. A busca agora usa a mesma lista de apelidos do modo Digitar.
- **O que ficou de fora:** procurar pelo nome de um estado ou de uma cidade ("Califórnia", "Campinas") continua sem achar nada.
- **Arquivos:** `src/App.tsx`, `src/pesquisa/Pesquisa.tsx`, `src/components/IconesInicio.tsx`, `src/index.css`.
- **Verificação:** no navegador, em tamanho de celular, pesquisei "EUA" e "Germany" nos quizzes de países e de estados, e joguei até o fim o quiz de contorno da América do Norte. Não repeti a busca com o filtro "Cidade", que usa a mesma lista. Todas as etapas do `npm run check` passaram (325 testes). Não há teste automático novo.
- **Commit:** "Pesquisa por apelido e nome em inglês".

### Rodada 127 — Pesquisa pelo nome de um estado
- **O que mudou:**
  - Escrever o nome de um estado na Pesquisa, como "Califórnia" ou "Baviera", mostra o quiz de estados do país dele. Vale o nome no idioma do jogo e em inglês.
  - Funciona também com o filtro em "País", que é o inicial: se nenhum quiz de países tem aquele texto, aparecem os de estados, como "Estados Unidos · Quiz dos estados".
  - Mônaco, Kiribati e Saara Ocidental saíram dos quizzes de estados da Pesquisa. Eles têm uma região só no mapa, então o quiz tinha uma pergunta com uma resposta possível.
  - Nas estatísticas, as regiões do Sudão do Sul, da Palestina e desses três países passam a mostrar o nome do país. O código delas na fonte é diferente do padrão e o jogo não reconhecia.
- **Por quê:** a busca respondia "0 quizzes" para qualquer estado.
- **O que ficou de fora:** procurar por cidade ("Campinas") continua sem achar nada. Com outro tipo de quiz escolhido, como bandeiras, o nome de um estado também não acha nada.
- **Arquivos:** `src/App.tsx`, `src/data/nomesEstadosAmerica.ts`, `src/game/dominio.ts`, `src/data/estadosPorPais.test.ts`.
- **Verificação:** no navegador, em tamanho de celular, busquei seis lugares e abri o quiz dos Estados Unidos a partir de "california". Um teste novo confere a busca e que todo país com estados é reconhecido. Todas as etapas do `npm run check` passaram (326 testes). Não abri a tela de estatísticas.
- **Commit:** "Pesquisa pelo nome de um estado".

### Rodada 128 — Contagem das conquistas e ajustes nas Estatísticas
- **O que mudou:**
  - As conquistas "Jogue 3 quizzes diferentes" e "Complete 5 quizzes diferentes" agora contam certo. Quem já tinha jogado o bastante ganha a conquista ao abrir a tela.
  - "1 partidas" virou "1 partida", com o singular e o plural certos também nos outros idiomas que fazem essa diferença.
  - O terceiro quadro do resumo dizia "6 / 6 de 12", sem explicar o quê. Agora diz "6/12 Conquistas".
  - A tela de Configurações não desliza mais para o lado no celular.
  - Os ícones do cabeçalho das Estatísticas e do Modo estudo são os do próprio jogo, no lugar de emojis.
- **Por quê:** o jogo contava todos os quizzes de estados, capitais e cidades como um quiz só, e os quizzes por grupo de países como outro.
- **Arquivos:** `src/game/estatisticas.ts` e o teste dele, `src/estatisticas/Estatisticas.tsx`, `src/estudo/Estudo.tsx`, `src/index.css`, os 19 arquivos de idioma em `src/i18n/`.
- **Verificação:** um teste novo confere a contagem. No navegador, em tamanho de celular, abri as Estatísticas com dados de teste e depois devolvi os dados salvos. Conferi também os nomes do Sudão do Sul, da Palestina e de Mônaco, corrigidos na rodada 127. A largura de Configurações foi medida: 375 px numa tela de 375. Todas as etapas do `npm run check` passaram (327 testes). Só vi os textos em português; as formas novas em outros idiomas pedem revisão de falantes nativos.
- **Commit:** "Contagem das conquistas e ajustes nas Estatísticas".

### Rodada 129 — Plurais e telas muito estreitas
- **O que mudou:**
  - "1 itens vencidos" virou "1 item vencido", "Faltam 1 acertos" virou "Falta 1 acerto", e assim nos outros textos com números. Tcheco, polonês e romeno, que têm mais de um plural, também foram corrigidos.
  - Em celulares muito estreitos (320 px), o nome "PeTerra" não passa mais por cima de "Ajuda".
  - Nesses celulares, as abas "Países", "Estados" e "Modo domínio" não quebram mais no meio da palavra.
- **Por quê:** a rodada 128 achou "1 partidas" e um deslize lateral. Esta conferiu o resto do jogo.
- **Arquivos:** `src/index.css`, 14 arquivos de idioma em `src/i18n/`, `src/i18n/plurais.test.ts`.
- **Verificação:** medi a largura de telas do Começar, do Modo treino e do Modo estudo em 320 e 360 px, e nenhuma desliza para o lado. Dos "Mais quizzes", medi os 14 primeiros. Um teste novo confere os plurais em português, tcheco, polonês e romeno. Todas as etapas do `npm run check` passaram (328 testes). Os textos novos não foram vistos na tela, e as formas em outros idiomas pedem revisão de falantes nativos.
- **Commit:** "Plurais e telas muito estreitas".

### Rodada 130 — Ilhas da Indonésia e nomes de vulcões
- **O que mudou:**
  - O quiz "Ilhas da Indonésia" perguntava também por 9 ilhas das Filipinas, como Lução, Mindanau e Palawan. Elas saíram, e ficaram 21.
  - 86 vulcões perderam o "Mount" ou o "Volcano" do nome: "o vulcão Sangay volcano" virou "o vulcão Sangay".
- **Por quê:** a fonte põe as ilhas dos dois países na mesma região, o "arquipélago malaio", e o jogo tratava todas como da Indonésia.
- **O que ficou de fora:** alguns nomes de vulcões ainda são técnicos demais, como "Mariana Back-Arc Segment at 15.5°N". E todas as 71 montanhas do quiz "Montanhas" vêm do mesmo grupo da fonte usado em "Cordilheiras".
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `scripts/dados/build-vulcoes.mjs`, `src/data/lugares.json`, `src/data/vulcoes.json`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** abri em tamanho de celular os 55 quizzes de "Mais quizzes" que faltava medir; nenhum desliza para o lado nem corta texto. Joguei uma rodada de vulcões e uma de ilhas da Indonésia. O script de lugares foi rodado e só mudou as ilhas da Indonésia. O de vulcões não pôde ser rodado, porque a entrada dele não está no projeto, então apliquei a mesma regra direto no arquivo. Dois testes novos. Todas as etapas do `npm run check` passaram (330 testes).
- **Commit:** "Ilhas da Indonésia e nomes de vulcões".

### Rodada 131 — Vulcões que faltavam e respostas ambíguas
- **O que mudou:**
  - Os vulcões da Rússia (35) e da França (9) agora aparecem nos quizzes. Antes, nenhum aparecia.
  - Saíram os vulcões que ficam em mais de um país, como Ojos del Salado (Argentina e Chile). Os dois países podiam aparecer como opção, e só um valia.
  - Saíram os nomes técnicos, como "Mariana Back-Arc Segment at 15.5°N", e "o vulcão Volcán Masaya" virou "o vulcão Masaya".
  - Cada rodada tem no máximo dois vulcões do mesmo país. Só a Indonésia tem 68.
- **Por quê:** os dados usavam códigos antigos de país ("SU", da União Soviética, para a Rússia), que o jogo não reconhecia.
- **O que ficou de fora:** o Reino Unido continua sem vulcão no quiz, porque quase todos os dele na lista ficam nas ilhas Sandwich do Sul, disputadas com a Argentina. O quiz de religião tem o mesmo defeito de códigos, em 14 países, e fica para a próxima rodada.
- **Arquivos:** `scripts/dados/conferir-vulcoes.mjs` (novo), `scripts/dados/build-vulcoes.mjs`, `data/fontes/wikidata-vulcoes.json` (novo), `src/data/vulcoes.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** o país de cada vulcão foi comparado com a Wikidata, pelo número do Smithsonian. Ficaram 396 dos 471. Um teste novo confere os códigos, o limite por país e que os dois quizzes montam 10 perguntas. Todas as etapas do `npm run check` passaram (331 testes). Não abri o quiz no navegador depois da mudança.
- **Commit:** "Vulcões que faltavam e respostas ambíguas".

### Rodada 132 — Países que faltavam no quiz de religião
- **O que mudou:**
  - Entraram 15 países que nunca apareciam: França, Reino Unido, Rússia, Turquia, Sérvia, Macedônia do Norte, Myanmar, Timor-Leste, Benim, Burkina Faso, Trinidad e Tobago, Micronésia, São Cristóvão e Nevis, São Vicente e Granadinas e São Tomé e Príncipe.
  - Saíram 9 em que nenhuma religião passa de 50%: Nigéria, Vietnã, Coreia do Sul, Taiwan, Singapura, Costa do Marfim, Guiné-Bissau, Togo e Maurício.
  - "Religiões populares" deixou de ser opção de resposta, porque não é maioria em nenhum país que ficou.
- **Por quê:** o script trocava o código de alguns países por códigos antigos e não reconhecia outros nomes da fonte. E a pergunta "qual é a religião majoritária?" não tem resposta certa onde ninguém tem maioria.
- **Arquivos:** `scripts/dados/build-religiao-majoritaria.mjs`, `src/data/religiaoMajoritaria.json`, `src/extras/religiao.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** o script foi rodado de novo, e os países que já existiam e ficaram não mudaram. Um teste novo confere que todo país do jogo está na lista, menos os 9. Joguei no navegador uma rodada de religião e uma de cada quiz de vulcões, que não tinham sido abertos na rodada 131. Todas as etapas do `npm run check` passaram (332 testes).
- **Commit:** "Países que faltavam no quiz de religião".

### Rodada 133 — Principais cordilheiras e Cordilheiras (todas)
- **O que mudou:** o quiz "Montanhas" agora se chama "Principais cordilheiras", e "Cordilheiras" virou "Cordilheiras (todas)". Os dois ficam lado a lado no menu. A mudança vale nos 19 idiomas.
- **Por quê:** as 71 "Montanhas" estão todas entre as 222 "Cordilheiras", e as perguntas são praticamente iguais. Pelos nomes, não dava para saber a diferença. Mantive os dois, porque um serve para começar e o outro é a lista completa. Os recordes salvos continuam valendo.
- **O que mais foi conferido:** contei os países em todos os arquivos de dados, atrás do defeito dos vulcões e da religião. Não achei outro código antigo de país, e os países que faltam em algum quiz têm motivo conhecido.
- **Arquivos:** `src/i18n/*.ts` (19 idiomas), `src/extras/Extras.tsx`.
- **Verificação:** o menu e o quiz "Principais cordilheiras" foram abertos no navegador em 360 px, em português. Todas as etapas do `npm run check` passaram (332 testes). Os nomes nos outros idiomas não foram vistos na tela e pedem revisão de falantes nativos.
- **Commit:** "Principais cordilheiras e Cordilheiras (todas)".

### Rodada 134 — Opções dos quizzes de lugares e dois contornos do avesso
- **O que mudou:**
  - Nos quizzes de rios, desertos, cordilheiras, mares, lagos, penínsulas, golfos e ilhas, as opções erradas agora são sorteadas entre os 12 lugares mais próximos do que se pergunta. Antes vinham do mundo inteiro.
  - Um lugar que contém o certo, ou que se cruza com ele, não aparece mais como opção errada. Antes, a pergunta do Grande Erg Oriental podia trazer "Deserto do Sara", e a da Cordilheira Branca podia trazer "Andes".
  - O Grande Deserto de Vitória e os Montes Chugach aparecem no lugar certo. O contorno deles estava do avesso, o que faz o mapa destacar o mundo inteiro.
- **Por quê:** com opções de outros continentes, bastava olhar a região do mapa e descartar. E quem respondia "Andes" para uma parte dos Andes era marcado como errado sem merecer.
- **Arquivos:** `src/extras/Extras.tsx`, `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`, `src/data/fisica.json`, `src/extras/rodadas.test.ts`.
- **Verificação:** o script foi rodado de novo, e só esses contornos mudaram. Um teste novo confere os contornos de todos os lugares de `lugares.json` e `fisica.json` e os dois exemplos acima. O quiz de Desertos foi jogado no navegador em tela de celular, até aparecer o Grande Deserto de Vitória. Os outros quizzes de lugares não foram abertos. Todas as etapas do `npm run check` passaram (333 testes).
- **Commit:** "Opções dos quizzes de lugares e contornos do avesso".

### Rodada 135 — Opções parecidas nos quizzes de códigos
- **O que mudou:**
  - Em "Código ISO", "Domínio de internet" e "Código telefônico", as opções erradas agora começam com a mesma letra ou o mesmo algarismo da certa. Exemplo: Guatemala com GT, GN, GD e GY. Quando há poucos códigos parecidos, como o .ws de Samoa, continuam valendo todos.
  - Vaticano e Saara Ocidental saíram do quiz de código telefônico. O jogo dava "+3" e "+2" como resposta, e esses códigos não existem.
- **Por quê:** com opções de qualquer país, a primeira letra bastava para acertar. E a fonte traz dois números para esses dois países, mas o jogo ficava só com o primeiro algarismo.
- **O que mais foi conferido:** os quizzes que perguntam o país (vulcões, pontos turísticos, canais, ferrovias) já usam opções do mesmo continente. Não precisaram mudar.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`.
- **Verificação:** os três quizzes de códigos foram jogados no navegador em tela de celular, e também Rios, Oceanos e mares e Principais cordilheiras, que mudaram na rodada 134. Um teste novo confere as opções e os dois códigos errados. Todas as etapas do `npm run check` passaram (334 testes).
- **Commit:** "Opções parecidas nos quizzes de códigos".

### Rodada 136 — Mais fusos e mais vizinhos, sem contas discutíveis
- **O que mudou:**
  - A China saiu do quiz de fusos. A conta dava 2, por causa da hora de Urumqi, que não é oficial, e a China podia aparecer como resposta certa contra países de um fuso só.
  - No quiz de vizinhos, a China agora conta 14, sem Hong Kong e Macau. Com 16, ela "ganhava" da Rússia, que também tem 14.
  - França, Reino Unido, Dinamarca, Países Baixos e Ucrânia saíram do quiz de fusos, porque a conta muda com territórios distantes ou com a Crimeia.
  - Cada país é a resposta uma vez só por rodada. As opções erradas têm valor próximo, mas com diferença de pelo menos 2 (ou são de países com só 1).
- **Por quê:** o sorteio era livre, e o mesmo país podia ser a resposta várias vezes. Com diferença de 1, o horário de verão ou uma fronteira em disputa podia mudar a resposta.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em tela de celular. Um teste novo confere as repetições, a China e a Rússia. Todas as etapas do `npm run check` passaram (335 testes). A lista de países retirados vem do meu conhecimento e está marcada para revisão.
- **Commit:** "Mais fusos e mais vizinhos sem contas discutíveis".

### Rodada 137 — Anos de criação e de independência sem datas duvidosas
- **O que mudou:**
  - O quiz "Ano de criação do país" só pergunta sobre os 140 países em que a Wikidata e a lista de independência do projeto dão o mesmo ano. Saíram 42.
  - Nos dois quizzes de ano, as opções erradas agora ficam perto da certa, a pelo menos 3 anos de distância.
  - A outra data do mesmo país nunca aparece como opção errada na pergunta de independência. A Lituânia (1918) podia trazer 1990, que também dá para defender.
- **Por quê:** a Wikidata às vezes traz outro marco no lugar da criação, como Kuwait 1991, Afeganistão 2021 e Trinidad e Tobago 1976, e o jogo cobrava isso como certo. E, com anos de qualquer época, 1822 entre 1960, 1975 e 1991 era fácil demais.
- **O que ficou de fora:** com essa mudança, os dois quizzes têm as mesmas respostas em muitos países. Não apaguei nenhum, porque os dois foram pedidos.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em tela de celular. Um teste novo confere a distância entre os anos, a outra data e alguns países retirados. Todas as etapas do `npm run check` passaram (336 testes).
- **Commit:** "Anos de criação e independência sem datas duvidosas".

### Rodada 138 — Oito organizações no quiz de organizações
- **O que mudou:**
  - O quiz "Organização de cada país" tinha só União Europeia, Mercosul e OPEP. Entraram OTAN, ASEAN, Liga Árabe, União Africana e Commonwealth.
  - Cada rodada passa pelas 8 organizações e não repete país. Agora são quatro opções em vez de três, e só uma está certa.
- **Por quê:** com as mesmas três opções em toda pergunta, bastava saber o continente. E só 42 países podiam aparecer.
- **O que mais foi conferido:** no quiz de forma de governo, passei os olhos nas respostas dos 92 países que ele cobre e não achei nada a mudar.
- **Arquivos:** `scripts/dados/baixar-organizacoes.mjs`, `data/fontes/wikidata-lote3/organizacoes.json`, `src/data/quizPaises.json`, `src/extras/Extras.tsx`, `src/extras/organizacoes.test.ts`, `src/i18n/*.ts` (19 idiomas), `DATA_SOURCES.md`.
- **Verificação:** os membros vêm da Wikidata, e um teste novo confere o total de cada lista: OTAN 32, ASEAN 11, Liga Árabe 22, União Africana 54 e Commonwealth 56. Os outros dados dos países não mudaram. O quiz foi jogado no navegador em 360 px, em português. Todas as etapas do `npm run check` passaram (337 testes). Os nomes nos outros idiomas não foram vistos na tela; em hauçá e iorubá, três ficaram em inglês.
- **Commit:** "Oito organizações no quiz de organizações".

### Rodada 139 — Pratos e animais sem opção equivalente à certa
- **O que mudou:**
  - Nos quizzes "Prato típico por país" e "Animal símbolo por país", o mesmo prato ou animal com outro nome não aparece mais como opção errada. Exemplos: Plov e Pilaf, Ugali e Nshima, Camelo e Dromedário, Águia e Águia-real, Torogoz e Udu.
  - No de pratos, as opções erradas vêm de países de outras regiões. Cuscuz, por exemplo, também se come no Egito, e não pode ser a opção "errada" para ele.
  - "Lémure-de-cauda-anelada" virou "Lêmure-de-cauda-anelada", como se escreve no Brasil.
- **Por quê:** quem escolhia "Pilaf" para um país do Plov era marcado como errado sem merecer.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `src/data/lote3.json`, `src/data/simbolosPaises.json`, `data/fontes/simbolos-revisao.json`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em 360 px, sem texto cortado. Um teste novo confere as opções. Todas as etapas do `npm run check` passaram (338 testes). A lista de nomes equivalentes foi escrita por mim e só serve para evitar opções injustas.
- **Commit:** "Pratos e animais sem opção equivalente à certa".

### Rodada 140 — Kilimanjaro, canais e ferrovias
- **O que mudou:**
  - A montanha mais alta da Tanzânia e da África agora aparece como "Kilimanjaro". Antes aparecia "Kibo", que é o nome do cume.
  - A Austrália saiu do quiz de montanha mais alta. A fonte dá o Pico Mawson, numa ilha distante, e quem conhece o Kosciuszko acharia a pergunta errada.
  - Em canais, ferrovias, estreitos e pontos turísticos famosos, cada rodada tem no máximo dois do mesmo país, como já era nos vulcões. Quase metade dos canais é da França, e chutar "França" funcionava.
  - 14 ferrovias ganharam nome brasileiro, como "Ferrovia de Jungfrau" no lugar de "Caminho de Ferro do Jungfrau" e "Ferrovia Moscou–São Petersburgo" no lugar do nome em inglês.
- **Por quê:** respostas pouco conhecidas ou repetidas demais deixavam os quizzes injustos ou fáceis.
- **O que ficou de fora:** "Mountain of Smoke" (Bahrein) e alguns nomes de canais e ferrovias, como "Tōhoku Shinkansen", continuam como na fonte.
- **Arquivos:** `scripts/dados/build-lote3.mjs`, `build-nomes-picos.mjs` e `build-nomes-vias.mjs`, `data/fontes/wikidata-lote3/nomes-picos.json`, `src/data/lote3.json`, `nomesPicos.json` e `nomesVias.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz (montanha mais alta, ponto mais alto, canais e ferrovias) foi jogada no navegador em 360 px, sem texto cortado. Dois testes novos conferem o limite por país e o Kilimanjaro. Todas as etapas do `npm run check` passaram (340 testes). Os nomes brasileiros das ferrovias foram traduzidos por mim e pedem revisão.
- **Commit:** "Kilimanjaro, canais e ferrovias".

### Rodada 141 — Mais pontos turísticos e sítios do Patrimônio Mundial
- **O que mudou:**
  - "Ponto turístico famoso por país" passou de 20 para 59 lugares, como Portão de Brandemburgo, Burj Khalifa, Moais e Montanha da Mesa.
  - "Patrimônio Mundial por país" passou de 20 para 80 sítios, como Persépolis, Timbuktu, Baía de Ha Long e Delta do Okavango.
  - No Parque Nacional do Iguaçu, a Argentina nunca aparece como opção errada, porque tem um parque de mesmo nome do outro lado das cataratas.
- **Por quê:** com 20 lugares e 10 perguntas por rodada, os dois quizzes se repetiam já na segunda partida.
- **O que ficou de fora:** lugares divididos entre países ou em território disputado (Cataratas Vitória, Muro das Lamentações) e sítios que a Wikidata não confirmou como Patrimônio Mundial.
- **Arquivos:** `scripts/dados/build-lote3-memoria.mjs` e `build-nomes-vias.mjs`, `data/fontes/wikidata-lote3/nomes-vias.json`, `src/data/lote3Memoria.json` e `nomesVias.json`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** o país de cada lugar novo, e a condição de Patrimônio Mundial de cada sítio novo, foram conferidos na Wikidata. Uma rodada de cada quiz foi jogada no navegador em 360 px, em português, sem texto cortado. Todas as etapas do `npm run check` passaram (341 testes). A escolha dos lugares e os nomes em português são meus e pedem revisão.
- **Commit:** "Mais pontos turísticos e sítios do Patrimônio Mundial".

### Rodada 142 — Esportes, instrumentos e danças
- **O que mudou:**
  - "Esporte nacional" passou de 12 para 24 países, "Instrumento típico" de 12 para 35 e "Dança típica" de 7 para 35.
  - Os nomes aparecem no idioma do app quando a Wikidata tem o nome; sem ele, aparecem em inglês. Antes ficavam sempre em português.
  - Nas Filipinas, a resposta certa agora é Arnis, o esporte nacional por lei. Antes era Sepak takraw, que passou para a Malásia.
  - A Índia saiu do quiz de esportes, porque não tem esporte nacional oficial. "Sapateado irlandês" saiu das danças, porque o nome já dizia o país.
  - Uma opção que também combina com o país não aparece mais como errada. Exemplo: Cueca não aparece para a Argentina.
- **Por quê:** as danças tinham só 7 perguntas, havia uma resposta errada, e quem joga em outro idioma via nomes em português.
- **Arquivos:** `scripts/dados/build-lote3-memoria.mjs` e `build-nomes-vias.mjs`, `data/fontes/wikidata-lote3/nomes-vias.json`, `src/data/lote3Memoria.json` e `nomesVias.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em 360 px, em português, sem texto cortado. Um teste novo confere os três quizzes nos 19 idiomas. Todas as etapas do `npm run check` passaram (342 testes). A ligação de cada item com o país vem do meu conhecimento (exceção autorizada) e pede revisão.
- **Commit:** "Esportes, instrumentos e danças: mais países e nomes traduzidos".

### Rodada 143 — Nomes antigos, fronteiras e países extintos
- **O que mudou:**
  - "Nome antigo de país" e "Países que mudaram de nome" passaram para 24 nomes (eram 13 e 14) e usam a mesma lista. Suazilândia e Macedônia saíram, para as duas listas ficarem iguais.
  - "País que surgiu de outro" passou de 9 para 23 países, com no máximo três da mesma origem em cada rodada. O Sudão do Sul não é perguntado, porque o nome já dá a resposta.
  - "Países que deixaram de existir" passou de 7 para 13. O Zaire saiu, porque o país só mudou de nome.
  - Tudo aparece no idioma do app, ou em inglês quando falta tradução. Antes ficava em português.
  - Os títulos perderam "(últimos 50 anos)" e "(após 1990)" nos 19 idiomas, porque não batiam com as listas: Pérsia virou Irã em 1935.
- **Por quê:** listas curtas, nomes sem tradução e títulos com informação errada.
- **O que ficou de fora:** as moedas antigas continuam com 4 perguntas e em português.
- **Arquivos:** `scripts/dados/build-lote3-memoria.mjs` e `build-nomes-vias.mjs`, `data/fontes/wikidata-lote3/nomes-vias.json`, `src/data/lote3Memoria.json` e `nomesVias.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `src/i18n/*.ts` (19), `DATA_SOURCES.md`.
- **Verificação:** uma rodada dos quatro quizzes foi jogada no navegador em 360 px, em português, sem texto cortado. Um teste novo confere os quatro nos 19 idiomas. Todas as etapas do `npm run check` passaram (343 testes). As listas vêm do meu conhecimento (exceção autorizada) e pedem revisão, assim como as traduções de Ceilão, Birmânia, Sião, Pérsia e Daomé.
- **Commit:** "Nomes antigos, fronteiras e países extintos: listas maiores e traduzidas".

### Rodada 144 — Moedas antigas
- **O que mudou:**
  - O quiz passou de 4 para 25 países, como Marco (Alemanha), Peseta (Espanha), Sucre (Equador) e Cruzeiro real (Brasil).
  - A pergunta agora é "qual era a moeda antes da atual?". Antes, falava da mudança de nome do país, e só 4 países cabiam nela. A pergunta e o título mudaram nos 19 idiomas.
  - Os nomes são curtos ("Lira", não "Lira italiana"), para não entregar o país, e estão traduzidos onde o nome muda.
  - Dólar rodesiano, Rúpia do Ceilão e Libra da Costa do Ouro saíram, porque não respondem à pergunta nova.
- **Por quê:** com 4 perguntas e as mesmas 4 opções, o quiz se resolvia por eliminação.
- **Arquivos:** `scripts/dados/build-lote3-memoria.mjs` e `build-nomes-vias.mjs`, `src/data/lote3Memoria.json` e `nomesVias.json`, `src/i18n/*.ts` (19), `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada foi jogada no navegador em 360 px, em português, sem texto cortado. O teste dos quizzes históricos agora cobre este também, nos 19 idiomas. Todas as etapas do `npm run check` passaram (343 testes). A lista e as traduções vêm do meu conhecimento (exceção autorizada) e pedem revisão.
- **Commit:** "Quiz de moedas antigas com 25 países".

### Rodada 145 — Pratos e animais símbolo traduzidos
- **O que mudou:**
  - Os quizzes "Prato típico por país" e "Animal símbolo por país" mostravam as opções em português em todos os idiomas. Agora usam o nome no idioma do app.
  - A ficha do país no modo de estudo usa os mesmos nomes.
  - Uma pergunta não aparece se o nome traduzido entregar o país.
  - Em inglês, o javali aparecia como "Pig". Agora é "Wild boar" ("Jabalí" em espanhol).
- **Por quê:** o resto do jogo é traduzido, e quem joga em outro idioma não entendia as opções.
- **O que ficou de fora:** onde a Wikidata não traz um nome comum, aparece o nome em inglês. São 377 nomes no total: francês, alemão e polonês têm uns 170 traduzidos, italiano 76, romeno 65, suaíli 44, hauçá 28, iorubá 22 e filipino 6. Parte dos que faltam são pratos com o mesmo nome em todo lugar, como "Sushi".
- **Arquivos:** `scripts/dados/build-nomes-simbolos.mjs` (novo), `data/fontes/wikidata-simbolos.json` (novo), `src/data/nomesSimbolos.json` (novo), `src/extras/Extras.tsx`, `src/estudo/Estudo.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em 360 px, em alemão, sem texto cortado. Um teste novo confere os dois nos 19 idiomas. Todas as etapas do `npm run check` passaram (345 testes). A ficha do país não foi aberta na tela.
- **Commit:** "Pratos e animais símbolo traduzidos".

### Rodada 146 — Pratos e animais símbolo corrigidos
- **O que mudou no prato principal, usado no quiz:**
  - Eram de outro país ou não combinavam: Lituânia (Cepelinai), Guiné (arroz com molho de folhas), Mali (Maafe), Guiné Equatorial (frango com molho de amendoim), Burundi (Ibiharage), Ilhas Salomão (pudim de mandioca), Antígua e Barbuda (Fungie com pepperpot), Lesoto (Papa de milho).
  - Era um animal, e não um prato: Dominica, que mostrava uma rã ameaçada (agora Callaloo), e Ilhas Marshall, que mostrava um peixe (agora Bwiro).
  - Trocados por um mais característico: Nepal (Dal bhat), Líbia (Bazin), Tajiquistão (Qurutob), Islândia (Hákarl), Irlanda (ensopado irlandês), Letônia (ervilhas cinzentas com bacon), Gâmbia (Domoda), Bahrein, Catar e Kuwait (Machboos).
- **Na ficha do país:** o segundo prato da Rússia era o frango à Kiev, da Ucrânia. Agora é Pelmeni.
- **Animais:** Dinamarca (cisne-branco), Papua-Nova Guiné (ave-do-paraíso) e Áustria (águia). A "águia-preta" da Áustria era traduzida como uma águia da Malásia.
- **Por quê:** o quiz ensinava respostas erradas.
- **Arquivos:** `data/fontes/simbolos-revisao.json`, `data/fontes/wikidata-simbolos.json`, `scripts/dados/build-nomes-simbolos.mjs`, `src/data/simbolosPaises.json`, `lote3.json` e `nomesSimbolos.json`, `src/extras/Extras.tsx`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em 360 px, em português, e a ficha da Dinamarca foi aberta. Todas as etapas do `npm run check` passaram (345 testes). As trocas vêm do meu conhecimento (exceção autorizada) e pedem revisão, principalmente Guiné Equatorial, Ilhas Salomão e Ilhas Marshall.
- **Commit:** "Pratos e animais símbolo corrigidos em 24 países".

### Rodada 147 — Nomes dos vulcões no idioma do app
- **O que mudou:** os dois quizzes de vulcões mostravam o nome em inglês em todos os idiomas. Agora 172 dos 396 vulcões têm nome próprio em pelo menos um idioma, como Vesúvio, Krakatoa e Teide em português, e Ätna em alemão. Os outros têm o mesmo nome em todo lugar ou não têm tradução na fonte.
- **Por quê:** quem joga em português conhece "Vesúvio", não "Vesuvius".
- **O que ficou de fora:**
  - Nomes muito diferentes do original, que costumam ser de uma cratera ou apelido local, e nomes que falam da ilha ou do lago.
  - Em todos os idiomas, St. Helens, Fuego, Kerinci e Koryaksky ficam com o nome original: os dois primeiros se confundiam com outro lugar em português, e os dois últimos tinham erro de grafia em português na fonte.
- **Arquivos:** `scripts/dados/build-nomes-vulcoes.mjs` (novo), `data/fontes/wikidata-nomes-vulcoes.json` (novo), `src/data/nomesVulcoes.json` (novo), `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** uma rodada de cada quiz foi jogada no navegador em 360 px, em português, sem texto cortado. Um teste novo confere os nomes em português, húngaro e alemão. Todas as etapas do `npm run check` passaram (347 testes). Os outros idiomas não foram vistos na tela.
- **Commit:** "Nomes dos vulcões no idioma do app".

### Rodada 148 — Mares, montanhas e relevo em mais 8 idiomas
- **O que mudou:** nos quizzes de mares, montanhas, desertos, lagos, cordilheiras, penínsulas, golfos e ilhas (Caribe, Pacífico e Indonésia), os nomes saíam em inglês em romeno, tcheco, suaíli, hauçá, iorubá, azeri, uzbeque e filipino. Agora usam o nome no idioma, onde a Wikidata tem. Alguns nomes que faltavam nos outros idiomas também entraram.
- **Quanto foi coberto:** dos 48 mares e oceanos, têm nome próprio 48 em tcheco, suaíli e azeri, 47 em romeno, 45 em uzbeque, 15 em iorubá, 8 em hauçá e nenhum em filipino. No relevo a cobertura é menor: das 71 montanhas, por exemplo, 58 em tcheco, 44 em romeno e 21 em suaíli.
- **Por quê:** quem joga nesses idiomas via a pergunta traduzida e as respostas em inglês.
- **O que ficou de fora:** onde não há nome na fonte, continua o inglês. Em uzbeque, a Wikidata dá ao Mediterrâneo o mesmo nome do Mar Branco, então o Mediterrâneo fica em inglês.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `data/fontes/wikidata-relevo.json` (novo), `src/data/fisica.json`, `src/data/lugares.json`, `src/extras/rodadas.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** comparei os dados antes e depois: nenhum nome que já existia e nenhuma forma no mapa mudou. Uma rodada de mares, uma de penínsulas e uma de montanhas foram jogadas no navegador em 360 px, em tcheco, sem texto cortado. Um teste novo confere três nomes e que não há dois lugares diferentes com o mesmo nome num quiz. Todas as etapas do `npm run check` passaram (348 testes).
- **Commit:** "Mares, montanhas e relevo em mais 8 idiomas".

### Rodada 149 — Contagem de idiomas oficiais corrigida
- **O que mudou:**
  - Noruega: o jogo contava as duas formas escritas do norueguês como dois idiomas. Agora conta norueguês e sami, então "tem dois idiomas oficiais?" é "sim".
  - Jamaica: o patoá contava como oficial. O país saiu da pergunta de dois idiomas.
  - Etiópia e Lesoto, que reconheceram outros idiomas há pouco tempo, e Peru, Colômbia, Venezuela, Equador, México e Nicarágua, que reconhecem línguas indígenas em parte do território, saíram das perguntas em que a contagem é discutível.
- **Por quê:** o quiz marcava como erradas respostas certas ou discutíveis.
- **O que ficou como estava:** "mais de três idiomas oficiais" continua com só 5 países de resposta "sim" (África do Sul, Zimbábue, Suíça, Bolívia e Singapura), então eles se repetem muito.
- **Arquivos:** `scripts/dados/build-paises-idiomas.mjs`, `src/data/paisesIdiomas.json`, `src/extras/lugares.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** listei as respostas desses países em 150 rodadas de cada quiz. Os dois quizzes de contagem foram jogados no navegador em 360 px, em português. Todas as etapas do `npm run check` passaram (348 testes). O motivo de tirar cada país vem do meu conhecimento e pede revisão.
- **Commit:** "Contagem de idiomas oficiais corrigida".

### Rodada 150 — Religião com maioria folgada e pergunta do mar mais clara
- **O que mudou:**
  - "Religião majoritária": a Bósnia (52,3% e 45,2%) e os Países Baixos (50,6% e 42,1%) saíram. Agora só entra país em que a primeira religião tem mais de 50% e pelo menos 10 pontos de vantagem sobre a segunda. Ficaram 187 países.
  - "Países sem saída para o mar" em suaíli, hauçá e iorubá: a pergunta era "X não tem mar?", e não dava para saber o que "sim" queria dizer. Agora é "X é um país sem mar?".
- **Por quê:** os dados de religião são de 2010, e onde a diferença era pequena a resposta pode ter mudado.
- **O que conferi e estava certo:** as respostas de todos os países em "sem saída para o mar".
- **Arquivos:** `scripts/dados/build-religiao-majoritaria.mjs`, `src/data/religiaoMajoritaria.json`, `src/extras/religiao.test.ts`, `src/i18n/sw.ts`, `src/i18n/ha.ts`, `src/i18n/yo.ts`, `DATA_SOURCES.md`.
- **Verificação:** só esses dois países saíram dos dados. Joguei 5 perguntas em suaíli no navegador, em 360 px; hauçá e iorubá não foram vistos na tela. As três frases são tradução minha e pedem revisão de um falante. Todas as etapas do `npm run check` passaram (348 testes).
- **Commit:** "Religião com maioria folgada e pergunta do mar mais clara".

### Rodada 151 — Quiz de moedas sem entregar o país
- **O que mudou:** a resposta trazia o gentílico ("Moçambique: Metical moçambicano"), e dava para acertar sem saber. Agora a moeda de um país só aparece sem ele: "Metical", "Iene", "Peso", "Libra". Moeda de vários países continua com o nome inteiro: "Dólar americano", "Franco CFA de BEAC", "Dólar do Caribe Oriental".
- **Mais países:** Brasil, Chile, China, México e muitos outros estavam fora porque o nome completo entregava a resposta. Em português, o quiz agora pergunta sobre 181 países.
- **Opções erradas:** nenhuma é do mesmo tipo da certa. Quando a resposta é "Dólar", não aparece "Dólar australiano" ao lado.
- **O que ficou de fora:** azeri, uzbeque, hauçá e iorubá continuam com o nome completo, porque nesses idiomas a palavra muda de forma sem o país.
- **O que conferi e estava certo:** os membros de União Europeia, OTAN, OPEP, Mercosul, ASEAN, Liga Árabe, União Africana e Commonwealth. Os Emirados Árabes não estão na OPEP porque a fonte registra a saída em 1º de maio de 2026.
- **Arquivos:** `scripts/dados/build-moedas-curtas.mjs` (novo), `src/data/moedasCurtas.json` (novo), `src/extras/Extras.tsx`, `src/extras/entrega.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** listei os nomes cortados nos 15 idiomas e as respostas de 300 rodadas em português, alemão, sueco e hauçá. Joguei uma rodada em português no navegador, em 360 px, sem texto cortado. Todas as etapas do `npm run check` passaram (350 testes).
- **Commit:** "Quiz de moedas sem entregar o país".

### Rodada 152 — Quiz de idiomas sem entregar o país
- **O que mudou:** perguntas como "Japão: japonês", "Letônia: letão" e "Uzbequistão: uzbeque" saíram do quiz "Idiomas". O app já barrava "Polônia: polonês", mas só quando as primeiras letras eram iguais no idioma da tela. Agora compara também com o nome do país e o gentílico em inglês, e a regra funciona igual nos 19 idiomas.
- **Moedas:** a mesma regra vale em azeri, uzbeque, hauçá e iorubá, que mostram o nome completo da moeda. Neles o quiz ficou com cerca de 57 países e 7 ou 8 respostas diferentes.
- **Por quê:** dava para acertar só pela semelhança. Em suaíli era pior: o quiz tinha 188 países, quase todos com a resposta à vista, por causa do prefixo "Ki-".
- **Quanto ficou:** de 141 a 143 países em cada idioma. Em português eram 154, agora são 142.
- **O que ainda passa:** nomes muito curtos em alguns idiomas, como o do Laos em suaíli.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/entrega.test.ts`.
- **Verificação:** contei países e opções em 120 rodadas em cada um dos 19 idiomas; todas as perguntas têm 4 opções. Joguei uma rodada em português no navegador, em 360 px, sem texto cortado. Um teste novo cobre português, suaíli e iorubá. Todas as etapas do `npm run check` passaram (351 testes).
- **Commit:** "Quiz de idiomas sem entregar o país".

### Rodada 153 — Mares, montanhas e lagos com nomes do Brasil
- **O que mudou:**
  - "Mar das Caraíbas" virou "Mar do Caribe"; "Mar da Gronelândia", "Mar da Groenlândia"; "Deserto do Sara", "Deserto do Saara"; "Himalaias", "Himalaia"; "Corno de África", "Chifre da África"; "Andes", "Cordilheira dos Andes"; "Arábia", "Península Arábica"; "Monte Quénia", "Monte Quênia".
  - Mais de 80 lagos apareciam sem a palavra que diz o que são ("dos Bosques", "Eduardo", "Superior"). Agora é "Lago dos Bosques", "Lago Eduardo", "Lago Superior".
- **Por quê:** o português da Natural Earth é o de Portugal, e o app é em português do Brasil.
- **O que ficou de fora:** onde a Wikidata não tem rótulo brasileiro, o nome continua o mesmo ("Mar das Laquedivas", "Albufeira de Smallwood"). Ficaram como estavam, por escolha minha: Lago Nicarágua (a Wikidata diz "Cocibolca"), Tarawa, Península da Crimeia e Montanhas Altai.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `scripts/dados/build-nomes-picos.mjs`, `data/fontes/wikidata-relevo.json`, `src/data/lugares.json`, `src/data/fisica.json`, `src/data/nomesPicos.json`, `src/extras/rodadas.test.ts`, `src/extras/picos.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** comparei os dados antes e depois: só o nome em português mudou, sem mexer nas formas nem nos outros idiomas. Joguei uma rodada de mares e uma de lagos no navegador, em 360 px, sem texto cortado. Todas as etapas do `npm run check` passaram (352 testes).
- **Commit:** "Mares, montanhas e lagos com nomes do Brasil".

### Rodada 154 — Lagos desenhados como água nos mapas
- **O que mudou:** nos quizzes que destacam um lugar no mapa (lagos, rios, montanhas, desertos, mares, ilhas e outros), os lagos conhecidos agora aparecem em azul, como o mar.
- **Por quê:** o contorno dos países cobre os lagos. No mapa do Lago Erie, os outros Grandes Lagos apareciam como terra, e faltava a melhor referência para reconhecer o lugar.
- **Limite:** são os 147 lagos que o quiz já usa (Natural Earth); lagos menores continuam sem aparecer.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** vi o mapa do Lago Michigan e o do Rio St. Clair no navegador, em 360 px; os outros quizzes usam o mesmo mapa, mas não foram abertos. O toque na resposta levou de 1 a 16 ms no computador; não medi em celular. Todas as etapas do `npm run check` passaram (352 testes). Depois tirei uma classe sem uso e repeti lint, testes dos quizzes e build.
- **Commit:** "Lagos desenhados como água nos mapas".

### Rodada 155 — Rios com "Rio" no nome e lagos com "Lago" em espanhol
- **O que mudou:** em português, "Congo", "Ucayali" e "Uele" viraram "Rio Congo", "Rio Ucayali" e "Rio Uele", e "Rio Mississípi" virou "Rio Mississippi". Em espanhol, todos os rios levam "Río" e 114 lagos ganharam "Lago". Nomes de pontos turísticos que começavam com letra minúscula foram corrigidos, e "Auschwitz" virou "Auschwitz-Birkenau".
- **Por quê:** as opções misturavam nomes com e sem a palavra, e "Congo" ou "Níger" sozinho parecia o país.
- **O que ficou de fora:** represas, lagunas e nomes chineses com "Hu" seguem como na fonte em espanhol. "Kaliningradskiy Zaliv" continua em russo.
- **Arquivos:** `scripts/dados/build-nomes-lugares.mjs`, `scripts/dados/build-lugares.mjs`, `src/data/nomesLugares.json`, `src/data/lugares.json`, `src/extras/nomesLugares.test.ts`.
- **Verificação:** comparei os dados antes e depois: os outros idiomas não mudaram. Joguei uma rodada de rios em português e uma de lagos em espanhol, em 360 px. Todas as etapas do `npm run check` passaram (353 testes, um novo).
- **Commit:** "Rios e lagos com nome completo em português e espanhol".

### Rodada 156 — Quiz de lagos só com lagos conhecidos
- **O que mudou:** o quiz passou de 147 para 89 lagos. Só entra o lago com artigo em 30 ou mais Wikipédias. Os outros 58 continuam desenhados como água no mapa.
- **Por quê:** apareciam nomes que quase ninguém conhece ("Lago Yarroto Pervoye", "Lago Neyto", "Lago Scott") e lagunas com nome errado ("Lago Madre").
- **Exceções:** o Lago Eyre fica, porque o código dele na fonte é só o da metade norte, com 2 artigos. A represa de Kakhovka sai, porque a barragem se rompeu em 2023 (conhecimento do modelo).
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `data/fontes/wikidata-fama-lagos.json`, `src/data/lugares.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts`.
- **Verificação:** comparei os dados antes e depois: só entrou a marca de lago raro. Joguei uma rodada inteira em português, em 360 px. Todas as etapas do `npm run check` passaram (354 testes, um novo).
- **Commit:** "Quiz de lagos só com lagos conhecidos".

### Rodada 157 — Opções erradas dos lagos e ilhas vêm dos vizinhos
- **O que mudou:** nos quizzes de lagos, ilhas do Pacífico e ilhas da Indonésia, os lugares mais próximos agora podem aparecer como opção errada.
- **Por quê:** o app descartava os vizinhos a menos de uns 950 km, para evitar lugares que se sobrepõem. No Lago Alberto, isso tirava Vitória, Eduardo e Kivu, e sobravam lagos da Ásia, fáceis de descartar.
- **O que ficou de fora:** golfos e baías seguem com a regra antiga, porque uma baía pode ser parte de outra (James e Hudson).
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/lugares.test.ts`.
- **Verificação:** medi que nenhum lago ou ilha desses quizzes se sobrepõe a outro. Joguei uma rodada de cada um dos três, em português, em 360 px. O teste novo falha no código antigo. Todas as etapas do `npm run check` passaram (355 testes).
- **Notado para depois:** no quiz do Pacífico, o mapa de uma ilha isolada (Ua Pou) mostra só mar, sem nenhuma referência.
- **Commit:** "Opções erradas dos lagos e ilhas vêm dos vizinhos".

### Rodada 158 — Mapa do Pacífico com terra em volta
- **O que mudou:** no quiz de ilhas do Pacífico, o mapa agora abre até aparecer terra conhecida, como Austrália, Ásia, Nova Zelândia ou América.
- **Por quê:** o mapa ficava tão perto que, em ilhas isoladas, só se via mar e um círculo. Não havia como responder sem chutar.
- **Correção da rodada 157:** no Pacífico, voltei a tirar das opções as ilhas a menos de uns 950 km da certa. No mapa aberto, elas ficam quase no mesmo ponto. Lagos e ilhas da Indonésia seguem com os vizinhos.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** medi que as 46 ilhas têm terra grande no mapa. Vi três delas na tela, em 360 px. Todas as etapas do `npm run check` passaram (355 testes); não há teste automático para a escala do mapa.
- **Commit:** "Mapa do Pacífico com terra em volta".

### Rodada 159 — Cordilheiras, penínsulas e ilhas do Pacífico só com lugares conhecidos
- **O que mudou:** a medida dos lagos (artigo em 30 ou mais Wikipédias) passou a valer aqui também. Cordilheiras: de 222 para 115. Penínsulas: de 68 para 35. Ilhas do Pacífico: de 46 para 28. O título "Cordilheiras (todas)" virou "Cordilheiras" nos 19 idiomas.
- **Nomes corrigidos:** os Apeninos usavam, fora do português, o nome só do trecho da Ligúria. Em inglês, foram corrigidas as Montanhas Grampian, a Serra do Espinhaço, a Serra da Mantiqueira e as Montanhas de Hoggar.
- **Por quê:** apareciam nomes que quase ninguém conhece ("Cordilheira Yam-Alin'", "Península de Taygonos").
- **Exceções:** 13 lugares conhecidos ficam mesmo sem o número, porque a fonte os liga ao código errado ou a nenhum. A escolha é minha e fica para revisão.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `data/fontes/wikidata-fama.json` (antes `wikidata-fama-lagos.json`), `data/fontes/wikidata-relevo.json`, `src/data/lugares.json`, `src/data/fisica.json`, `src/extras/lugares.test.ts`, `src/i18n/*.ts`.
- **Verificação:** joguei uma rodada de penínsulas e uma de cordilheiras em português, em 360 px. Todas as etapas do `npm run check` passaram (356 testes). Depois mudei só o título e repeti lint, testes e build; o título novo não foi visto na tela.
- **Commit:** "Cordilheiras, penínsulas e ilhas do Pacífico só com lugares conhecidos".

### Rodada 160 — Desertos e principais cordilheiras só com lugares conhecidos; versão 0.93.0
- **O que mudou:** o critério de 30 Wikipédias vale também para os desertos (de 33 para 24) e as principais cordilheiras (de 71 para 55). A versão do app subiu para 0.93.0, com as melhorias das rodadas do branch.
- **Por quê:** apareciam nomes como "Sarïr Kalanshiyu ar Ramli al Kabi" e "‘Erg Chech". A versão nova é a do APK e do exe pedidos a cada 10 rodadas.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `src/data/fisica.json`, `src/extras/lugares.test.ts`, `package.json`, `package-lock.json`, `android/app/build.gradle`, `README.md`.
- **Verificação:** joguei uma rodada de cada quiz em português, em 360 px. Todas as etapas do `npm run check` passaram (356 testes). O APK e o exe são gerados depois deste commit.
- **Publicação:** nada foi enviado ao GitHub. O APK abre o site publicado, que continua na 0.92.0.
- **Commit:** "Desertos e principais cordilheiras só com lugares conhecidos (0.93.0)".

**Entrega da rodada 160 — APK e exe 0.93.0**
- **Correção:** `npm run dist` falhava, porque o `package.json` apontava para `scripts/dados/build-electron.mjs`. O arquivo tinha ido para `scripts/release/` numa reorganização antiga.
- **Exe:** `release/PeTerra-0.93.0-portable.exe` (143 MB). Abri o app empacotado (`win-unpacked`) num perfil separado, criei um usuário e entrei no quiz de desertos.
- **APK:** `PeTerra-0.93.0.apk`, versionCode 122, com o certificado igual ao de `assetlinks.json`. Não foi instalado em celular.
- **Commit:** "Caminho do script do exe corrigido".

### Rodada 161 — Quizzes de vulcões só com vulcões conhecidos
- **O que mudou:** os dois quizzes de vulcões perguntam só os que têm artigo em 20 ou mais Wikipédias: 211 de 396, sendo 44 ativos. O título "Vulcões (todos)" virou "Vulcões" nos 19 idiomas.
- **Por quê:** apareciam vulcões que quase ninguém conhece, como "Ayelu" e "Traitor's Head".
- **Por que 20 e não 30:** com o corte dos lagos sobrariam só 29 vulcões ativos.
- **O que ficou de fora:** os pouco conhecidos continuam no arquivo, para evitar opção errada que tenha um vulcão de mesmo nome. As ilhas gregas também têm nomes obscuros, mas não têm código da Wikidata.
- **Arquivos:** `scripts/dados/build-nomes-vulcoes.mjs`, `data/fontes/wikidata-fama.json`, `src/data/vulcoes.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, `src/i18n/*.ts`.
- **Verificação:** joguei uma rodada de cada quiz em português, em 360 px. Todas as etapas do `npm run check` passaram (357 testes, um novo). Depois mudei só o título e repeti lint, testes e build; o título novo não foi visto na tela.
- **Commit:** "Quizzes de vulcões só com vulcões conhecidos".

### Rodada 162 — Ilhas gregas famosas
- **O que mudou:** o quiz de ilhas gregas passou de 14 para 35 ilhas, agora as conhecidas: Creta, Rodes, Corfu, Santorini, Míconos, Samos. Os nomes têm tradução nos idiomas em que a fonte traz. O mapa abre três vezes mais perto, e dá para reconhecer a ilha pela posição no Egeu.
- **Por quê:** a lista antiga tinha ilhotas como "Prote" e "Dia" e não tinha Corfu nem Santorini. O mapa mostrava da Itália ao Iraque, com a ilha do tamanho de um ponto.
- **O que ficou de fora:** Delos e Kastellorizo são conhecidas, mas não têm contorno na Natural Earth.
- **Arquivos:** `scripts/dados/build-ilhas-gregas.mjs`, `data/fontes/wikidata-ilhas-gregas.json`, `src/data/ilhasGregas.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts`, `src/extras/entrega.test.ts`.
- **Verificação:** joguei duas rodadas em português, em 360 px, e vi 10 mapas com a escala nova. Outros idiomas não foram vistos na tela. Todas as etapas do `npm run check` passaram (358 testes, um novo). Antes disso falhou um teste de idiomas que dependia de sorteio; o jogo estava certo, e corrigi o teste.
- **Commit:** "Quiz de ilhas gregas com as ilhas famosas e mapa mais perto".

### Rodada 163 — Canais conhecidos, e o Canadá de volta
- **O que mudou:** o quiz de canais artificiais tem agora 44 canais conhecidos. Saíram 30, quase todos regionais e a maioria francesa. Entraram 19, como o Grande Canal de Veneza, o Canal Alberto e o Canal Welland. O Canadá voltou a aparecer no quiz.
- **Por quê:** a seleção antiga só aceitava nomes começando com "Canal ". Por isso trazia muitos canais franceses pequenos e deixava de fora canais conhecidos que a fonte traz em inglês.
- **Erro achado no caminho:** a regra que evita perguntas com o país no nome confundia "Canal" com "Canadá". Nenhum canal do Canadá era perguntado.
- **O que ficou de fora:** o Canal da Crimeia do Norte, por estar em território em disputa. O Canal de Augustów, que cruza a fronteira, tem a Bielorrússia como resposta; a Polônia nunca aparece como opção errada.
- **Arquivos:** `scripts/dados/build-lote3.mjs`, `scripts/dados/build-nomes-vias.mjs`, `scripts/dados/nome-wikidata.mjs`, `data/fontes/wikidata-lote3/nomes-vias.json`, `src/data/lote3.json`, `src/data/nomesVias.json`, `src/extras/entrega.ts`, `src/extras/Extras.tsx` e testes.
- **Verificação:** joguei cinco rodadas em português, em 360 px. Outros idiomas não foram vistos na tela. Todas as etapas do `npm run check` passaram (358 testes).
- **Commit:** "Quiz de canais só com canais conhecidos, e o Canadá de volta".

### Rodada 164 — Nomes comuns de países em inglês e espanhol
- **O que mudou:** quem joga em inglês agora vê "Syria", "Laos", "Russia" e "Taiwan" no lugar de "Syrian Arab Republic", "Lao People's Democratic Republic", "Russian Federation" e "Taiwan, Province of China". Em espanhol, "Corea del Sur" e "Ciudad del Vaticano" no lugar de "República de Corea" e "Santa Sede". São 14 países em inglês e 12 em espanhol. No modo digitar valem o nome comum e o oficial.
- **Por quê:** os nomes oficiais eram longos e confusos. Em inglês, digitar "Syria" ou "Laos" não estava entre as respostas aceitas.
- **Também corrigido:** a Estátua da Liberdade sumia do quiz em italiano e holandês, porque "Statua" começa como "Stati Uniti". E o árabe da Síria, que nunca era perguntado, voltou.
- **O que ficou de fora:** "United States of America" e "State of Palestine" continuam como estavam.
- **Arquivos:** `scripts/dados/build-nomes-paises.mjs`, `src/data/nomesPaisesCldr.json`, `src/data/nomesAceitos.json`, `src/data/nomesPaises.ts`, `src/data/aliases.ts`, `src/extras/entrega.ts` e testes.
- **Verificação:** joguei 12 rodadas do quiz de vizinhos em cada um dos dois idiomas e conferi os nomes. O modo digitar foi conferido por teste automático, não na tela. Todas as etapas do `npm run check` passaram (359 testes, um novo).
- **Commit:** "Nomes comuns de países em inglês e espanhol".

### Rodada 165 — Ajuda, Buscar e Ajustes dentro do cabeçalho
- **O que mudou:** na tela inicial, os três botões do topo ficaram dentro do cabeçalho azul, cada um com o ícone e o nome juntos. O nome também é clicável agora. Em idiomas de palavras longas, o título desce uma linha para caber tudo.
- **Por quê:** no celular, o nome do botão de ajustes saía da borda ("Einstellungen", em alemão, ficava pela metade). No computador e no exe, os três nomes ficavam brancos sobre fundo claro, sem dar para ler.
- **Arquivos:** `src/App.tsx`, `src/index.css`.
- **Verificação:** medi os 19 idiomas em 320 e 360 px, e nenhum passa da borda. Vi a tela em português (320, 360 e 1280 px) e em alemão (360 px), e abri as três telas pelos botões. Todas as etapas do `npm run check` passaram (359 testes).
- **Commit:** "Ajuda, Buscar e Ajustes dentro do cabeçalho".

### Rodada 166 — Regiões do modo estudo no idioma do app
- **O que mudou:** os nomes de continentes e sub-regiões agora aparecem no idioma escolhido. Antes, "América", "África Setentrional", "Caribe", "América do Norte e Central" e outros saíam em português nos 18 outros idiomas.
- **Por quê:** quem joga em alemão via "América do Norte e Central · Länder" no meio da tela.
- **O que ficou de fora:** o quiz "América do Sul e Caribe" aparece como "Südamerika + Karibik", juntando dois nomes que o app já tinha, porque a fonte não traz esse grupo.
- **Erro meu, já corrigido:** gravei o script novo por cima de `build-nomes-regioes.mjs`, que já existia e cuida dos nomes de estados. Restaurei o original pelo git antes do commit, e o novo ficou com outro nome.
- **Arquivos:** `scripts/dados/build-regioes-estudo.mjs`, `src/data/nomesRegioes.json`, `src/data/nomesRegioes.ts`, `src/data/nomesRegioes.test.ts`, `src/App.tsx`, `src/estudo/Estudo.tsx`, `DATA_SOURCES.md`.
- **Verificação:** um teste novo confere os 18 idiomas. Na tela, vi os mapas e quatro continentes do modo estudo em alemão. Todas as etapas do `npm run check` passaram.
- **Commit:** "Regiões do modo estudo no idioma do app".

### Rodada 167 — Seta de voltar do Desafio diário no computador
- **O que mudou:** a seta de voltar do Desafio diário fica dentro do cabeçalho, e o cabeçalho tem a mesma largura das outras telas. O título continua no centro.
- **Por quê:** no computador e no exe, a seta aparecia solta no canto da janela, branca sobre fundo claro, quase invisível.
- **Arquivos:** `src/diario/Diario.tsx`, `src/diario/Diario.css`.
- **Verificação:** vi a tela em 1280 e 360 px em português, medi os títulos em alemão, inglês, francês e filipino em 360 px, e a seta volta para o início. Todas as etapas do `npm run check` passaram (361 testes).
- **Commit:** "Seta de voltar do Desafio diário dentro do cabeçalho".

### Rodada 168 — "Mais quizzes" em colunas no computador
- **O que mudou:** a lista de "Mais quizzes" aparece em três colunas no computador e em duas no tablet. O botão Jogar ficou com a mesma largura dos botões de modo. No celular, nada mudou.
- **Por quê:** os 68 quizzes ficavam numa coluna só, e era preciso rolar quase seis telas. A altura da página caiu de 4.143 para 1.753 px.
- **O que ficou de fora:** no mapa da Europa no computador, a barra da pergunta cobre o sul do continente. Fica para a próxima rodada.
- **Arquivos:** `src/extras/Extras.tsx`, `src/index.css`.
- **Verificação:** vi a lista em 1280, 768 e 360 px em português, sem nome cortado. Todas as etapas do `npm run check` passaram (361 testes).
- **Commit:** "Mais quizzes em colunas no computador".

### Rodada 169 — Sul da Europa visível ao abrir o mapa
- **O que mudou:** os mapas de continente abrem um pouco mais para cima. Na Europa, Malta, Creta e o sul da Grécia aparecem acima da barra com o nome do país.
- **Por quê:** o mapa era centrado na latitude média, mas a projeção achata o desenho perto do polo. O meio da latitude não é o meio do desenho, e tudo abria cerca de 46 px mais para baixo numa tela de computador.
- **O que não mudou:** o tamanho do desenho e a abertura até o polo, que você pediu.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** medi os seis mapas de "Mapas" em 1280 × 720, e nenhum abre com país escondido, fora territórios distantes, como a Guiana Francesa. Vi a Europa também em 360 × 780. Não conferi sub-regiões, estados e "Mais quizzes". Todas as etapas do `npm run check` passaram (361 testes).
- **Commit:** "Mapa de continente centrado no desenho".

### Rodada 170 — Mapa maior nos quizzes de tocar, e versão 0.94.0
- **O que mudou:** em "Membros da OPEP", "Membros da União Europeia", "Países com fronteira com a Alemanha" e parecidos, o mapa ficou maior no computador: de 640 para 780 px de largura numa tela de 1280 × 720, e 976 px numa tela grande. No celular, nada mudou. A versão subiu para 0.94.0, com APK e exe.
- **Por quê:** o mapa usava metade da tela, e país pequeno era difícil de clicar.
- **Conferido também:** os 16 mapas de continente e sub-região das Américas, Europa, África e Ásia, depois da correção da rodada 169. Só territórios distantes, como a Guiana Francesa, abrem fora da tela.
- **Arquivos:** `src/perguntas/Perguntas.css`, `package.json`, `package-lock.json`, `android/app/build.gradle`, `README.md`.
- **Verificação:** vi os mapas da OPEP e da União Europeia em 1280 × 720, medi o da União Europeia em 768 × 1024 e o da OPEP em 1920 × 1000, sem barra de rolagem. Todas as etapas do `npm run check` passaram (361 testes).
- **Commit:** "Mapa maior nos quizzes de tocar (0.94.0)".

### Rodada 171 — Mapa do modo estudo cabe na tela do computador
- **O que mudou:** o mapa de cada região do modo estudo tem, no computador, a altura que sobra embaixo do título e dos botões. Também ganhou um espaço até os botões, que antes encostavam nele, inclusive no celular.
- **Por quê:** o mapa era um quadrado de 976 px, maior que a tela. Em "Europa Meridional", os países estudados ficavam cortados embaixo, e era preciso rolar para ver.
- **O que ficou de fora:** na América do Norte, o extremo norte do Canadá abre cortado, como já acontecia. Dá para arrastar.
- **Arquivos:** `src/estudo/Estudo.css`.
- **Verificação:** medi as 22 regiões em 1280 × 720, vi três delas na tela e medi "Europa Meridional" em 360 × 780. Todas as etapas do `npm run check` passaram (361 testes).
- **Commit:** "Mapa do modo estudo cabe na tela do computador".

### Rodada 172 — Mapa mais perto dos lugares pequenos
- **O que mudou:** nos quizzes que marcam um lugar em vermelho no mapa, os lugares pequenos aparecem até 1,7 vez maiores. Vale para lagos, ilhas do Caribe e da Indonésia, penínsulas, golfos e cordilheiras.
- **Por quê:** lugares como o Mar Morto e o Lago Léman quase sumiam. Entre os lagos conhecidos, os que tinham menos de 8 unidades num mapa de 300 de largura caíram de 22 para 6, e esses 6 têm um círculo em volta.
- **O que ficou de fora:** as ilhas do Pacífico continuam com o mapa aberto, porque de perto só se via mar. O mapa do Lago Grande Salgado agora mostra quase só terra dos Estados Unidos, com pouca referência em volta.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** medi todos os lugares desses quizzes e o que aparece em volta deles, e vi 15 mapas de lagos e ilhas da Indonésia na tela. Todas as etapas do `npm run check` passaram (361 testes).
- **Commit:** "Mapa mais perto dos lugares pequenos".

### Rodada 173 — Revisão de cidades sem pergunta impossível
- **O que mudou:** as cidades jogadas em "Regiões pequenas" são guardadas para a revisão com o estado de origem. A revisão de cidades mostra o país ao lado do número da pergunta e, depois da resposta, as notas de território em disputa.
- **Por quê:** essas cidades eram guardadas com um código que não é de nenhum estado. Na revisão, a pergunta "Em qual estado fica…?" não aceitava resposta nenhuma e mostrava a resposta vazia. As notas de disputa faltavam só nessa tela de perguntas do modo estudo.
- **O que ficou de fora:** cidades de "Regiões pequenas" jogadas antes desta rodada saem da revisão, porque não dá para saber o estado delas só pelo código; voltam quando forem jogadas de novo. As cidades e os estados do Modo domínio continuam sem nota de disputa durante o jogo.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`, `src/estudo/Estudo.tsx`, `src/game/revisao.ts`, `src/game/revisao.test.ts`.
- **Verificação:** na tela, revisei uma cidade da Índia e joguei três cidades de "Regiões pequenas" de Liechtenstein, duas com nome repetido. Todas as etapas do `npm run check` passaram (362 testes, 1 novo).
- **Commit:** "Revisão de cidades sem pergunta impossível".

### Rodada 174 — Notas de disputa no Modo domínio
- **O que mudou:** os quizzes de estados, capitais e cidades de um país com território em disputa mostram a nota dele no canto do mapa, como já acontecia nos quizzes de países. No modo de clicar, ela aparece depois da primeira resposta; no de digitar, só no fim.
- **Por quê:** a regra do projeto pede a nota nas perguntas sobre países em disputa, e o Modo domínio não mostrava nenhuma. No modo de digitar ela espera o fim porque às vezes cita uma resposta, como "Arunachal Pradesh".
- **O que ficou de fora:** a nota é do país inteiro, não de cada estado.
- **Arquivos:** `src/game/ClickGame.tsx`, `src/game/TypeGame.tsx`, `src/dominio/DominioAmerica.tsx`.
- **Verificação:** joguei o quiz das regiões da Ucrânia nos dois modos em 1280 × 720, e vi a nota aberta em 360 × 780 no modo de clicar. Não abri na tela os quizzes de capitais e de cidades, que usam os mesmos componentes. Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Notas de disputa no Modo domínio".

### Rodada 175 — Lista de erros nos quizzes de tocar e de ordem
- **O que mudou:** no fim dos quizzes de tocar no mapa (membros da União Europeia, do Mercosul e da OPEP, e fronteiras de cinco países), os países errados aparecem numa lista e em vermelho no mapa. No fim de "Ordem por população", aparece a ordem certa de cada rodada em que houve erro.
- **Por quê:** os outros quizzes de perguntas já mostravam os erros no fim, e nesses a pessoa só via quantos acertou.
- **O que ficou de fora:** "Rota entre países" não tem resposta errada, só um mínimo de passos, e continua igual.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** joguei até o fim o quiz da OPEP e o de ordem em 360 × 780, e conferi que "Nova rodada" limpa a lista no da OPEP. Antes, medi os mapas de estados de mais de 90 países no celular, e nenhum precisou de correção. Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Lista de erros nos quizzes de tocar e de ordem".

### Rodada 176 — Pesquisa acha capitais
- **O que mudou:** procurar pelo nome de uma capital, como "Paris", mostra os quizzes em que o país dela aparece. Vale também para o nome em inglês e outras grafias, como "Moscow" e "Moscovo".
- **Por quê:** a pesquisa só conhecia países, estados e apelidos. "Paris" dava 0 quizzes, até no tipo "Capital → país".
- **O que ficou de fora:** cidades que não são capital nem dão nome a um estado continuam sem resultado. No tipo "Mapa", um nome que também é de estado, como "Londres", continua levando ao quiz de estados.
- **Arquivos:** `src/App.tsx`.
- **Verificação:** fiz 12 buscas na tela, em português, nos tipos "Mapa" e "Capital → país". Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Pesquisa acha capitais".

### Rodada 177 — Textos mais legíveis no tema claro
- **O que mudou:** o verde dos botões principais e da aba ativa ficou um pouco mais escuro. Os botões bloqueados e a linha com a versão do app ficaram menos apagados.
- **Por quê:** o texto branco sobre o verde tinha contraste 3,4, e o mínimo recomendado para texto desse tamanho é 4,5. Os botões bloqueados tinham 3,6 e a versão, 4,1.
- **O que ficou de fora:** não medi os textos dentro dos mapas, os modos daltônico e de contraste alto, a tela de estatísticas nem os outros idiomas.
- **Arquivos:** `src/index.css`, `src/components/Bloqueado.css`.
- **Verificação:** medi o contraste dos textos em cerca de 20 telas, nos temas claro e escuro, em 1280 × 720. Só as três coisas acima e a marca de "Dia feito", do mesmo verde, estavam abaixo do mínimo, e medi de novo as telas delas depois da mudança. Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Textos mais legíveis no tema claro".

### Rodada 178 — Oceania sem botões repetidos
- **O que mudou:** em "Começar", tocar em "Oceania" abre o quiz direto. Nos outros continentes, o primeiro botão agora diz "Europa · continente inteiro", por exemplo, no idioma escolhido. A pesquisa deixou de mostrar a Oceania duas vezes.
- **Por quê:** a tela da Oceania tinha dois botões "Oceania" que abriam o mesmo quiz, com os mesmos 14 países e o mesmo mapa. O botão do continente inteiro mostrava só o nome, sempre em português.
- **O que ficou de fora:** recordes feitos pelo segundo botão da Oceania continuam nas estatísticas, mas não passam para o quiz que ficou.
- **Arquivos:** `src/App.tsx`.
- **Verificação:** percorri as telas da Oceania e da Europa e a pesquisa em 360 × 780, em português, e as da Europa em inglês. Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Oceania sem botões repetidos".

### Rodada 179 — Revisão do dia explicada
- **O que mudou:** quando não há nada para revisar, a tela "Revisão do dia" explica que os países, capitais e cidades respondidos nos quizzes voltam ali de 1 a 30 dias depois. Em português, "Nenhum item vencido hoje" virou "Nada para revisar hoje".
- **Por quê:** a tela ficava quase vazia e não dizia como a revisão funciona.
- **O que também foi conferido:** percorri o app em inglês (menus, os 68 quizzes de "Mais quizzes", estudo, domínio, bandeiras, capitais, desafio diário e estatísticas) procurando textos esquecidos em português. Não achei nenhum. Nos quizzes, vi só as primeiras perguntas de cada um.
- **O que ficou de fora:** as 19 frases são traduções minhas e pedem revisão de falantes nativos.
- **Arquivos:** `src/estudo/Estudo.tsx` e os 19 arquivos de `src/i18n/`.
- **Verificação:** vi a tela em português, em 360 × 780. Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Revisão do dia explicada".

### Rodada 180 — Pesquisa acha todos os tipos de quiz (versão 0.95.0)
- **O que mudou:** digitar "bandeira" ou "capitais" na pesquisa mostra essas telas. Com o Modo complexo ligado, ela acha também os quizzes de "Mais quizzes", como "opep", "vulcões" e "lagos". Tocar no resultado abre o quiz direto, e voltar retorna à pesquisa com o texto digitado.
- **Por quê:** essas buscas davam "0 quizzes", mesmo existindo o quiz.
- **O que ficou de fora:** com o Modo complexo desligado, "opep" continua sem resultado, porque esses quizzes ficam escondidos de propósito. Os novos resultados só aparecem com o tipo "Mapa" e o lugar "País", que são os iniciais.
- **Arquivos:** `src/App.tsx`, `src/extras/Extras.tsx` e os arquivos com o número da versão.
- **Verificação:** testei 10 buscas em 360 × 780 com o Modo complexo ligado e 3 com ele desligado, e o voltar pela seta e pelo navegador. Todas as etapas do `npm run check` passaram (362 testes).
- **Commit:** "Pesquisa acha todos os tipos de quiz (0.95.0)".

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

### Rodada 201 — Mesmo nome na nota de disputa e no mapa
- **O que mudou:** a nota sobre as regiões da Ucrânia em conflito usa agora os nomes do mapa. Em português, "Quérson" virou "Kherson". Também mudou em francês, italiano, romeno, indonésio, azeri e uzbeque. Em húngaro, corrigi a grafia de Zaporizzsja.
- **Por quê:** a nota aparece junto da pergunta, e a mesma região tinha dois nomes.
- **O que ficou de fora:** em tcheco, polonês e húngaro o mapa traz o nome como adjetivo ("Donecki terület"), então a nota segue com o nome da cidade. Suaíli, hauçá, iorubá e filipino não têm nome próprio no mapa. Só comparei essa nota e a da Crimeia, que já estava certa.
- **Arquivos:** `scripts/dados/build-disputas.mjs`, `scripts/dados/disputas-traducoes.mjs`, `src/data/disputas.json` (gerado de novo) e `src/extras/disputas.test.ts`.
- **Verificação:** ao gerar o arquivo, só esses 8 nomes mudaram. Um teste novo compara a nota com o mapa em 12 idiomas. Todas as etapas do `npm run check` passaram (379 testes).
- **Commit:** "Nota de disputa com os nomes do mapa".

### Rodada 202 — Pesquisa por capital e nomes com apóstrofo
- **O que mudou:** buscar uma capital que também é nome de estado mostra agora os quizzes do país da capital e os de estados. Nomes com apóstrofo são aceitos com ou sem ele ("Ndjamena", "Ozbekiston"), na pesquisa e no modo digitar.
- **Por quê:** a pesquisa só procurava capitais quando nenhum estado tinha o texto. Em português, isso escondia o país de 111 capitais: "Berlim" só dava os estados da Alemanha, e "Sucre" levava à Colômbia e à Venezuela, nunca à Bolívia. No modo digitar, escrever sem o apóstrofo contava como erro.
- **O que ficou de fora:** cidades que não são capitais continuam sem aparecer na pesquisa.
- **Arquivos:** `src/App.tsx`, `src/pesquisa/buscar.ts`, `src/game/normalizar.ts`, `src/game/typeMode.ts` e os testes `src/telas.test.tsx`, `src/pesquisa/buscar.test.ts` e `src/game/typeMode.test.ts`.
- **Verificação:** contei as capitais escondidas nos 19 idiomas (de 84 a 121 em cada um). No navegador, em português, busquei Berlim, Paris, Califórnia, França, Nukualofa e Sucre. Três testes novos. Todas as etapas do `npm run check` passaram (382 testes).
- **Commit:** "Pesquisa acha a capital que também é estado".

### Rodada 203 — "Trinidad & Tobago" e "St. Lucia" valem
- **O que mudou:** no modo digitar e na pesquisa, "&" vale no lugar do "e" de cada idioma, e "St.", "St" e "Saint" são a mesma coisa no começo do nome.
- **Por quê:** são formas comuns, e contavam como erro. "Trinidad & Tobago" era recusado em 18 dos 19 idiomas.
- **Também corrigido:** a rodada 202 podia quebrar um quiz se a forma sem apóstrofo de um nome fosse igual ao nome de outro item. Agora os nomes de verdade entram primeiro.
- **O que ficou de fora:** nome pela metade, como "Bósnia" ou "Trinidad", continua recusado, porque o jogo pede o nome completo.
- **Arquivos:** `src/game/normalizar.ts`, `src/game/typeMode.ts`, `src/game/typeMode.test.ts` e `src/pesquisa/buscar.ts`.
- **Verificação:** testei essas formas em todos os países que as têm, nos 19 idiomas, e nenhuma é mais recusada. Dois testes novos. Todas as etapas do `npm run check` passaram (384 testes).
- **Commit:** "Aceita & e St. ao digitar nomes".

### Rodada 204 — Digitar o estado sem o tipo, em todos os idiomas
- **O que mudou:** o modo digitar aceita o nome sem o tipo do lugar em todos os idiomas: "Adana" para "Adana ili" (azeri), "Aysén" para "Regiunea Aysén" (romeno), "Buenos Aires" para "Mkoa wa Buenos Aires" (suaíli). Vale também na revisão do modo estudo.
- **Por quê:** a regra só conhecia os tipos em português, inglês e espanhol, e nem todos. Nos outros idiomas, o nome sozinho contava como erro.
- **Cuidado:** se duas regiões do mesmo país ficarem com o mesmo nome curto, ele não vale, como já era.
- **O que ficou de fora:** em polonês, tcheco e húngaro, muitos nomes vêm como adjetivo ("Kaunaský kraj"). Vale "Kaunaský", mas não o nome da cidade. Tipos raros, com menos de 6 casos num idioma, podem ter escapado.
- **Arquivos:** `src/game/dominio.ts`, `src/game/dominio.test.ts` e `src/estudo/Estudo.tsx`.
- **Verificação:** montei os quizzes de estados e de capitais de todos os países nos 19 idiomas: nenhum quebra, e todo nome completo continua valendo. Um teste novo. Todas as etapas do `npm run check` passaram (385 testes).
- **Commit:** "Digitar o estado sem o tipo em todos os idiomas".

### Rodada 205 — Quiz novo "Densidade de população"
- **O que mudou:** "Mais quizzes" ganhou "Densidade de população": dois países do mesmo continente, e a pergunta "Qual tem mais habitantes por km²?". Depois da resposta, aparece o número de cada um.
- **Por quê:** o projeto já guardava população e área, e a densidade ensina algo que nenhuma das duas mostra sozinha.
- **Cuidado com os dados:** os dois números vêm de fontes diferentes, então o par tem pelo menos 30% de diferença. Saara Ocidental, Marrocos, Chipre e Vaticano ficam de fora.
- **O que ficou de fora:** as frases novas não foram revisadas por falantes nativos. Na tela, só vi o quiz em português.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts`, os 19 arquivos de `src/i18n/` e `DATA_SOURCES.md`.
- **Verificação:** li a lista de densidade de todos os países, sem achar valor absurdo. Um teste novo refaz a conta e confere a resposta e a diferença. Joguei quatro perguntas no navegador, em tamanho de celular. Todas as etapas do `npm run check` passaram (386 testes).
- **Commit:** "Quiz novo: densidade de população".

### Rodada 206 — Dados estragados no histórico, no domínio e nos ajustes
- **O que mudou:** se um dado salvo no aparelho estiver estragado, só ele é ignorado. No histórico dos 10 últimos resultados, sai o item ruim. No domínio, o nível conta como não jogado. Nos ajustes, a opção ruim volta ao padrão e as outras continuam.
- **Por quê:** a rodada 197 protegeu estatísticas, desafio diário e estudo, mas essas três leituras tinham ficado de fora. Um item vazio no histórico, por exemplo, passava direto para a tela.
- **O que ficou de fora:** não abri o app no navegador com esses dados; a conferência foi pelos testes.
- **Arquivos:** `src/config.ts`, `src/game/usuarios.ts`, `src/game/dominio.ts` e os testes, com `src/config.test.ts` novo.
- **Verificação:** três testes novos, que falham sem a correção. Todas as etapas do `npm run check` passaram (389 testes).
- **Commit:** "Ignora dados estragados no histórico, no domínio e nos ajustes".

### Rodada 207 — Nomes de lugares em maiúsculas ou trocados
- **O que mudou:** 116 nomes de cordilheiras, desertos, penínsulas e ilhas foram corrigidos em espanhol, alemão, polonês, húngaro e indonésio: "MONTES ELBURZ" virou "Montes Elburz". Em espanhol, dois estavam errados: o Planalto das Guianas aparecia como "Guinea", e o Deserto de Chihuahua, como "Desierto de monterrey". "Transjordânia" saiu dos quizzes de nomes antigos, porque entrega "Jordânia".
- **Por quê:** uma varredura de 64 mil perguntas, nos 19 idiomas, mostrou esses defeitos. Os nomes já vinham assim da fonte.
- **O que ficou de fora:** alguns nomes continuam em inglês ou francês dentro de outro idioma ("Chaîne Annamitique" em húngaro), porque a fonte não traz outro. Em "Países que deixaram de existir", a resposta certa é a mais longa em 68% das perguntas; não mexi. Os quizzes que usam o mapa não entraram na varredura.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `build-lote3-memoria.mjs` e `build-nomes-vias.mjs`; `src/data/fisica.json`, `lugares.json`, `lote3Memoria.json` e `nomesVias.json`; `data/fontes/wikidata-relevo.json`; `src/extras/rodadas.test.ts`.
- **Verificação:** li as 116 trocas uma a uma e conferi que nada mais mudou nos dados. Um teste novo barra nome em maiúsculas. A varredura não achou opções iguais. Todas as etapas do `npm run check` passaram (390 testes).
- **Commit:** "Corrige nomes de lugares em maiúsculas ou trocados".

### Rodada 208 — O tamanho do nome entregava o país extinto
- **O que mudou:** em "Países que deixaram de existir", as opções erradas agora são países atuais com nome de tamanho parecido. "Vietnã do Sul" aparece ao lado de "Coreia do Sul" e "Nova Zelândia".
- **Por quê:** a resposta certa era a mais comprida em 68% das perguntas. Dava para acertar sem saber nada de história.
- **O que ficou de fora:** em azeri e uzbeque, a certa ainda é a mais comprida em 32% e 38% das vezes, um pouco acima do acaso.
- **Arquivos:** `src/extras/Extras.tsx` e `src/extras/rodadas.test.ts`.
- **Verificação:** medi 80 rodadas em cada um dos 19 idiomas: a certa é a mais comprida em 7% a 38% das perguntas (9% em português). Um teste novo vigia isso. Todas as etapas do `npm run check` passaram (391 testes).
- **Commit:** "Tamanho do nome não entrega mais o país extinto".

### Rodada 209 — Nomes de estados e capitais impossíveis de digitar
- **O que mudou:** 121 nomes de estados e capitais foram consertados. Em azeri, 11 regiões da Estônia e 12 capitais tinham letras do alfabeto russo no meio, iguais às nossas na tela. Duas capitais da Indonésia apareciam em letras árabes. Quase todos os outros traziam o país ou uma nota colada, como "Saint James, Barbados", em romeno, suaíli, uzbeque e outros.
- **Por quê:** no modo digitar, quem escrevia o nome certo desses lugares em azeri errava sempre. E o país colado só atrapalhava a leitura.
- **Erro da fonte:** em iorubá, a província Oriental de Ruanda se chamava "região Oeste". O nome saiu, e o app usa o inglês.
- **O que ficou de fora:** quatro lugares mantêm a nota porque ela separa dois nomes iguais ou faz parte do nome, como Vientiane (província e prefeitura). As cidades dos quizzes de domínio têm notas parecidas ("Zürich (Kreis 11)") e não foram mexidas.
- **Arquivos:** `scripts/dados/build-nomes-regioes.mjs`, `src/data/estadosAmericaNomes.json`, `src/data/capitaisEstados.json` e `src/data/estadosAmerica.test.ts`.
- **Verificação:** li as trocas uma a uma. O gerador, rodado de novo, não muda mais nada. Um teste novo barra letra de outro alfabeto. Todas as etapas do `npm run check` passaram (392 testes).
- **Commit:** "Conserta nomes de estados e capitais impossíveis de digitar".

### Rodada 210 — Nomes de estados em minúscula ou cortados, e versão 0.98.0
- **O que mudou:** cerca de 700 nomes de estados e capitais ganharam inicial maiúscula ("dipartimento di Oruro" virou "Dipartimento di Oruro"). Outros 81 perderam uma preposição solta ou saíram: "del Beni" virou "Beni", "d'Omsk" virou "Omsk".
- **Por quê:** nas opções e no mapa, esses nomes destoavam dos outros. As preposições eram sobra de um corte antigo, que tirava a palavra "departamento" ou "província".
- **Também saíram:** "uz", que aparecia como nome de Trnava em uzbeque, e um nome em alemão com a flexão errada. Nesses dois, o app usa o inglês.
- **O que ficou de fora:** em polonês e francês, alguns estados continuam como adjetivo solto ("Brzeski", "Central"), porque a fonte só traz assim.
- **Arquivos:** `scripts/dados/build-nomes-regioes.mjs`, `src/data/estadosAmericaNomes.json`, `src/data/capitaisEstados.json`, `src/data/estadosAmerica.test.ts` e os arquivos de versão.
- **Verificação:** li as 81 trocas uma a uma. O teste agora também barra nome em minúscula. Todas as etapas do `npm run check` passaram (392 testes).
- **Commit:** "Nomes de estados com maiúscula e sem preposição solta (0.98.0)".

### Rodada 211 — Bairros misturados com cidades
- **O que mudou:** os quizzes de cidades de 379 estados foram limpos de bairros, distritos e nomes estragados, como "Zürich (Kreis 11)" e "Paris 15 Vaugirard". Saíram 2.257 nomes e entraram 1.704 outros lugares, das mesmas fontes. Em Île-de-France, por exemplo, Montreuil e Saint-Denis entraram entre as 10 maiores.
- **Por quê:** o quiz pede cidades, e em alguns estados quase todas as maiores eram bairros da mesma cidade.
- **Nomes estragados que saíram:** "Sangau ?E?", "El # Emboque" e "17", por exemplo.
- **Efeito colateral:** 140 estados ficaram com menos cidades que antes. O maior corte foi em Dubai, de 50 para 10.
- **O que ficou de fora:** onde há menos de 10 cidades de verdade, como Berlim e Budapeste, os bairros continuam, senão o quiz acabaria. Bairros que a fonte marca como cidade também ficaram, como Sant Martí, em Barcelona. Nomes em maiúsculas ("AL AMERYA") ou com duas grafias juntas ("Biel/Bienne") não foram mexidos.
- **Arquivos:** `scripts/dados/build-estados-america.mjs`, `src/data/estadosAmerica/*.json`, `src/data/partesPaises.json`, `src/data/estadosAmerica.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** comparei os dados antes e depois: nenhum estado sumiu, nenhum contorno mudou e os grupos onde o progresso é salvo são os mesmos. A Crimeia e Sevastopol continuam na Ucrânia. Um teste novo barra os nomes estragados e os distritos numerados. Todas as etapas do `npm run check` passaram (393 testes). Não abri os quizzes no navegador.
- **Commit:** "Quizzes de cidades sem bairros nem nomes estragados".

### Rodada 212 — Cidades de nome duplo no modo digitar
- **O que mudou:** no modo digitar, cidade de nome composto aceita cada forma: "Biel" ou "Bienne", "Donostia" ou "San Sebastián", "Frankfurt" para "Frankfurt (Oder)". São 217 formas novas.
- **Por quê:** antes era preciso escrever o nome inteiro, com as duas formas ou com a nota entre parênteses.
- **Erro corrigido:** o quiz das regiões pequenas de São Cristóvão e Névis travava no modo digitar com todas as cidades. "Bayford's" existe em duas regiões, escrito com apóstrofos diferentes. Agora cada um leva o nome da região ao lado.
- **O que não vale:** forma que serve para duas cidades do mesmo quiz, igual ao nome de outra cidade ou com menos de 3 letras. O nome antes da nota vale só em cidades; "Bósnia" para o país continua esperando a decisão do usuário.
- **Arquivos:** `src/game/dominio.ts`, `src/game/pequenas.ts`, `src/dominio/DominioAmerica.tsx` e os testes `src/game/dominio.test.ts` e `src/data/estadosAmerica.test.ts`.
- **Verificação:** um teste novo abre as listas completas de cidades no modo digitar, menos as dos EUA, e confere se cada nome é aceito; ele falhava antes da correção. Em Berna, na Suíça, digitei "Bienne" e o jogo aceitou. Todas as etapas do `npm run check` passaram (395 testes).
- **Commit:** "Digitar aceita cada forma do nome da cidade".

### Rodada 213 — Cidades no mesmo ponto do mapa
- **O que mudou:** duas cidades do mesmo estado não ficam mais a menos de 500 m uma da outra no quiz. Saíram 2.382 lugares, sempre o menor de cada par, e entraram 94 no lugar.
- **Por quê:** 1.539 pares tinham exatamente a mesma posição na fonte. Os dois pontos ficavam um em cima do outro, e acertar no clique era sorte.
- **Efeito colateral:** 786 estados ficaram com menos cidades, a maioria só com uma ou duas a menos. O maior corte foi em Pécs, na Hungria, de 50 para 22. Cinco regiões pequenas, em 4 países, passaram para o quiz que junta as regiões pequenas, e o progresso delas em separado deixa de contar.
- **Cidades dos EUA:** 19 nomes do censo viraram o nome de uso: "Nashville", "Louisville", "Indianapolis", "Augusta" e "Boise", por exemplo. Milford, em Connecticut, aparecia três vezes com nomes diferentes; ficou uma só.
- **Arquivos:** `scripts/dados/build-estados-america.mjs`, `scripts/dados/build-cities.mjs`, `src/data/estadosAmerica/*.json`, `src/data/cities/*.json`, `src/data/partesPaises.json`, `src/data/estadosAmerica.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** um teste novo barra cidades coladas, nos EUA também; foi ele que achou Milford. Conferi 18 dos 19 nomes com o GeoNames. Todas as etapas do `npm run check` passaram (396 testes). Não abri os quizzes no navegador, e não medi cidades coladas de estados vizinhos no quiz que junta regiões pequenas.
- **Commit:** "Cidades do quiz não ficam mais no mesmo ponto do mapa".

### Rodada 214 — Restos da fonte nos nomes de cidades
- **O que mudou:** nomes de cidades em 51 listas perderam restos da fonte. "Mansura, Syria" virou "Mansura", "Dubočak [historical]" virou "Dubočak" e "AL AMERYA" virou "Al Amerya".
- **Por quê:** a vírgula e a nota não fazem parte do nome, e às vezes entregavam onde a cidade fica.
- **Regiões pequenas:** no quiz que junta as regiões pequenas de um país, 5 lugares de divisa apareciam duas vezes no mesmo ponto, como Nendeln, em Liechtenstein. Agora cada um entra uma vez.
- **O que conferi e estava certo:** nenhum estado some dos quizzes por ter nome repetido, em nenhum dos 19 idiomas.
- **O que ficou de fora:** notas entre parênteses ("Frankfurt (Oder)"), porque algumas fazem parte do nome. O modo digitar já aceita sem elas. Lugares que nem parecem cidade, como "Museum", na Líbia, continuam, porque a fonte os marca como povoado.
- **Arquivos:** `scripts/dados/build-estados-america.mjs`, `src/data/estadosAmerica/*.json`, `src/game/pequenas.ts` e os testes `src/game/pequenas.test.ts`, `src/data/estadosAmerica.test.ts` e `src/data/partesPaises.test.ts`.
- **Verificação:** li as 51 listas uma a uma. Os testes agora barram esses restos e olham também as regiões pequenas. Abri o quiz das regiões pequenas de Liechtenstein na tela do celular: 34 cidades, todas separadas. Todas as etapas do `npm run check` passaram (397 testes).
- **Commit:** "Nomes de cidades sem restos da fonte".

### Rodada 215 — Mar em volta de país sem mar
- **O que mudou:** no modo domínio, os mapas de estados e cidades de 42 países sem litoral não mostram mais faixas azuis nas fronteiras. Em Liechtenstein elas eram largas e pareciam mar.
- **Por quê:** os vizinhos vêm de um mapa menos detalhado que o dos estados. Entre os dois sobrava um vão, e por ele aparecia o azul do fundo. Agora a forma simples do próprio país fica por baixo e tapa o vão.
- **O que ficou de fora:** países com litoral, porque a forma simples passaria da costa. Neles o vão continua, mas quase não se nota nos dois que olhei, Eslovênia e Croácia. Azerbaijão, Cazaquistão e Turcomenistão também ficaram como eram: testei o Azerbaijão, e apareciam manchas verdes na costa do mar Cáspio.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`.
- **Verificação:** vi Liechtenstein na tela do celular, na lista de estados e no jogo, antes e depois. Não abri os outros 41 países. Todas as etapas do `npm run check` passaram (397 testes).
- **Commit:** "Tira o mar falso em volta de país sem litoral".

### Rodada 216 — Palavras cortadas no meio
- **O que mudou:** no celular, as abas "Países / Estados / Modo domínio" não cortam mais palavras. Em alemão saía "Länd/er", "Bundeslän/der" e "Fortschrittsm/odus".
- **Por quê:** o ajuste para telas estreitas só valia abaixo de 360 pixels de largura, e quase todo celular tem 360 ou mais. Agora vale até 480.
- **Botões do modo domínio:** estados e países com palavra de 14 letras ou mais, como "Osrednjeslovenska", saem em letra um pouco menor e cabem inteiros. O "—" e a porcentagem também ficam sempre na mesma linha.
- **O que ficou de fora:** as raríssimas palavras com mais de 17 letras, como "Hauptstadtterritorium" em alemão, ainda podem quebrar. O navegador põe hífen quando sabe separar as sílabas do idioma.
- **Arquivos:** `src/index.css` e `src/dominio/DominioAmerica.tsx`.
- **Verificação:** medi as abas de Mapas nos 19 idiomas, em telas de 360 e 320 pixels: nenhuma palavra cortada e nada fora da tela. As abas de Bandeiras usam o mesmo estilo e não foram medidas. Vi os botões da Eslovênia na tela e medi os da Hungria. Todas as etapas do `npm run check` passaram (397 testes).
- **Commit:** "Abas e botões sem palavra cortada no celular".

### Rodada 217 — Calendário do Desafio diário no idioma certo
- **O que mudou:** o calendário mostrava "M12 2026" no lugar do mês em azerbaijano e uzbeque, com os dias em inglês. Em hauçá e iorubá, mês e dias saíam em português. Agora os quatro mostram os nomes no próprio idioma, como "Dekabr 2026".
- **Por quê:** o app pedia esses nomes ao navegador, que não traz esses idiomas. Os nomes agora ficam guardados no projeto e vêm do CLDR 48.0.
- **Suaíli:** o calendário passava da borda direita da tela, porque os dias não têm forma curta na fonte. As colunas agora têm largura igual, e os nomes longos saem em letra menor.
- **O que ficou de fora:** números grandes ainda usam a pontuação do navegador nesses quatro idiomas. Em tela de 320 pixels com letra grande, um dia em suaíli ainda fica apertado e a tela em alemão rola um pouco para o lado.
- **Arquivos:** `src/diario/Diario.tsx`, `src/diario/Diario.css`, `src/data/nomesDatas.json` (novo), `scripts/dados/build-nomes-datas.mjs` (novo), `src/data/nomesDatas.test.ts` (novo) e `DATA_SOURCES.md`.
- **Verificação:** medi 17 telas principais nos 19 idiomas, em 360 pixels, e 23 telas em 10 idiomas com letra grande: só o calendário em suaíli saía da tela. Depois da correção, medi o calendário nos 19 idiomas com letra grande e vi iorubá e suaíli na tela. Todas as etapas do `npm run check` passaram (399 testes).
- **Commit:** "Calendário do desafio diário no idioma certo".

### Rodada 218 — Pontuação dos números nos 19 idiomas
- **O que mudou:** população, área, porcentagens e os outros números saem com a pontuação certa em azerbaijano, uzbeque, hauçá e iorubá. Em azerbaijano, a Costa Rica mostrava "5,152,950" e agora mostra "5.152.950".
- **Por quê:** o navegador não conhece a pontuação desses idiomas. Usava a do inglês nos dois primeiros e a do idioma do aparelho nos outros dois.
- **Como:** cada um usa o formato de um idioma que o navegador conhece e que é igual ao seu no CLDR: alemão, tcheco e inglês. Um teste novo compara os 19 idiomas com o CLDR que vem no Node.
- **O que ficou de fora:** as datas do histórico de recordes seguem o formato do navegador nesses quatro idiomas.
- **Arquivos:** `src/i18n/idiomas.ts`, `src/textos.ts`, `src/i18n/numeros.test.ts` (novo) e as telas que mostram números.
- **Verificação:** vi a ficha da Costa Rica em azerbaijano. Nos outros três, conferi só o formato no navegador, sem abrir a ficha. Todas as etapas do `npm run check` passaram (400 testes).
- **Commit:** "Números com a pontuação certa nos 19 idiomas".

### Rodada 219 — Treinar os erros do Desafio diário
- **O que mudou:** no fim do Desafio diário aparece o botão "Treinar só os erros", que abre uma rodada só com as perguntas erradas. O mesmo botão aparece na revisão do dia (países e capitais) e no Desafio rápido do modo estudo.
- **Por quê:** esses três eram exceção; nos outros quizzes de perguntas o botão já existia.
- **A nota do dia não muda:** o treino é uma rodada à parte. O calendário e o placar continuam iguais.
- **O que ficou de fora:** quem sai do desafio no meio e continua depois, ou volta à tela mais tarde, não vê a lista de erros nem o botão, porque o app guarda só o placar. Os quizzes de ordem, os mapas de países-membros e a revisão de cidades continuam sem o botão.
- **Arquivos:** `src/perguntas/Perguntas.tsx`, `src/diario/Diario.tsx` e `src/telas.test.tsx`.
- **Verificação:** joguei o desafio na tela de celular: 7 erros viraram uma rodada de 7, a nota ficou igual e o voltar retornou ao calendário. Um teste novo faz o mesmo caminho até o fim. Não abri a revisão do dia nem o Desafio rápido. Todas as etapas do `npm run check` passaram (401 testes).
- **Commit:** "Treinar só os erros também no desafio diário".

### Rodada 220 — Erros do Desafio diário guardados (versão 0.99.0)
- **O que mudou:** a lista de perguntas erradas e o botão "Treinar só os erros" continuam no Desafio diário quando a pessoa sai da tela, fecha o app ou para no meio e continua depois.
- **Por quê:** antes o app guardava só o placar, e os erros sumiam ao sair.
- **Como:** o app guarda a posição das perguntas erradas. O mesmo dia gera sempre as mesmas perguntas.
- **O que ficou de fora:** desafios feitos antes desta versão continuam só com o placar. A lista vale para o dia de hoje, não para dias passados.
- **Versão:** 0.99.0 (código 128 no Android), com APK e exe novos.
- **Arquivos:** `src/diario/Diario.tsx`, `src/game/diario.ts`, `src/perguntas/Perguntas.tsx`, `src/telas.test.tsx` e os arquivos de versão.
- **Verificação:** joguei 4 perguntas, saí, continuei até o fim e recarreguei a página: os 7 erros estavam lá, na mesma ordem. Todas as etapas do `npm run check` passaram (401 testes).
- **Commit:** "Erros do desafio diário ficam guardados (0.99.0)".

### Rodada 221 — Títulos longos cabem no celular
- **O que mudou:** no celular, títulos com palavra muito longa, como "Unabhängigkeitsjahr" em alemão, cabem inteiros na faixa azul. O desenho ao lado do título some só nesses casos.
- **Por quê:** em 7 quizzes de "Mais quizzes" (6 em alemão e 1 em húngaro), o título não encolhia. Em 6 deles a tela rolava para o lado em celular estreito com letra grande.
- **Correção da rodada 217:** ali anotei que o calendário em alemão rolava para o lado. Era só 1 pixel de arredondamento.
- **O que ficou de fora:** os títulos dos 70 quizzes foram medidos em alemão, húngaro e holandês, não nos 19 idiomas.
- **Arquivos:** `src/index.css` e `src/components/Cabecalho.tsx`.
- **Verificação:** com letra grande, medi 14 telas principais em 8 idiomas (320 pixels), sem problema. Depois da correção, medi os 70 quizzes em alemão e holandês (360 pixels) e os 6 piores em 5 idiomas (320 pixels): nada cortado nem fora da tela. Todas as etapas do `npm run check` passaram (401 testes).
- **Commit:** "Títulos longos cabem na faixa azul do celular".

### Rodada 222 — "Em qual estado fica Springfield?"
- **O que mudou:** na revisão de cidades do modo estudo, vale qualquer estado que tenha uma cidade com aquele nome. Quem desiste vê todos os estados certos.
- **Por quê:** só valia o estado de onde a pergunta tinha vindo. "Springfield" existe em 7 estados das nossas listas, e 6 respostas certas davam erro. São 4.337 nomes repetidos dentro do mesmo país.
- **O que ficou de fora:** cidades fora das listas do jogo não contam. A pergunta continua dizendo "estado" também em países com províncias ou departamentos.
- **Arquivos:** `src/estudo/Estudo.tsx`, `src/game/revisao.ts`, `src/data/cidadesRepetidas.json` (novo, 46 KB compactado, só carrega no modo estudo), `src/data/partesPaises.test.ts`, `src/game/revisao.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** na tela, "Missouri" valeu para a Springfield guardada como Illinois, "Rio Grande do Norte" valeu para São Gonçalo do Amarante, e "Texas" continuou errado. Todas as etapas do `npm run check` passaram (404 testes).
- **Commit:** "Revisão aceita todos os estados com a cidade perguntada".

### Rodada 223 — Bandeiras iguais
- **O que mudou:** ao digitar o país da bandeira, "Romênia" vale para a do Chade, e "Indonésia" vale para a de Mônaco, e vice-versa. Depois da resposta, o jogo mostra os dois nomes.
- **Por quê:** essas bandeiras são iguais a olho nu. Quem digitava o outro país levava erro sem ter como saber.
- **O que ficou de fora:** pares só parecidos, como Austrália e Nova Zelândia, continuam valendo um só, porque dá para distinguir. Nas perguntas de escolha nada mudou: as opções vêm da mesma região, e esses pares são de regiões diferentes. A lista de erros do fim mostra só o país sorteado.
- **Arquivos:** `src/game/perguntas.ts`, `src/perguntas/Perguntas.tsx` e `src/game/perguntas.test.ts`.
- **Verificação:** comparei por computador todas as bandeiras de países e as 116 de estados e regiões; nas de estados, nenhum par é igual. Teste novo nos 19 idiomas. Na tela, "Romênia" valeu para a bandeira do Chade. Todas as etapas do `npm run check` passaram (405 testes).
- **Commit:** "Bandeiras iguais aceitam os dois países ao digitar".

### Rodada 224 — Revisão de cidades guarda na hora
- **O que mudou:** a revisão de cidades do modo estudo guarda o resultado assim que a pessoa acerta ou desiste. Ela também ganhou som, ✓ verde, ✗ vermelho e o aviso de acerto depois de erro.
- **Por quê:** o resultado só era guardado ao tocar em "Próxima". Quem desistia e saía da tela perdia o registro. A tela também respondia diferente das outras perguntas digitadas.
- **O que ficou de fora:** um palpite errado sem acertar nem desistir ainda não é guardado, igual às outras perguntas digitadas. A revisão de cidades continua sem lista de erros no fim.
- **Arquivos:** `src/estudo/Estudo.tsx` e `src/telas.test.tsx`.
- **Verificação:** teste novo com três cidades, conferindo o registro antes de "Próxima" e a ordem das perguntas. Vi na tela o acerto depois de erro e a desistência, em 360 px. Não ouvi os sons. Todas as etapas do `npm run check` passaram (406 testes).
- **Commit:** "Revisão de cidades guarda a resposta na hora".

### Rodada 225 — Rios que as pessoas conhecem
- **O que mudou:** o quiz de rios passou de 48 para 116 rios. Entraram Reno, Tejo, Tigre, Ural, Don, Pó, São Francisco, Tocantins, Negro, Uruguai, Paraguai e outros. Saíram 9 pouco conhecidos, como Madison e St. Clair. A opção de mostrar rios no mapa usa a mesma lista.
- **Por quê:** era o único quiz de lugares sem filtro de fama, e faltavam rios famosos porque o gerador só olhava os 48 que a fonte põe no topo e casavam pelo nome.
- **Erro antigo corrigido:** o traçado do Paraná incluía o Rio Paraguai inteiro, porque a fonte dá o mesmo nome aos dois. O Snake também vinha com o nome de Columbia.
- **O que ficou de fora:** Tapajós, Mamoré e outros com menos de 50 Wikipédias. O São Lourenço só tem 106 km de traçado na fonte. Em filipino não há nomes na fonte, então aparecem em inglês; em iorubá e hauçá, quase todos.
- **Antes disso:** sorteei todos os quizzes 60 vezes à procura de perguntas com duas respostas certas, e não achei nenhuma.
- **Arquivos:** `scripts/dados/build-rios.mjs`, `scripts/dados/build-nomes-lugares.mjs`, `src/data/rios.json`, `src/data/nomesLugares.json`, `data/fontes/wikidata-rios.json` (novo), `data/fontes/wikidata-lote3/nomes-lugares.json` e `src/extras/nomesLugares.test.ts`.
- **Verificação:** desenhei todos os rios num mapa e conferi os traçados; foi assim que apareceu o erro do Paraná. Joguei três perguntas na tela antes de separar o Paraguai. Todas as etapas do `npm run check` passaram (407 testes). O arquivo pesa cerca de 130 KB compactado (antes, 100 KB).
- **Commit:** "Quiz de rios com 116 rios conhecidos".

### Rodada 226 — Oceanos inteiros e uma cordilheira trocada
- **O que mudou:** no quiz de oceanos e mares, o Atlântico e o Pacífico aparecem inteiros, e as opções erradas de um oceano são outros oceanos. A "Cordilheira Branca" saiu dos dois quizzes de cordilheiras. Em inglês, o Lago Vitória deixou de se chamar "Nyanza".
- **Por quê:** o mapa só pintava a metade norte dos dois oceanos. Com mares como opções, a única resposta com a palavra "Oceano" entregava a certa. E a fonte dava o nome de Cordilheira Branca a duas faixas da Cordilheira Central, uma delas na Colômbia; a verdadeira fica no Peru e é bem menor.
- **O que ficou de fora:** a verdadeira Cordilheira Branca não tem contorno na fonte. Nos dois oceanos aparece uma linha fina no equador, onde as metades se juntam, e outra no Pacífico, em 180°.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `src/data/fisica.json`, `src/data/lugares.json`, `src/extras/Extras.tsx`, `src/extras/rodadas.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** desenhei num mapa todos os desertos, mares, cordilheiras, penínsulas, golfos e lagos que viram pergunta. Vi os dois oceanos na tela; a troca das opções veio depois e só foi conferida pelo teste. Todas as etapas do `npm run check` passaram (408 testes).
- **Commit:** "Oceanos inteiros no quiz e cordilheira errada fora".

### Rodada 227 — Ilhas do Caribe: de 7 para 31
- **O que mudou:** o quiz de ilhas do Caribe ganhou 24 ilhas, como Barbados, Aruba, Curaçau, Martinica e Santa Lúcia. No fundo do mapa aparecem também as ilhas vizinhas que são territórios, como Porto Rico e Guadalupe. O quiz de ilhas do Pacífico ganhou o mesmo fundo.
- **Por quê:** com 7 ilhas, a rodada tinha só 7 perguntas, sempre as mesmas. E o mapa de fundo só trazia países: uma ilha vizinha que é território sumia.
- **O que ficou de fora:** Guadalupe, Ilhas Virgens e Grande Caimão só aparecem no mapa, sem virar pergunta. Bonaire, Martinica, Porto Rico e Anguilla entraram por escolha minha, porque a fonte as cadastra como território.
- **Arquivos:** `scripts/dados/build-ilhas-caribe.mjs`, `data/fontes/wikidata-ilhas-caribe.json`, `src/data/ilhasCaribe.json`, `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** desenhei as ilhas dos quatro quizzes de ilhas num mapa. Conferi por programa até 20 cidades de cada estado: nenhuma das 58.442 cai a mais de 8 km do estado dela. Vi Saba e Porto Rico na tela do celular simulado; o fundo novo do Pacífico não vi na tela. Todas as etapas do `npm run check` passaram (410 testes).
- **Commit:** "Ilhas do Caribe com 31 ilhas e vizinhas no mapa".

### Rodada 228 — Ilhas do Pacífico conhecidas
- **O que mudou:** o quiz de ilhas do Pacífico agora pergunta as 36 ilhas mais conhecidas, como Taiti, Guam, Ilha de Páscoa, Nova Guiné, Oahu e Maui. Ilhas obscuras, como Nukufetau, Enewetak e Atol Johnston, deixaram de ser pergunta.
- **Por quê:** a lista antiga vinha da ordem da fonte, e não da fama. Perguntava atóis que quase ninguém conhece e não tinha Taiti.
- **O que ficou de fora:** Moorea, Pohnpei, Rota, Tutuila, Huahine, Aitutaki, Tubuai e Futuna saíram das perguntas por terem menos de 45 artigos; continuam desenhadas no mapa. As ilhas da Indonésia não mudaram.
- **Arquivos:** `scripts/dados/build-ilhas-caribe-pacifico.mjs` (antes `build-ilhas-caribe.mjs`), `data/fontes/wikidata-ilhas-pacifico.json`, `src/data/ilhasPacifico.json`, `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** vi Taiti, Vanua Levu e Ilha de Páscoa na tela do celular simulado. Nenhum nome se repete em nenhum dos 19 idiomas. Todas as etapas do `npm run check` passaram (412 testes). Durante a rodada escrevi por engano por cima de `scripts/dados/build-ilhas.mjs`; o original estava no git e foi restaurado igual.
- **Commit:** "Ilhas do Pacífico só com as conhecidas".

### Rodada 229 — Penínsulas famosas que faltavam
- **O que mudou:** o quiz de penínsulas ganhou a Península Ibérica, a Anatólia, a Jutlândia e a Bretanha. O Cabo Chelyuskin deixou de ser pergunta. São 38 penínsulas.
- **Por quê:** a fonte marca essas quatro como planalto ou região, e por isso o quiz não as pegava. E Chelyuskin é um cabo, dentro da península de Taimir, que já é pergunta.
- **O que ficou de fora:** a Península Itálica e a do Sinai não têm contorno na fonte.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`, `data/fontes/wikidata-relevo.json`, `src/extras/lugares.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** vi a Ibérica, a Jutlândia e a Anatólia na tela do celular simulado; a Bretanha só foi conferida pelo teste. Nenhum nome se repete nos 19 idiomas. Todas as etapas do `npm run check` passaram (412 testes).
- **Commit:** "Penínsulas famosas que faltavam no quiz".

### Rodada 230 — Cordilheiras que não eram cordilheiras (versão 0.100.0)
- **O que mudou:** a geleira Vatnajökull e a região de Hadramaute saíram das perguntas de cordilheira, e o planalto de Tassili n'Ajjer saiu das de deserto. "Monte Wuyi" virou "Montes Wuyi". Em uzbeque, o animal "TAKIN" deixou de aparecer em maiúsculas.
- **Por quê:** a fonte põe esses três lugares na categoria errada, e o quiz perguntava "que cordilheira é essa?" mostrando uma geleira.
- **Versão:** 0.100.0 (código 129 no Android), com APK e exe novos.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `scripts/dados/build-nomes-simbolos.mjs`, `src/data/lugares.json`, `src/data/fisica.json`, `src/data/nomesSimbolos.json`, `src/extras/lugares.test.ts`, `DATA_SOURCES.md` e os arquivos de versão.
- **Verificação:** li as listas de cordilheiras, desertos e mares que viram pergunta. Todas as etapas do `npm run check` passaram (412 testes). Não vi a mudança na tela.
- **Commit:** "Cordilheiras e desertos só com o que é (0.100.0)".

### Rodada 231 — Fim da revisão de cidades mostra os erros
- **O que mudou:** a revisão de cidades agora termina com uma tela de resultado: quantas você acertou, quais errou com o estado certo ao lado, e o botão "Treinar só os erros".
- **Por quê:** depois da última cidade, a revisão fechava sem dizer nada. Os outros quizzes já mostravam o placar e os erros.
- **O que ficou de fora:** quem erra o primeiro palpite e acerta depois também entra na lista de erros, porque a resposta não vale ponto. O treino dos erros volta a registrar a resposta, como nos outros quizzes.
- **Arquivos:** `src/estudo/Estudo.tsx` e `src/telas.test.tsx`.
- **Verificação:** joguei três cidades desistindo de todas, na tela do celular simulado, e vi o placar, a lista e o treino. O teste cobre também uma rodada com um acerto. Todas as etapas do `npm run check` passaram (412 testes).
- **Commit:** "Revisão de cidades mostra os erros no fim".

### Rodada 232 — Museu e hotel não são cidade
- **O que mudou:** 83 lugares saíram dos quizzes de cidades, em 39 países, porque o próprio nome diz que não são cidades. Exemplos: "Museum" (Líbia), "Solti Hotel" (Nepal), "Maqin County" (China), nove resorts do Egito e distritos de Almaty e Zurique. Entraram 14 cidades no lugar.
- **Por quê:** o jogador precisava achar no mapa um museu ou um distrito como se fosse cidade.
- **O que ficou de fora:** os distritos de Budapeste continuam, porque ali o estado é a própria cidade, como em Berlim. Campos de refugiados, missões e fazendas que viraram vila também continuam. Taher (Argélia) só existia na lista como "District of Taher" e ficou sem a cidade. Um nome estranho sem palavra que o denuncie ainda pode ter escapado.
- **Arquivos:** `scripts/dados/build-estados-america.mjs`, 39 arquivos de `src/data/estadosAmerica/`, `src/data/partesPaises.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** comparei as listas de antes e depois e li todos os nomes que saíram e entraram. Todas as etapas do `npm run check` passaram (413 testes). Não abri na tela.
- **Commit:** "Museu, hotel e distrito fora dos quizzes de cidades".

### Rodada 233 — Treinar só os erros nos quizzes de ordem
- **O que mudou:** no fim de "Ordem por população" e "Ordem por área" aparece o botão "Treinar só os erros". Ele repete só os grupos de quatro países que saíram com erro, embaralhados.
- **Por quê:** os quizzes de escolha já tinham esse botão, e estes dois só mostravam a lista de erros.
- **O que ficou de fora:** os quizzes de tocar no mapa, como os membros da União Europeia. Ali o erro é um país que não pertence ao grupo, então não há pergunta para repetir.
- **Arquivos:** `src/extras/Extras.tsx` e `src/telas.test.tsx`.
- **Verificação:** o teste dos dois quizzes agora joga até o fim e abre o treino dos erros. Todas as etapas do `npm run check` passaram (413 testes). Vi "Ordem por população" na tela, em tamanho de celular.
- **Commit:** "Treinar só os erros nos quizzes de ordem".

### Rodada 234 — Erro da revisão de cidades guardado na hora
- **O que mudou:** na revisão de cidades, o primeiro palpite errado já fica guardado como erro. Antes, só ficava se o jogador acertasse depois ou tocasse em "Desistir".
- **Por quê:** quem errava e saía da tela não tinha o erro contado na revisão.
- **O que ficou de fora:** nada mudou na contagem. Acertar depois de errar continua valendo como erro.
- **Arquivos:** `src/estudo/Estudo.tsx` e `src/telas.test.tsx`.
- **Verificação:** o teste da revisão agora erra uma cidade, confere o registro, acerta e confere de novo. Todas as etapas do `npm run check` passaram (413 testes). Não abri na tela, porque a aparência não mudou.
- **Commit:** "Erro da revisão de cidades guardado na hora".

### Rodada 235 — O aviso de erro diz qual foi o erro
- **O que mudou:** quando uma tela quebra, embaixo do botão "Tentar de novo" aparece a mensagem do erro, como "TypeError: ...".
- **Por quê:** o aviso não dizia nada, e quem joga no celular não tinha o que copiar ou fotografar para relatar o problema.
- **O que ficou de fora:** a mensagem vem do navegador, quase sempre em inglês, e não é traduzida. Erros que não derrubam a tela continuam sem aviso.
- **Arquivos:** `src/components/Protecao.tsx` e `src/telas.test.tsx`.
- **Verificação:** o teste do aviso agora confere a mensagem. Provoquei um erro de propósito no app compilado e vi o aviso em tamanho de celular. Todas as etapas do `npm run check` passaram (413 testes).
- **Commit:** "O aviso de erro diz qual foi o erro".

### Rodada 236 — Segunda limpeza dos nomes de cidade
- **O que mudou:** 43 registros que não são cidade saíram dos quizzes. Entre eles, 14 centros de detenção do Uruguai, uma loja de empilhadeiras no Vietnã, uma torre de celular no Butão e siglas soltas na Rússia. Outras 56 cidades tiveram o nome arrumado, quase todas porque começavam com minúscula, como "les Escaldes" e "tobruk city". Nenhuma cidade nova entrou.
- **Por quê:** a rodada 232 tirou museus e hotéis, mas sobravam registros assim, alguns entre os 20 maiores do estado.
- **O que ficou de fora:** aldeias numeradas de Papua-Nova Guiné ("Gena Number 2") e nomes duplos como "Biel/Bienne", que são nomes de verdade. Alguns nomes arrumados continuam estranhos, como "Tobruk city". A fonte não traz população para muitos deles.
- **Arquivos:** `scripts/dados/build-estados-america.mjs`, 30 arquivos de `src/data/estadosAmerica/`, `src/data/partesPaises.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** li a lista de tudo que saiu e entrou, e conferi que nenhuma tradução perdeu a cidade dela. O teste agora confere que nenhum nome começa com minúscula. Todas as etapas do `npm run check` passaram (413 testes). Não abri na tela.
- **Commit:** "Segunda limpeza dos nomes de cidade".

### Rodada 237 — A pesquisa acha cidades
- **O que mudou:** a pesquisa agora encontra 1.918 cidades com 300 mil habitantes ou mais, em 148 países. Quem digita "Campinas" vê "Brasil · Quiz das cidades" e abre a tela das cidades do Brasil.
- **Por quê:** antes, a busca só conhecia países, capitais e estados, e uma cidade comum não trazia nada.
- **O que ficou de fora:** cidades menores, para o app não carregar uma lista enorme na abertura. A busca usa o nome que o quiz mostra, então "Munich" acha e "München" ou "Munique" não. Se o quiz de cidades do país estiver bloqueado, a tela abre com o cadeado e a explicação de como liberar.
- **Arquivos:** `src/App.tsx`, `src/data/cidadesGrandes.json` (novo, 23 KB), `src/data/partesPaises.test.ts`, `src/telas.test.tsx` e `DATA_SOURCES.md`.
- **Verificação:** dois testes novos ou ampliados: a lista em dia com os dados, e a busca por "Guarulhos". Todas as etapas do `npm run check` passaram (415 testes). Na tela, em tamanho de celular, busquei Santos, Cali, Osaka, Munich e Campinas, e abri o resultado de Campinas.
- **Commit:** "A pesquisa acha cidades".

### Rodada 238 — Antártida vista do polo e cordilheiras inteiras
- **O que mudou:** os Montes Transantárticos e os Gates Ocidentais, que vinham em dois pedaços, agora são uma cordilheira só. Os lugares da Antártida (cordilheiras, penínsulas e mares) aparecem num mapa visto do polo sul, com o continente inteiro e a ponta da América do Sul.
- **Por quê:** os Transantárticos podiam cair duas vezes na mesma rodada, cada vez com meio desenho, e os Gates Ocidentais estavam sem a ponta sul. No mapa comum, a Antártida virava um risco no pé da tela.
- **O que ficou de fora:** os mares do Ártico continuam no mapa comum, onde aparecem achatados no alto. No Mar de Ross ainda se vê uma linha fina na emenda dos 180°.
- **Arquivos:** `scripts/dados/build-lugares.mjs`, `src/data/lugares.json`, `src/data/fisica.json`, `src/extras/Extras.tsx`, `src/extras/lugares.test.ts` e `DATA_SOURCES.md`.
- **Verificação:** comparei os dados de antes e depois: só as três cordilheiras mudaram. Um teste novo confere que nenhuma vem repetida. Todas as etapas do `npm run check` passaram (415 testes). Vi na tela os Transantárticos, os Gates Ocidentais e o Mar de Ross.
- **Commit:** "Antártida vista do polo e cordilheiras inteiras".

### Rodada 239 — Ártico sem achatar e oceanos sem riscos
- **O que mudou:** nos quizzes de mapa, todo lugar acima de 60° de latitude norte aparece num mapa centrado nele, com a forma de verdade. Vale para mares, baías, lagos, penínsulas e cordilheiras, como o Mar de Kara, a Baía de Baffin e os Montes Chersky. Os oceanos e mares perderam o contorno, e com ele os riscos que apareciam no meio.
- **Por quê:** o mapa comum achatava o norte, e o Oceano Ártico virava uma faixa fina no alto da tela.
- **O que ficou de fora:** os recortes retos dos mares, como o do Ártico, vêm assim da fonte.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** desenhei os 24 lugares mais ao norte e olhei um por um. No app, em tamanho de celular, vi o Mar de Laptev, o Oceano Ártico e o Atlântico. Todas as etapas do `npm run check` passaram (415 testes).
- **Commit:** "Ártico sem achatar e oceanos sem riscos".

### Rodada 240 — A pesquisa não repete o mesmo estado (0.101.0)
- **O que mudou:** quando a pesquisa acha um estado, mostra o nome dele uma vez só, no idioma do jogo. Antes, "osaka" trazia "Osaka, Ōsaka Prefecture", e "bavaria" mostrava o nome em inglês. A versão subiu para 0.101.0.
- **Por quê:** o nome em inglês e a sigla entravam na lista como se fossem outros estados.
- **O que ficou de fora:** nada mudou no que a pesquisa encontra. Sigla e nome em inglês continuam valendo.
- **Arquivos:** `src/data/nomesEstadosAmerica.ts`, `src/App.tsx`, `src/data/estadosPorPais.test.ts` e os quatro arquivos com o número da versão.
- **Verificação:** o teste agora confere "osaka", "bavaria" e "california". Todas as etapas do `npm run check` passaram (415 testes). O APK e o exe são gerados depois deste commit.
- **Commit:** "A pesquisa não repete o mesmo estado (0.101.0)".

### Rodada 241 — Terceira limpeza dos nomes de cidade
- **O que mudou:** nomes com resto do cadastro da fonte ficaram limpos. "Inspección de Policía Puerto Nuevo", na Colômbia, agora é "Puerto Nuevo", e "Tobruk city" é "Tobruk". Também saíram registros que não são cidades: associações de bairro da Bolívia, dois setores industriais do Brasil, uma aldeia SOS do Burundi, uma aldeia-escola de Israel e uma área de hortas da Áustria. Ao todo, 34 nomes deixaram de aparecer, e 18 entraram, quase todos os mesmos lugares com o nome limpo.
- **Por quê:** esses nomes confundiam nos quizzes de cidades e eram impossíveis de digitar.
- **O que ficou de fora:** os "Kilómetro 20" da Costa Rica e os acampamentos de refugiados da Argélia, que são lugares de verdade. Também ficaram os nomes em duas línguas, como "Racines - Ratschings".
- **Arquivos:** `scripts/dados/build-estados-america.mjs`, dez arquivos de `src/data/estadosAmerica`, `src/data/cidadesRepetidas.json` e `src/data/partesPaises.test.ts`.
- **Verificação:** comparei as listas antes e depois. O teste agora barra "city", "village" e "Inspección de Policía". Todas as etapas do `npm run check` passaram (415 testes). Não olhei na tela.
- **Commit:** "Terceira limpeza dos nomes de cidade".

### Rodada 242 — Resultados da pesquisa à vista
- **O que mudou:** ao digitar na pesquisa, os quizzes achados aparecem logo abaixo do campo, e os filtros descem. Com o campo vazio, a tela continua como era.
- **Por quê:** no celular, os filtros enchiam a tela. Quem digitava não via nenhum resultado sem rolar.
- **O que ficou de fora:** uma palavra muito comum, como "cidades", ainda traz 196 resultados, e os filtros ficam bem abaixo deles.
- **Arquivos:** `src/pesquisa/Pesquisa.tsx` e `src/telas.test.tsx`.
- **Verificação:** vi na tela, em tamanho de celular, digitando "osaka": os dois resultados aparecem e o cursor continua no campo. Também confirmei ali a mudança da rodada 240. Todas as etapas do `npm run check` passaram (415 testes).
- **Commit:** "Resultados da pesquisa à vista".

### Rodada 243 — O modo escolhido fica amarelo
- **O que mudou:** antes de jogar, o modo marcado agora fica amarelo, a mesma cor usada na pesquisa. A frase "Toque em um modo para escolhê-lo. Jogar começa com o modo marcado." saiu, nos 19 idiomas. A cor nova vale também para o usuário atual, para as abas do histórico e para a etapa escolhida no modo estudo.
- **Por quê:** a marca era só um contorno fino, fácil de confundir com o do teclado, e por isso a tela precisava de duas linhas de explicação.
- **O que ficou de fora:** o jeito de jogar é o mesmo: escolher o modo e tocar em Jogar.
- **Arquivos:** `src/index.css`, `src/App.tsx` e os 19 arquivos de idioma em `src/i18n`.
- **Verificação:** vi a tela de modos em tamanho de celular, nos temas claro e escuro. Não vi as telas de usuários, histórico e estudo. Todas as etapas do `npm run check` passaram (415 testes).
- **Commit:** "O modo escolhido fica amarelo".

### Rodada 244 — Mapas inteiros ao abrir e arraste mais leve
- **O que mudou:** no celular em pé, o mapa abre com todos os países do quiz na largura da tela. Na Europa, Espanha, Portugal, Irlanda e Islândia abriam cortados ou fora da tela; na Ásia, 22 países. Arrastar agora move uma imagem pronta, e o mapa só é redesenhado quando o dedo solta.
- **Por quê:** pedido do usuário em 2026-12-23: enquadramento errado e jogo travado.
- **O que ficou de fora:** a Rússia continua aparecendo só em parte no quiz da Europa, porque inteira deixaria os outros países minúsculos. Territórios distantes, como a Guiana Francesa e os Açores, também ficam fora da abertura. O mapa-múndi não ficou mais rápido.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/GeoMap.css`, `src/components/mapaGeometria.ts` e `src/components/mapaGeometria.test.ts`.
- **Verificação:** celular simulado (360x740, processador 6x mais lento, sem placa de vídeo), em todos os continentes, no mundo, no estudo, no domínio e em quizzes de membros e vizinhos; três mapas também em tamanho de computador. No arraste da Europa, a pintura caiu de cerca de 580 para 70 ms; o computador já fazia 59 quadros por segundo antes, então a lentidão do celular não foi reproduzida. Não testei num celular de verdade. Todas as etapas do `npm run check` passaram (417 testes).
- **Commit:** "Mapas inteiros ao abrir e arraste mais leve".

### Rodada 245 — Toque em ilhota sem círculos invisíveis
- **O que mudou:** o mapa-múndi tinha 1.497 círculos invisíveis, um por ilhota, só para o dedo acertar ilhas pequenas. Agora, na hora do toque, o jogo calcula qual ilhota está mais perto. Isso passou a valer também quando a pessoa arrasta o mundo para o lado, onde a ajuda não existia.
- **Por quê:** o usuário pediu mais fluidez, e os círculos pesavam no arraste e ao redesenhar.
- **O que ficou de fora:** montar as camadas do mapa-múndi ainda custa cerca de 690 ms por gesto na simulação. A causa não foi achada, mas o mapa já fica em 58 quadros por segundo. No computador, o cursor não vira mais mãozinha no mar em volta da ilhota.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/GeoMap.css`, `src/components/mapaGeometria.ts` e `src/components/mapaGeometria.test.ts`.
- **Verificação:** toques simulados ao lado de ilhas na Oceania e no mundo arrastado: Samoa, Nauru, Vanuatu, Ilhas Marshall e Timor-Leste responderam. No arraste do mundo, o quadro mais lento foi de 67 para 33 ms. Não testei num celular de verdade. Todas as etapas do `npm run check` passaram (419 testes).
- **Commit:** "Toque em ilhota sem círculos invisíveis".

### Rodada 246 — Seicheles e Equador abrem em bom tamanho
- **O que mudou:** no quiz de regiões de Seicheles, as Ilhas Exteriores agora ficam num quadrinho sobre o mar, como as Canárias no mapa da Espanha. No Equador, Galápagos ganhou o mesmo quadrinho.
- **Por quê:** uma ilha distante encolhia o mapa inteiro. Em Seicheles, as outras 25 regiões abriam até 17 vezes menores do que caberiam na tela; no Equador, quase 3 vezes.
- **O que ficou de fora:** o quadro de Seicheles mostra só o atol maior, porque as Ilhas Exteriores se espalham por mais de mil quilômetros. Micronésia, Tonga, Guiné Equatorial e Granada têm um problema parecido, porém menor (cerca de 2 vezes).
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/mapaGeometria.test.ts` e `src/components/enquadrarPais.test.ts`.
- **Verificação:** calculei o enquadramento de todos os países com três ou mais regiões. Vi Seicheles, Equador e Espanha em tamanho de celular. O teste confere que os quadros não cobrem terra. Todas as etapas do `npm run check` passaram (419 testes).
- **Commit:** "Seicheles e Equador abrem em bom tamanho".

### Rodada 247 — Mapas abrem mais rápido no celular
- **O que mudou:** ao abrir um mapa, cada país era medido várias vezes. Agora a medida é feita uma vez e reaproveitada. Além disso, o contorno muito detalhado só entra quando o zoom na tela pede: no celular, a Europa abria com 430 mil pontos e agora abre com 172 mil.
- **Por quê:** o usuário relatou 2 a 3 segundos de demora. Numa simulação de celular lento, o jogo congelava por esse tempo ao abrir um mapa.
- **O que ficou de fora:** ainda há de 1 a 1,7 segundo de espera nessa simulação, quase toda para calcular o desenho dos países.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts` e `src/components/mapaGeometria.test.ts`.
- **Verificação:** com o processador 6 vezes mais lento, antes e depois: mundo 2,8 → 1,7 s; Europa 2,3 → 1,2 s; Ásia 1,9 → 1,0 s; Espanha 2,2 → 1,4 s; Domínio Europa 2,4 → 1,4 s. O enquadramento dos mapas saiu igual ao de antes, e vi cinco mapas em tamanho de celular. Não testei num celular de verdade. Todas as etapas do `npm run check` passaram (420 testes).
- **Commit:** "Mapas abrem mais rápido no celular".

### Rodada 248 — Modo estudo e Mais quizzes abrem sem espera
- **O que mudou:** enquanto a pessoa está na tela inicial, o app já prepara o mapa dos países e as telas pesadas, uma por vez. Antes ele baixava só uma parte e deixava o resto para a hora do toque.
- **Por quê:** num celular lento simulado, o Modo estudo levava 2 segundos para aparecer, e o Mais quizzes, 1,1 segundo.
- **O que ficou de fora:** quizzes com mapa, como Lagos, ainda levam cerca de 1,4 segundo, e o Desafio diário, cerca de 1 segundo. A preparação ocupa o celular por até 0,3 segundo, uma vez, logo depois de abrir o app.
- **Arquivos:** `src/App.tsx`.
- **Verificação:** com o processador 6 vezes mais lento, antes e depois: Modo estudo 2,0 → 0,35 s; Mais quizzes 1,1 → 0,4 s. Tocando só 1,5 segundo depois de abrir o app, o Modo estudo leva 0,6 s. Não testei num celular de verdade. Todas as etapas do `npm run check` passaram (420 testes).
- **Commit:** "Modo estudo e Mais quizzes abrem sem espera".

### Rodada 249 — Guiné Equatorial e Micronésia abrem maiores
- **O que mudou:** no quiz de regiões da Guiné Equatorial, a ilha de Annobón foi para um quadrinho sobre o mar, e o resto do país abre com quase o dobro do tamanho. Na Micronésia, Yap ganhou o mesmo quadrinho, e o mapa abre cerca de uma vez e meia maior.
- **Por quê:** uma ilha distante encolhia o mapa inteiro (pendência da rodada 246).
- **O que ficou de fora:** Tonga e Granada ficam como estavam. Em Tonga, o quadro ia parar embaixo da barra do topo. Em Granada, as três ilhas já aparecem em bom tamanho. As ilhas da Micronésia continuam minúsculas, porque o país é quase todo mar.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/mapaGeometria.test.ts` e `src/components/enquadrarPais.test.ts`.
- **Verificação:** fotografei em tamanho de celular 21 quizzes de "Mais quizzes", e em todos os que têm mapa o lugar perguntado aparece inteiro. Fotografei também 8 mapas de regiões de ilhas. O mini-mapa do canto cobre parte do país em cerca de 4 países; os outros cantos seriam piores. Todas as etapas do `npm run check` passaram (420 testes).
- **Commit:** "Guiné Equatorial e Micronésia abrem maiores".

### Rodada 250 — Mapas dos Mais quizzes abrem mais rápido (versão 0.102.0)
- **O que mudou:** nos quizzes de "Mais quizzes" com mapa, o app desenha só os países e lagos perto do lugar perguntado. Num celular lento simulado, Lagos passou de 1,3 para 0,6 segundo, Rios de 1,4 para 0,6, Desertos de 1,0 para 0,3 e Nomear no mapa de 0,8 para 0,4.
- **Por quê:** cada pergunta calculava o mundo inteiro para mostrar um pedaço, e a tela ficava parada nesse tempo.
- **O que ficou de fora:** Ilhas do Pacífico continua em cerca de 1,2 segundo, porque o mapa mostra quase meio mundo.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/extras/Extras.tsx`, `src/extras/pertoDoQuadro.test.ts` (novo) e os arquivos de versão (`package.json`, `package-lock.json`, `android/app/build.gradle`, `README.md`).
- **Verificação:** o teste novo percorre todos os lugares e países e confere que nenhum país visível some do mapa. Fotografei 7 quizzes em tamanho de celular, e os mapas saem completos. Todas as etapas do `npm run check` passaram. O APK e o exe desta versão são gerados depois do commit.
- **Commit:** "Mapas dos Mais quizzes abrem mais rápido (0.102.0)".

### Rodada 251 — Próxima pergunta sem travar nos Mais quizzes
- **O que mudou:** em Ilhas do Pacífico, tocar em "Próxima" travava cerca de 1 segundo a cada pergunta num celular lento simulado; agora leva cerca de 0,3. Em Nomear no mapa, a cor da resposta aparece em cerca de 0,02 segundo, e antes levava de 0,1 a 0,26.
- **Por quê:** o mapa bem aberto era desenhado com detalhes pequenos demais para ver, e o mapa de Nomear era refeito a cada toque na resposta.
- **O que ficou de fora:** nesses mapas abertos, lagos com menos de 2 graus de altura (uns 5 pixels) não são mais desenhados. Nos outros mapas nada muda.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** medi 5 perguntas seguidas em cada quiz, antes e depois, e fotografei 7 mapas em tamanho de celular. Todas as etapas do `npm run check` passaram (421 testes).
- **Commit:** "Próxima pergunta sem travar nos Mais quizzes".

### Rodada 252 — Placar numa linha só e nota fora do mini-mapa
- **O que mudou:** no celular, o placar do quiz de clicar fica numa linha só. No Mundo inteiro, com 199 países, ele quebrava em duas. Para caber, a palavra "Progresso:" some em telas de até 420 px, e fica só "3/199"; o leitor de tela continua lendo a palavra. A nota de disputa (como "Gibraltar, Ceuta e Melilha", na Espanha) não passa mais por cima do mini-mapa.
- **Por quê:** os dois defeitos apareceram nas fotos em tamanho de celular.
- **O que ficou de fora:** medi também a demora do toque num país: de 0,02 a 0,16 segundo num celular lento simulado, sem nada a corrigir. O mapa-múndi abre centrado no Pacífico por decisão antiga do projeto, para não cortar países; se deve mudar, é o usuário quem decide.
- **Arquivos:** `src/game/ClickGame.tsx`, `src/game/ClickGame.css` e `src/game/JogoTela.css`.
- **Verificação:** fotografei o Mundo e a Espanha em 360 px. Medi o placar com 199/199, 99 erros, mais de uma hora de jogo e as palavras mais longas de outros idiomas: cabe em todos. Todas as etapas do `npm run check` passaram (421 testes).
- **Commit:** "Placar numa linha só e nota fora do mini-mapa".

### Rodada 253 — Mapas do Modo estudo com a região grande e os vizinhos inteiros
- **O que mudou:** no Modo estudo, o mapa abre na região estudada, que antes ocupava um canto. Todos os países em volta aparecem em verde escuro. O cinza de "novo" ficou mais escuro, para as ilhas não sumirem no mar.
- **Por quê:** faltavam vizinhos no mapa. A Ásia Central aparecia sem Rússia e China, e o Caribe sem México, Estados Unidos e Brasil. O estudo escolhia os vizinhos pelo centro de cada país e perdia os grandes.
- **O que ficou de fora:** desenhar mais países custa tempo. No celular lento simulado, a Ásia Central passou de 0,7 para 1,2 segundo para abrir. Com os países distantes em contorno leve, o Caribe leva 0,8 e a Polinésia 0,9. As ilhas da Polinésia e da Micronésia continuam minúsculas, porque a região é quase toda mar.
- **Arquivos:** `src/estudo/Estudo.tsx`, `src/estudo/faixaDaRegiao.test.ts` (novo) e `src/index.css`.
- **Verificação:** fotografei 10 regiões do estudo e as telas do Domínio, que usa o mesmo cinza, em tamanho de celular. Todas as etapas do `npm run check` passaram.
- **Commit:** "Estudo: região grande e vizinhos inteiros no mapa".

### Rodada 254 — Mapas de continente e de país abrem mais rápido
- **O que mudou:** nos mapas de continente, de regiões de um país, do Domínio e do estudo, os países longe da região usam o contorno leve. No celular lento simulado, a África passou de 1,03 para 0,79 segundo para abrir, a Oceania de 1,06 para 0,76, a Ásia de 1,19 para 1,04 e a Europa de 1,33 para 1,25. No estudo, a Ásia Central passou de 1,17 para 0,99.
- **Por quê:** o jogo desenhava o mundo inteiro em detalhe só para servir de fundo.
- **O que ficou de fora:** Europa e Ásia ainda levam mais de 1 segundo, porque os próprios países do quiz têm muitos detalhes. Quem aproxima muito um país distante vê um contorno mais simples.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaLeve.ts`, `src/components/fundoLeve.test.ts` (novo) e `src/estudo/Estudo.tsx` (a regra saiu de lá e foi para o mapa).
- **Verificação:** comparei 7 mapas antes e depois em tamanho de celular, e a olho nu são iguais. Todas as etapas do `npm run check` passaram.
- **Commit:** "Mapas de continente e de país abrem mais rápido".

### Rodada 255 — Ilhas minúsculas visíveis nos mapas
- **O que mudou:** países de ilhas minúsculas, como Kiribati, Ilhas Marshall, Micronésia, Tonga e Maldivas, agora aparecem como pontos na cor do país, com uma borda escura fina. Vale nos quizzes de continente, no Mundo inteiro e no Modo estudo. Com zoom, cada ilha mostra a forma real.
- **Por quê:** as ilhas tinham menos de 1 pixel no celular. O quiz da Oceania pedia para tocar em países que não dava para ver, e a cor da resposta também não aparecia.
- **O que ficou de fora:** países pequenos em terra firme, como Mônaco e Luxemburgo, continuam iguais. Os mapas de regiões de um país (como os estados da Micronésia) também.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/GeoMap.css`, `src/components/mapaGeometria.ts` e `src/components/lupa.test.ts`.
- **Verificação:** fotografei Oceania, América Central, Ásia, Mundo e três regiões do estudo em tamanho de celular, mais as cores de resposta e o mapa aproximado. Medi a abertura e o arraste depois da mudança. Todas as etapas do `npm run check` passaram.
- **Commit:** "Ilhas minúsculas visíveis nos mapas".

### Rodada 256 — Fundo dos mapas mais leve de verdade
- **O que mudou:** os países de fundo distantes agora usam o contorno simples também no momento em que o mapa abre. "Distante" passou a ser medido país por país. O traço do fundo ficou um pouco mais grosso.
- **Por quê:** a rodada 254 trocava o contorno só para o mapa aproximado, e ao abrir ainda valia o pesado. Na Oceania, que cruza a linha de data, quase o mundo todo contava como perto. O traço mais grosso fecha frestas claras que apareciam entre um vizinho detalhado e um distante.
- **Resultado:** o desenho do fundo caiu de 32% a 41% nos quatro continentes medidos. Num celular lento simulado, a Oceania foi de cerca de 1,07 para 0,88 s e a Europa de 1,09 para 0,93 s. Ásia e África não mudaram de forma clara.
- **O que ficou de fora:** com bastante zoom num país distante do quiz, as frestas ainda podem aparecer.
- **Arquivos:** `src/components/mapaLeve.ts`, `src/components/fundoLeve.test.ts` e `src/components/GeoMap.css`.
- **Verificação:** medi a versão da rodada 254 e a nova alternadas, e comparei fotos de 6 mapas. Todas as etapas do `npm run check` passaram.
- **Commit:** "Fundo dos mapas mais leve ao abrir".

### Rodada 257 — Portugal maior no quiz dos distritos
- **O que mudou:** no mapa de Portugal, o continente ficou 1,5 vez maior. Os quadros dos Açores e da Madeira foram para mais perto do litoral e mostram as ilhas na metade da escala.
- **Por quê:** na escala do continente, os Açores são mais largos que Portugal. Os 18 distritos ficavam numa faixa estreita no canto da tela, difíceis de tocar.
- **O que ficou de fora:** a régua de distância vale para o continente, não para as ilhas dentro dos dois quadros.
- **Arquivos:** `src/components/mapaGeometria.ts` e `src/components/mapaGeometria.test.ts`.
- **Verificação:** comparei fotos em tamanho de celular, nos modos clicar e digitar. O teste confere que os quadros ficam no mar, sem cobrir um ao outro, e que o país ocupa mais de 30% da largura. Todas as etapas do `npm run check` passaram.
- **Commit:** "Portugal maior no quiz dos distritos".

### Rodada 258 — Ilhas visíveis também nos quizzes de estados
- **O que mudou:** as ilhas minúsculas agora aparecem como pontos com borda escura também nos mapas de um país só. Ajudou mais nas Maldivas e na Micronésia, e em algumas ilhas de Tonga, Bahamas e Vanuatu.
- **Por quê:** a rodada 255 fez isso só nos mapas de continente e do mundo. No quiz da Micronésia, três dos quatro estados quase não apareciam.
- **Como:** o jogo compara ilha por ilha para saber se ela encosta em outra região. Antes comparava o retângulo do atol inteiro, e metade das Maldivas ficava de fora.
- **O que ficou de fora:** Maldivas, Vanuatu e Tonga ainda abrem com ilhas atrás da barra de cima ou na borda de baixo. A ilha de Yap, dentro do quadro da Micronésia, continua pequena.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** comparei fotos de 8 países de ilhas e conferi Oceania e América Central de novo. As Maldivas abrem em cerca de 1 s no celular lento simulado. Todas as etapas do `npm run check` passaram.
- **Commit:** "Ilhas visíveis nos quizzes de estados".

### Rodada 259 — Países de ilhas abrem inteiros
- **O que mudou:** no quiz de estados, Vanuatu, Ilhas Marshall, Maldivas, Ilhas Salomão, Fiji, Japão e São Vicente e Granadinas abrem com todos os arquipélagos na tela. Chile, Grécia e Colômbia afastaram um pouco (cerca de 5%).
- **Por quê:** o enquadramento media só a maior ilha de cada estado. Nas Ilhas Marshall apareciam duas ilhas soltas, e o sul de Vanuatu ficava na borda de baixo.
- **Como:** quando a maior ilha tem menos de 60% da área do estado, o estado inteiro conta. Quando há uma parte dominante, só ela conta, para uma ilhota distante não encolher o mapa. Por isso Noruega, Dinamarca e Costa Rica não mudaram.
- **O que ficou de fora:** em São Vicente, a ilha principal ficou com metade do tamanho, para caberem as Granadinas, e o mini-mapa cobre um pedaço dela.
- **Arquivos:** `src/components/mapaGeometria.ts` e `src/components/enquadrarPais.test.ts`.
- **Verificação:** calculei o efeito nos países com quiz de estados e comparei fotos de 8 deles. Todas as etapas do `npm run check` passaram.
- **Commit:** "Países de ilhas abrem inteiros no quiz de estados".

### Rodada 260 — Mini-mapa sai da frente do país (0.103.0)
- **O que mudou:** nos quizzes de estados do modo clicar, se o mini-mapa cobre uma região do quiz ao abrir, ele vai para o canto inferior esquerdo, desde que ali cubra menos. A versão passou para 0.103.0.
- **Por quê:** na Argentina, o mini-mapa escondia a província de Misiones inteira. Em São Vicente, cobria parte da ilha principal.
- **O que ficou de fora:** no modo digitar o mini-mapa continua em cima, porque embaixo fica a caixa de texto. Em São Vicente, ele ainda cobre metade de uma ilha pequena no sul.
- **Arquivos:** `src/components/MiniMapa.tsx`, `src/components/MiniMapa.css`, `src/components/mapaGeometria.ts` (a área de cada ilha é calculada uma vez só), `src/components/enquadrarPais.test.ts` e os arquivos com o número da versão.
- **Verificação:** comparei fotos de 8 países antes e depois e conferi os Estados Unidos. O mini-mapa só mudou de lugar na Argentina e em São Vicente. Todas as etapas do `npm run check` passaram.
- **Commit:** "Mini-mapa sai da frente do país (0.103.0)".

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

### Rodada 301 — O mini-mapa volta a sair de cima das regiões

- **O que mudou:** nos quizzes de estados, o mini-mapa desce de novo quando cobre uma região do quiz. Na Noruega, Svalbard aparece inteira.
- **Por quê:** erro criado na rodada 297. O mini-mapa conferia o que havia embaixo dele antes de o mapa entrar na tela, não achava nada e ficava parado. O exe 0.107.0 saiu com esse erro.
- **Tentado e desfeito:** usar a proporção certa também nos mapas de continente. Os países ficavam do mesmo tamanho na Europa e menores nos outros (até 15% na América do Sul).
- **Arquivos:** `src/components/MiniMapa.tsx`, `src/components/miniMapaDesce.test.tsx`.
- **Verificação:** fotos de 8 países em 360×740, e comparação com a versão anterior à rodada 297. O teste novo falha sem a correção. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Mini-mapa volta a sair de cima das regiões".

### Rodada 302 — Maurício e Palau aparecem grandes

- **O que mudou:** no quiz de regiões, as ilhas distantes ficam em quadros sobre o mar, como já era em Portugal e na Espanha. Em Maurício, são Agalega e Rodrigues. Em Palau, Sonsorol e Hatobohei.
- **Por quê:** as ilhas ficam a centenas de quilômetros e encolhiam o resto. As outras 14 regiões de Maurício cabiam num espaço do tamanho de um botão, impossível de acertar sem aproximar.
- **Para revisar:** a posição dos 4 quadros foi escolhida à mão. Os contornos continuam os da fonte. Hatobohei está na metade da escala e Sonsorol, três vezes maior.
- **O que ficou de fora:** Tonga, Fiji (Rotuma) e Antígua e Barbuda têm o mesmo problema, em grau menor.
- **Arquivos:** `src/components/mapaGeometria.ts` e os dois testes de enquadramento.
- **Verificação:** fotos dos dois países em 360×740 e 1280×720. O teste confere que nenhum quadro cobre terra nem outro quadro. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Maurício e Palau: ilhas distantes em quadros".

### Rodada 303 — Antígua e Barbuda aparece grande

- **O que mudou:** no quiz de regiões, Barbuda e Redonda ficam em quadros, e a ilha de Antígua, com 6 das 8 regiões, enche a largura da tela.
- **Por quê:** as duas ilhas distantes deixavam as 6 regiões espremidas num canto.
- **Para revisar:** a posição dos 2 quadros foi escolhida à mão. Barbuda está na metade da escala e Redonda, três vezes maior.
- **Junto:** o teste dos nomes de lugares dependia de sorteio e falhava de vez em quando. Agora sorteia até o nome aparecer.
- **O que ficou de fora:** Fiji e Tonga foram olhados e ficam como estão. Em Fiji, as ilhas principais já usam a largura; Tonga é espalhado por natureza.
- **Arquivos:** `src/components/mapaGeometria.ts`, os dois testes de enquadramento e `src/extras/nomesVias.test.ts`.
- **Verificação:** fotos em 360×740 e 1280×720. O teste confere que nenhum quadro cobre terra nem outro quadro. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Antígua e Barbuda: ilhas distantes em quadros".

### Rodada 304 — No modo digitar, o painel não cobre mais o mapa

- **O que mudou:** o painel do campo de texto fica sempre da mesma altura durante o jogo. O aviso de nome errado virou uma faixa acima do campo e some quando a pessoa volta a digitar. Com o teclado do celular aberto, a lista "Citados" sai, para sobrar mapa.
- **Por quê:** a cada erro o painel crescia 85 px e, no primeiro acerto, 45 px. Isso cobria o sul do mapa (a ponta do Chile e da Argentina), e o aviso antigo continuava na tela durante a nova tentativa.
- **O outro lado:** no celular, o mapa abre 45 px mais baixo do que antes, porque o lugar da lista já fica guardado. No computador, o tamanho é o mesmo.
- **Arquivos:** `src/game/TypeGame.tsx`, `src/game/TypeGame.css`, `src/game/JogoTela.css`.
- **Verificação:** medidas e fotos com 400, 640 e 740 px de altura, com letra grande, na desistência e em 1280×720. O painel ficou no mesmo lugar antes e depois do erro e do acerto. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Digitar: painel com altura fixa, sem cobrir o mapa".

### Rodada 305 — O resultado não cobre mais o mapa no computador

- **O que mudou:** no fim do quiz de clicar, com a tela deitada, a caixa "Fim de jogo" fica à direita e o mapa usa o resto da tela. No tablet em pé, o mapa encolhe para a metade de cima, como já era no celular.
- **Por quê:** a caixa abria no meio e cobria os países do quiz (Ásia Central), justamente quando a pessoa quer ver onde errou.
- **Conferido junto:** o mapa não pisca ao tocar em "Jogar de novo". Isso era uma dúvida desde a rodada 297.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** quizzes jogados até o fim em 1280×720, 740×360, 768×1024 e 360×740, e também Suriname e Bélgica em 1280×720. O celular em pé ficou igual. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Fim de jogo: resultado ao lado do mapa em tela deitada".

### Rodada 306 — Mapa maior nos quizzes de vizinhos e de membros

- **O que mudou:** nos quizzes "Países com fronteira com…" e nos de membros (União Europeia, Mercosul, OPEP), o mapa vai até o fim da tela. No celular em pé, os botões de zoom foram para o alto.
- **Por quê:** o mapa tinha altura fixa de 55% da tela e sobrava espaço vazio. Os botões cobriam países que a pessoa precisa tocar, como Turquia, Filipinas e Indonésia.
- **O outro lado:** a nota de território em disputa, que aparece embaixo do mapa, agora começa no fim da tela; é preciso rolar para ler.
- **Arquivos:** `src/perguntas/Perguntas.css`.
- **Verificação:** medidas e fotos em 360×740, 360×640 e 1280×720 (China), e fotos de Brasil, Alemanha e Rússia em 360×740. Em 360×640 o mapa ficou do mesmo tamanho. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Quizzes de vizinhos: mapa até o fim da tela".

### Rodada 307 — Medida geral do enquadramento, e nota de disputa à vista

- **Medida:** abri no tamanho de celular (360×740) os quizzes de clicar dos 193 países e os 17 de continente, sub-região e mundo, à procura de regiões que abrem atrás de botões ou fora da tela. Os 17 também foram medidos em 360×640 e no modo digitar, com 740 e com 400 px (teclado aberto).
- **Resultado:** nenhum país ou região abre escondido. Ficam em parte fora da tela, de propósito: a Rússia no mapa da Europa, os territórios de França e Holanda no Caribe, a Ilha de Páscoa (Chile) e Bornholm (Dinamarca).
- **O que mudou:** nos quizzes de vizinhos e de membros, a nota de território em disputa virou uma linha sobre o mapa, que abre com um toque, igual aos outros quizzes de mapa.
- **Por quê:** desde a rodada 306 ela começava no fim da tela, e só aparecia rolando.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** fotos da nota fechada e aberta em 360×740, 360×640 e 1280×720. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Quizzes de vizinhos: nota de disputa sobre o mapa".

### Rodada 308 — Aproximar o mapa trava menos

- **O que mudou:** ao aproximar com dois dedos, o mapa troca o contorno simples pelo detalhado. Os contornos detalhados agora são calculados antes, um por vez, com a tela parada.
- **Por quê:** o cálculo era feito de uma vez no fim do gesto e travava o mapa, principalmente em países recortados.
- **Medida (processador 6 vezes mais lento):** a maior travada do gesto, na Noruega e no Chile, caiu de 508–835 ms para 178–400 ms. O tempo de abrir o quiz não aumentou. O maior cálculo adiantado levou 126 ms, uma vez, na Rússia.
- **Medido junto:** o arraste ficou em 60 quadros por segundo (mediana) nos 8 países testados, entre eles Rússia e Canadá, que são os mais pesados.
- **Limite:** quem aproxima logo ao abrir, antes de os cálculos terminarem, ainda sente parte da travada.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** primeiro o computador ficou sem memória e a build falhou; repetido com tudo fechado, todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Mapa: contornos detalhados calculados com a tela parada".

### Rodada 309 — Cidades fáceis de ver no mapa

- **O que mudou:** nos quizzes com pontos no mapa (cidades), o ponto ainda sem resposta é verde-escuro com borda branca.
- **Por quê:** ele tinha o mesmo verde do estado, e só um fio branco mostrava onde tocar.
- **Medido junto:** nos quizzes de 10 cidades de 37 estados dos EUA, em 360×740, nenhuma cidade abre atrás de botões ou fora da tela.
- **O que ficou de fora:** em Kansas, Michigan, Minnesota, Colorado e Havaí, várias cidades abrem coladas. Abrir mais perto cortaria o estado, então quem joga aproxima com os dedos. Perto da borda, o nome da cidade errada pode sair cortado (Sterling Heights, em Michigan).
- **Arquivos:** `src/components/GeoMap.css`.
- **Verificação:** fotos de Michigan nos temas claro e escuro e com o mapa bege, antes e depois de responder. Todas as etapas do `npm run check` passaram (438 testes; os testes foram repetidos com menos processos, porque o computador estava sem memória).
- **Commit:** "Cidades: pontos escuros, fáceis de ver".

### Rodada 310 — Nome do erro sempre dentro da tela (versão 0.108.0)

- **O que mudou:** ao tocar numa cidade ou região errada perto da borda do mapa, o nome dela é puxado para dentro da tela.
- **Por quê:** o nome saía cortado (Sterling Heights, em Michigan, passava 20 px da borda). Só o nome da resposta revelada tinha esse cuidado.
- **Arquivos:** `src/components/rotulos.ts`, `src/components/GeoMap.tsx`; versão em `package.json`, `package-lock.json`, `README.md` e `android/app/build.gradle` (código 137).
- **Verificação:** o mesmo toque medido na versão antiga e na nova, em 360×740. Todas as etapas do `npm run check` passaram (438 testes). APK e exe gerados depois do commit.
- **Commit:** "Versão 0.108.0: nome do erro sempre dentro da tela".

### Rodada 311 — O toque marca a cidade mais perto do dedo

- **O que mudou:** nos quizzes de clicar em cidades, o jogo marca a cidade mais perto do toque, mesmo quando os pontos se cobrem.
- **Por quê:** com cidades coladas, valia o ponto desenhado por cima. Tocar em Detroit marcava Dearborn e contava erro.
- **Medido:** 34 toques simulados em cidades coladas de Michigan, Minnesota e Kansas. Antes, 17 marcaram a cidade mais perto; agora, 30. Nos outros 4, dois marcaram outra cidade perto de Warren (Michigan) e dois não mostraram erro.
- **Medido junto:** os 13 estados dos EUA que faltavam e as 13 províncias e territórios do Canadá abrem sem cidade escondida atrás de botões ou fora da tela.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** os mesmos toques na versão antiga e na nova, em 360×740. Todas as etapas do `npm run check` passaram (438 testes). Não testado em celular de verdade.
- **Commit:** "Cidades: o toque marca a mais perto do dedo".

### Rodada 312 — Fim de jogo: botões de zoom não cobrem mais o mapa

- **O que mudou:** no celular em pé, ao terminar um quiz de estados ou de cidades de um país, o mapa abre acima dos botões de zoom.
- **Por quê:** os botões cobriam o sul do mapa. Em Michigan, escondiam Ann Arbor e Warren e os nomes delas.
- **O que se perde:** países altos, como o Chile, aparecem uns 15% menores nessa tela. Dá para aproximar.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** fotos do modo digitar em 360×740, antes e depois, em Michigan, Alabama, Chile e Espanha. A mesma regra vale no fim do modo clicar, que não foi fotografado depois da mudança. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Fim de jogo: mapa acima dos botões de zoom".

### Rodada 313 — Tuvalu contava duas vezes, e o quiz da Oceania não terminava

- **O que mudou:** Tuvalu entra uma vez só nos quizzes. A Oceania passa de 15 para 14 países, e o mundo inteiro, de 199 para 198.
- **Por quê:** Tuvalu ganhou desenho próprio na versão 0.65.0, mas continuou também como um ponto na capital. No modo digitar, o jogo esperava uma resposta que não existia: quem acertava tudo parava em 14/15, e o quiz não acabava.
- **Arquivos:** `src/data/quizzesMundo.ts`, `src/App.tsx`, `src/data/quizzesMundo.test.ts`, `DATA_SOURCES.md`.
- **Verificação:** os 14 países digitados na versão antiga (parou em 14/15) e na nova (terminou em 14/14). O quiz do mundo inteiro usa a mesma lista e não foi jogado até o fim. Todas as etapas do `npm run check` passaram (438 testes).
- **Commit:** "Tuvalu uma vez só: os quizzes da Oceania e do mundo terminam".

### Rodada 314 — Todo quiz de digitar tem fim, e os faltantes saem em ordem alfabética

- **O que mudou:** no modo digitar, a lista "Faltantes" aparece em ordem alfabética, no idioma do jogo. Dois testes novos digitam todas as respostas de cada quiz e conferem que ele acaba.
- **Por quê:** a lista saía numa ordem sem sentido (Zimbábue, Zâmbia, Iêmen). Os testes evitam que volte um erro como o da rodada 313, em que o quiz da Oceania não terminava.
- **Resultado dos testes:** nenhum outro quiz preso. Cobrem os países (mundo, continentes e sub-regiões) e os estados em todos os idiomas, e todas as cidades. Os quizzes de capitais de estados não entram.
- **Arquivos:** `src/game/TypeGame.tsx`, `src/data/terminar.test.ts` (novo).
- **Verificação:** fotos do mundo inteiro e da Oceania em 360×740. Todas as etapas do `npm run check` passaram (440 testes; repetidos com menos processos, porque o computador estava sem memória).
- **Commit:** "Digitar: faltantes em ordem alfabética e teste de que todo quiz termina".

### Rodada 315 — Modo estudo: desafio rápido funciona em todas as regiões, e a Austrália abre inteira

- **O que mudou:**
  - O "Desafio rápido" faz três perguntas em todas as regiões, só com países da região (duas em "América do Norte" e "Austrália e Nova Zelândia", que têm dois países).
  - O mapa de "Austrália e Nova Zelândia" abre com os dois países inteiros.
  - As telas de continente, de região e de revisão do dia usam o mesmo cabeçalho azul do resto do app.
- **Por quê:**
  - Em 14 das 22 regiões, o desafio mostrava só "sem capital". Ele procurava a região por um nome que a lista de países não usa. Na Europa Ocidental, sorteava entre 35 países em vez de 9.
  - A Austrália abria cortada ao meio: a conta de largura deixa de fora um país enorme que estica os outros (regra feita para a Rússia), e com dois países sobrava só a Nova Zelândia.
- **Arquivos:** `src/estudo/Estudo.tsx`, `src/components/mapaGeometria.ts`, `src/index.css`, `src/estudo/faixaDaRegiao.test.ts`.
- **Verificação:** dois testes novos (o desafio nas 22 regiões e a largura do mapa) e fotos em 360×740. Todas as etapas do `npm run check` passaram (442 testes; repetidos com um processo só, porque o computador estava sem memória).
- **Commit:** "Modo estudo: desafio em todas as regiões e Austrália inteira no mapa".

### Rodada 316 — Desafio rápido: uma seta só e nova rodada

- **O que mudou:** o desafio rápido do Modo estudo tem só a seta de voltar do cabeçalho. No fim, há o botão "Nova rodada", com outras três perguntas sorteadas. O placar ficou afastado dos botões de cima.
- **Por quê:** apareciam duas setas que faziam a mesma coisa, e, ao terminar, só dava para sair ou treinar os erros.
- **Conferido junto:** os mapas de estudo de América Central, Caribe, América do Norte, Europa Meridional, Ásia Oriental, Ásia Central, África Setentrional, Micronésia, Melanésia e Polinésia abrem com a região na tela.
- **Arquivos:** `src/perguntas/Perguntas.tsx`, `src/estudo/Estudo.tsx`, `src/estudo/Estudo.css`.
- **Verificação:** desafio jogado até o fim e recomeçado em 360×740, com fotos. Todas as etapas do `npm run check` passaram (442 testes).
- **Commit:** "Desafio rápido: uma seta só e nova rodada".

### Rodada 317 — Telas de estados e cidades com o cabeçalho do resto do app

- **O que mudou:**
  - As telas de um país (quizzes de estados), dos grupos, do quiz das cidades, da quantidade de cidades e da escolha do modo têm o cabeçalho azul com a seta dentro. O mapa e os botões subiram.
  - Nessas telas, os botões ocupam a largura toda, como nas outras.
  - O espaço entre o cabeçalho e as grades de botões (Modo treino, Modo estudo) voltou.
- **Por quê:** essas telas tinham uma seta solta e um título cinza, diferente do resto do app. O espaço das grades tinha sumido por engano meu na rodada 315: troquei a regra em vez de somar outra. Esse erro nunca foi publicado.
- **Conferido junto:** nenhum outro quiz mistura as duas listas de nomes de região que deixavam o desafio do estudo vazio.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`, `src/index.css`, `src/telas.test.tsx`.
- **Verificação:** sete telas fotografadas em 360×740. Todas as etapas do `npm run check` passaram (442 testes; dois deles passaram a procurar a seta e o título no cabeçalho novo).
- **Commit:** "Estados e cidades: cabeçalho padrão nas telas de país".

### Rodada 318 — Opção de FPS por código e pendências resolvidas (versão 0.109.0)

- **O que mudou:**
  - Em Configurações > Códigos, digitar "FPS" (maiúsculo, minúsculo ou "Fps") libera a opção "Mostrar FPS" nas Configurações. Ligada, mostra os quadros por segundo no canto de baixo da tela, à esquerda.
  - 660 nomes de animais símbolo e pratos típicos que apareciam em inglês ganharam tradução, quase todos em francês, alemão, italiano, holandês, polonês, romeno, sueco, tcheco, húngaro e indonésio.
  - 27 nomes de estados e uma capital com erro de digitação foram corrigidos em 12 idiomas, como "Tocatins" em húngaro.
  - Textos revisados em português, inglês e espanhol: a contagem regressiva tem um nome só em cada idioma, a Ajuda usa os mesmos nomes do menu, e as três partidas perfeitas viraram "Trinca perfeita" (era "Mão cheia").
  - No modo Digitar, o aviso de erro diz "Esse nome não está neste quiz", e não mais "Nenhuma região", que estava errado nos quizzes de cidades e países. Vale nos 19 idiomas.
  - A pasta temporária `release-novo/` foi apagada; ela não fazia parte do projeto no git.
- **Por quê:** pedido do usuário em 2026-12-24: a opção de FPS e as pendências que não dependem de decisão.
- **O que ficou de fora:** nomes de regiões em português que a fonte só traz em inglês ("Mid-West", "Eastern Visayas"), porque não há autorização para traduzir por conta própria. Em filipino, suaíli, hauçá, iorubá, azeri e uzbeque, só os animais mais conhecidos foram traduzidos.
- **Arquivos:** `src/components/MedidorFps.tsx` (veio de `src/dev/`), `src/components/Codigos.tsx`, `src/config.ts`, `src/App.tsx`, `src/main.tsx`, `src/i18n/*.ts`, `scripts/dados/build-nomes-simbolos.mjs`, `scripts/dados/build-nomes-ptbr.mjs`, `data/fontes/nomes-simbolos-memoria.json`, os três dados gerados, `src/telas.test.tsx` e a versão.
- **Verificação:** teste novo digita o código, liga a opção e vê o medidor; fotos em 360×740. Todas as etapas do `npm run check` passaram (443 testes). As traduções não foram revisadas por falantes nativos.
- **Commit:** "Versão 0.109.0: opção de FPS por código e pendências".

### Rodada 319 — O mapa já está pronto quando a pessoa toca em Jogar

- **O que mudou:** enquanto a pessoa escolhe entre Clicar e Digitar, o app já calcula o mapa do quiz. Ao tocar em Jogar, ele abre bem mais rápido.
- **Por quê:** metade da espera para abrir um mapa grande era esse cálculo, feito só depois do toque.
- **Medida (processador 6 vezes mais lento, 3 aberturas):** Europa de 466–831 ms para 111–196 ms; mundo de 546–972 ms para 209–296 ms. O cálculo não sumiu: ocupa de 0,2 a 0,3 s logo que a tela de escolha aparece, e um toque bem nesse instante espera por ele.
- **O que ficou de fora:** os mapas de estados dos países e os de Mais quizzes não passam por essa tela de escolha e abrem como antes.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/App.tsx`, `src/components/adiantarMapa.test.tsx`.
- **Verificação:** fotos iguais antes e depois, na Europa (clicar) e no mundo (digitar). O teste novo falha sem o ajuste. Todas as etapas do `npm run check` passaram (444 testes). Não testei num celular de verdade.
- **Commit:** "Mapa do quiz calculado durante a escolha do modo".

### Rodada 320 — O mapa de estados também já está pronto (versão 0.109.1)

- **O que mudou:** na tela de um país, com os botões dos quizzes, o app já calcula o mapa de estados. O quiz abre bem mais rápido, inclusive o de um grupo de estados.
- **Por quê:** a rodada 319 fez isso só nos quizzes de países.
- **Medida (processador 6 vezes mais lento, 3 aberturas):** Brasil de 307–598 ms para 101–108 ms; Canadá de 781–830 ms para 148–160 ms. O cálculo ocupa de 0,2 a 0,6 s logo que a tela do país aparece, em pedaços.
- **O que ficou de fora:** o quiz das capitais dos estados, o de cidades e os de Mais quizzes abrem como antes.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`; versão em `package.json`, `package-lock.json`, `README.md` e `android/app/build.gradle` (código 139).
- **Verificação:** fotos do Brasil e do Canadá antes e depois. Todas as etapas do `npm run check` passaram (444 testes). Não testei num celular de verdade. APK e exe gerados depois do commit.
- **Commit:** "Versão 0.109.1: mapa de estados calculado na tela do país".

### Rodada 321 — Botão "Próxima" inteiro com texto grande em celular baixo

- **O que mudou:** com o texto grande numa tela de 360×640, o mapinha das perguntas ficou um pouco mais baixo. O botão "Próxima" cabe inteiro na tela.
- **Por quê:** em 6 dos 10 quizzes medidos (mares, desertos, lagos, penínsulas, golfos e ilhas do Caribe) a página passava da tela em até 15 px e o botão saía cortado.
- **Arquivos:** `src/perguntas/Perguntas.css`.
- **Verificação:** os mesmos quizzes medidos de novo depois da mudança, com fotos. Com texto normal ou tela mais alta, nada muda. Todas as etapas do `npm run check` passaram (444 testes).
- **Commit:** "Botão Próxima inteiro com texto grande em celular baixo".

### Rodada 322 — Capitais de estados e cidades também abrem rápido

- **O que mudou:** o quiz das capitais aproveita o mapa já calculado para o quiz de estados. O de cidades é calculado enquanto a pessoa escolhe entre Clicar e Digitar.
- **Por quê:** eram os quizzes de mapa que as rodadas 319 e 320 deixaram de fora, e levavam até 0,8 s para abrir.
- **Medida (processador 6 vezes mais lento, 2 aberturas):** capitais do Canadá de 759–806 ms para 142–152 ms; capitais do Brasil de 387–452 ms para 86–112 ms; cidades de Ontário de 744–800 ms para 112–130 ms; cidades do Texas de 262–437 ms para 89–100 ms.
- **O que ficou de fora:** os quizzes de mapa de Mais quizzes abrem como antes.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/dominio/DominioAmerica.tsx`, `src/components/adiantarMapa.test.tsx`.
- **Verificação:** fotos iguais antes e depois no Canadá, no Texas e em Ontário. O teste confere que nomes diferentes aproveitam o mapa e que formas diferentes não. Todas as etapas do `npm run check` passaram (444 testes). Não testei num celular de verdade.
- **Commit:** "Capitais e cidades: mapa pronto antes de abrir o quiz".

### Rodada 323 — Mini-mapa mostra onde fica o país pequeno

- **O que mudou:** no mini-mapa do canto, país pequeno ganha um anel laranja em volta.
- **Por quê:** o mini-mapa serve para mostrar onde o país fica, e em Portugal o destaque tinha 2 px: não se via nada. Países grandes, como o Brasil e o Canadá, continuam só pintados.
- **O que descartei:** medi todos os toques de menu num celular simulado 6 vezes mais lento. Sobram travadas de 0,4 a 0,5 s em "Domínio Europa", nas fichas do Modo estudo e em "Países com fronteira com a China". Baratear a conta das caixas do fundo pouparia cerca de 30 ms, então não mexi.
- **Arquivos:** `src/components/MiniMapa.tsx`, `src/components/MiniMapa.css`, `src/components/MiniMapa.test.ts`.
- **Verificação:** fotos do Brasil, Portugal, Japão, Fiji, França e Nova Zelândia. O teste novo confere todos os países. Todas as etapas do `npm run check` passaram (445 testes).
- **Commit:** "Mini-mapa: anel em volta de país pequeno".

### Rodada 324 — "Domínio Europa" abre com o mapa maior

- **O que mudou:** na tela "Domínio Europa", o mapa ficou mais alto e os países aparecem cerca de 1,4 vez maiores.
- **Por quê:** o quadro tinha a forma do desenho inteiro, mais larga que a Europa. O mapa abria baixinho, com mar sobrando à esquerda de Portugal, e os países ficavam pequenos para o dedo.
- **O que não mudou:** os outros continentes continuam abrindo de polo a polo.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/quadroDoMapa.test.tsx`.
- **Verificação:** fotos da Europa no celular e no computador, e da América e da Ásia, que ficaram como antes. Todas as etapas do `npm run check` passaram (446 testes).
- **Commit:** "Domínio Europa: mapa maior, sem mar sobrando".

### Rodada 325 — Nome comprido cabe no mapa

- **O que mudou:** o nome mostrado em cima do mapa diminui quando é mais largo que ele.
- **Por quê:** no Modo estudo, "Reino Unido · United Kingdom of Great Britain and Northern Ireland" passava 98 px da borda e saía cortado. "Timor-Leste · República Democrática de Timor-Leste" também não cabia.
- **O que descartei:** fotografei os quizzes de fronteira e de membros. O enquadramento está certo: quem limita é a largura, e aproximar mais entregaria a resposta.
- **Arquivos:** `src/components/rotulos.ts`, `src/components/rotulos.test.ts`.
- **Verificação:** medi o nome de cada país em três regiões do Modo estudo (norte da Europa, leste da África e sudeste da Ásia). Todas as etapas do `npm run check` passaram (447 testes).
- **Commit:** "Nome comprido cabe no mapa".

### Rodada 326 — "Jogar de novo" à vista no fim do quiz

- **O que mudou:** no fim do modo Clicar, os botões ("Treinar só os erros", "Jogar de novo", "Compartilhar") vêm antes da lista de erros, e os erros ficam lado a lado.
- **Por quê:** com muitos erros, a lista tinha um nome por linha e empurrava os botões para fora da tela. O modo Digitar e as perguntas já punham os botões primeiro.
- **Arquivos:** `src/game/ClickGame.tsx`, `src/game/ClickGame.css`.
- **Verificação:** joguei o quiz de Portugal até o fim num celular simulado, com 41 erros, e comparei fotos de antes e depois. Todas as etapas do `npm run check` passaram (447 testes).
- **Commit:** "Fim do quiz: botões antes da lista de erros".

### Rodada 327 — Mapa maior nos quizzes de rios e parecidos em telas altas

- **O que mudou:** em "Mais quizzes", o mapa das perguntas ("Que rio é esse?", "Qual é o país marcado?") cresce em tablet e monitor grande.
- **Por quê:** ele parava em 420 px de largura. Num tablet em pé, ocupava metade da largura e sobrava meia tela vazia.
- **O que não mudou:** no celular e no notebook, o mapa tem o mesmo tamanho de antes.
- **O que também conferi:** finais de partida com letra grande, telas em tablet e textos cortados em 19 idiomas (8 telas, 360 × 640, letra grande). Não achei defeito.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** medi o mapa em 360 × 740, 1366 × 768 e 800 × 1200. Todas as etapas do `npm run check` passaram (447 testes).
- **Commit:** "Mapa das perguntas maior em telas altas".

### Rodada 328 — Aproximar o mapa-múndi trava menos

- **O que mudou:** quem aproxima muito o mapa logo depois de abrir o quiz continua vendo o contorno simples por um instante. O contorno detalhado entra quando fica pronto, em vez de parar o mapa para calcular tudo.
- **Por quê:** no mapa-múndi, isso parava a tela por cerca de meio segundo.
- **Como:** os contornos detalhados são calculados nas folgas do navegador. Antes, cada folga calculava um país só; agora aproveita a folga inteira.
- **Medidas (celular simulado, 6 vezes mais lento):** pior parada no mapa-múndi de 396 a 526 ms para 172 a 278 ms. No Canadá, uma medição de cada: de 166 para 77 ms. Arrastar já estava liso, com 60 quadros por segundo em média.
- **O que ficou de fora:** a troca de contorno do mapa-múndi ainda para a tela por até 0,3 s. Não há teste automático desta parte, porque o ambiente de testes não simula o gesto.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** medição com gestos de toque no mundo, na Europa e no Canadá; foto do golfo Pérsico aproximado com o contorno detalhado. Todas as etapas do `npm run check` passaram (447 testes).
- **Commit:** "Aproximar o mapa-múndi trava menos".

### Rodada 329 — Menos espaço vazio acima do mapa em "Domínio Europa"

- **O que mudou:** o vão entre os dois parágrafos no alto da tela caiu pela metade (de 34 para 17 px), e o mapa e a lista de países subiram junto.
- **Por quê:** as margens dos dois parágrafos se somavam. No celular, isso empurrava o mapa para baixo.
- **Arquivos:** `src/index.css`.
- **Verificação:** medi e fotografei a tela num celular simulado de 360 × 740, antes e depois. Todas as etapas do `npm run check` passaram (447 testes).
- **Commit:** "Domínio Europa: menos espaço vazio acima do mapa".

### Rodada 330 — Modo estudo: mapa mais alto na tela (versão 0.109.2)

- **O que mudou:** nas telas de região do Modo estudo, os botões "Identidades" e "Desafio rápido" ficam lado a lado. O mapa começa 56 px mais acima. Quando o texto não cabe, o segundo botão desce de linha, como antes.
- **Por quê:** os dois botões ocupavam a largura inteira, um em cima do outro, e empurravam o mapa.
- **Arquivos:** `src/estudo/Estudo.tsx`, `src/index.css`; versão em `package.json`, `package-lock.json`, `README.md` e `android/app/build.gradle` (código 140).
- **Verificação:** celular simulado, nos 19 idiomas com texto grande, sem texto cortado. Todas as etapas do `npm run check` passaram (447 testes). Não testei num celular de verdade. APK e exe gerados depois do commit.
- **Commit:** "Versão 0.109.2: Modo estudo com o mapa mais alto na tela".

### Rodada 331 — Zoom sem trancos com o dedo na tela e "Próxima" sempre visível

- **O que mudou:**
  1. Ao aproximar o mapa com dois dedos, o contorno detalhado só entra depois que os dedos saem da tela.
  2. Em celular baixo, o mapa das perguntas ficou um pouco menor e as respostas de duas linhas, menos espaçadas. O botão "Próxima" cabe na tela.
- **Por quê:**
  1. A troca de contorno acontecia no meio do gesto e dava um tranco.
  2. Em 360 × 640, "Próxima" passava de 4 a 25 px da borda quando uma resposta ocupava duas linhas (cordilheiras, mares e ilhas da Indonésia).
- **Medidas (mapa-múndi, celular simulado 6 vezes mais lento):** pior parada com o dedo na tela de 183–232 ms para 49–51 ms. Ao soltar, há uma parada de 153 a 220 ms.
- **O que foi conferido e não precisou mudar:** enquadramento dos quizzes de estados dos 193 países e contraste dos textos em 9 telas, nos temas claro e escuro.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** um robô jogou os quizzes de "Mais quizzes" em português num celular de 360 × 640; depois da correção, repetiu 17 deles em alemão. Todas as etapas do `npm run check` passaram (447 testes). O gesto não tem teste automático, e nada foi testado num celular de verdade.
- **Commit:** "Zoom sem trancos durante o gesto; Próxima cabe em celular baixo".

### Rodada 332 — As telas abrem sem espera na primeira vez

- **O que mudou:** Ajuda, Modo estudo, Desafio diário, Mais quizzes e as outras telas carregadas à parte abrem logo no primeiro toque, sem o "Carregando" piscar.
- **Por quê:** o React segurava a troca do "Carregando" pela tela por 300 ms, mesmo com a tela já baixada.
- **Como:** com o app parado, as telas são trazidas uma a uma. Quem já chegou é mostrada direto (`telaAdiada`). Se a pessoa tocar antes disso, o "Carregando" aparece como antes.
- **Medidas (celular simulado 6 vezes mais lento, uma medição de cada, primeira abertura):** Ajuda de 364 para 47 ms; Modo estudo de 466 para 160; Desafio diário de 370 para 133; Mais quizzes de 363 para 56. O tempo para abrir o app ficou igual.
- **O que foi medido e já estava bom:** a resposta aos toques nas partidas (metade em até 32 a 48 ms, em 5 mapas) e arrastar o mapa-múndi aproximado, com e sem placa de vídeo.
- **Arquivos:** `src/components/telaAdiada.tsx` e o teste, `src/App.tsx`.
- **Verificação:** teste novo confere que a tela já trazida aparece sem "Carregando". Todas as etapas do `npm run check` passaram (448 testes). Não testei num celular de verdade.
- **Commit:** "Telas abrem sem espera na primeira vez".

### Rodada 333 — Perguntas com mapa trocam na hora

- **O que mudou:** nos quizzes de rios, cordilheiras, desertos, mares, lagos, penínsulas, golfos, ilhas e "Nomear no mapa", a pergunta seguinte aparece logo depois do toque em "Próxima".
- **Por quê:** o mapa de cada pergunta era feito na hora do toque e desenhava por inteiro os países vizinhos, mesmo o que ficava fora do quadro.
- **Como:** o desenho para pouco além do quadro. Enquanto a pessoa lê uma pergunta, o app prepara o mapa da próxima.
- **Medidas (celular simulado 6 vezes mais lento, perguntas sorteadas, 3 trocas por quiz):** rios de 192–294 para 25–27 ms; lagos de 133–218 para 22–39; penínsulas de 119–284 para 17–27; golfos de 141–215 para 20–35. Na segunda medição, o robô esperava 0,7 s em cada pergunta; quem toca mais rápido que isso ganha menos. Cordilheiras, desertos, oceanos, ilhas da Indonésia e ilhas gregas não entraram na medição final.
- **O que ficou como estava:** o primeiro mapa de cada quiz ainda leva de 0,1 a 0,5 s, e o dos quizzes de vizinhos e membros entra cerca de 0,5 s depois da tela.
- **Arquivos:** `src/extras/Extras.tsx`.
- **Verificação:** fotos de 6 quizzes em celular baixo com texto grande e de 3 no computador, sem marcas nas bordas. Todas as etapas do `npm run check` passaram (448 testes). Não há teste automático de velocidade, e nada foi testado num celular de verdade.
- **Commit:** "Perguntas com mapa trocam na hora".

### Rodada 334 — Buscar responde na hora

- **O que mudou:** na tela Buscar, cada letra aparece logo que é digitada, e os resultados vêm em seguida.
- **Por quê:** a cada letra, o app limpava de novo os acentos de milhares de nomes e varria a lista inteira de apelidos de países para cada quiz.
- **Como:** os nomes limpos ficam guardados, os apelidos são separados por país uma vez por busca, e a letra não espera mais a procura.
- **Medidas (celular simulado 6 vezes mais lento, digitando "san paulo" e "texas"):** tempo até a letra aparecer, de 15–187 ms para 22–74 ms; a metade das letras, de cerca de 64 para 31 ms.
- **O que foi medido e já estava bom:** cada letra no modo Digitar (Europa e mundo, até 35 ms), as chaves dos Ajustes (até 100 ms) e as fichas do Modo estudo (até 104 ms).
- **Arquivos:** `src/pesquisa/buscar.ts`, `src/pesquisa/Pesquisa.tsx`, `src/App.tsx`.
- **Verificação:** 16 buscas (sem texto, com acento, sigla, nome em inglês, capital, estado, cidade e texto sem resultado) deram exatamente a mesma lista na versão antiga e na nova, em português. Voltar do quiz mantém o texto. Todas as etapas do `npm run check` passaram (448 testes). Não testei num celular de verdade.
- **Commit:** "Buscar responde na hora".

### Rodada 335 — Quizzes de membros e fronteiras com o mapa até o fim da tela

- **O que mudou:** nos quizzes "Membros…" e "Países com fronteira com…", o mapa ocupa toda a tela abaixo da pergunta. No Mercosul e na fronteira com o Brasil, sumiu a faixa de mar embaixo da Antártida.
- **Por quê:** a altura do mapa era uma conta fixa, que sobrava ou faltava conforme o tamanho do texto. E o mapa abria com uma folga embaixo mesmo quando já estava no polo sul, onde não há mais mapa.
- **Como:** o mapa fica com o que sobra da tela (no mínimo 55% dela). Quando há faixa vazia abaixo do polo e mapa escondido em cima, o desenho desce até a borda.
- **Medidas (celular de 360 × 740):** altura do mapa do Mercosul, da União Europeia e da OPEP de 450 para 483; faixa vazia do Mercosul de 23 para 0.
- **O que ficou como estava:** na OPEP ainda há mar vazio abaixo da Antártida, porque o mapa inteiro já cabe na altura.
- **O que foi medido e já estava bom:** Bandeiras (bandeira → país) e Contorno, com até 97 ms na primeira resposta e até 37 ms nas seguintes, em celular simulado 6 vezes mais lento.
- **Arquivos:** `src/perguntas/Perguntas.css`, `src/components/GeoMap.tsx`.
- **Verificação:** fotos em celular comum, celular baixo com texto grande e computador. Numa partida inteira do Mercosul, o mapa ficou parado até o fim do jogo. Américas, América do Sul, África, Ásia e Europa abrem iguais no computador. Todas as etapas do `npm run check` passaram (448 testes). Não há teste automático desse enquadramento, e nada foi testado num celular de verdade.
- **Commit:** "Mapa de membros e fronteiras até o fim da tela".

### Rodada 336 — Quizzes de rios, lagos e outros abrem antes do mapa

- **O que mudou:** ao abrir um quiz de rios, lagos, mares, desertos, ilhas ou "Nomear no mapa", a pergunta e as opções aparecem primeiro, e o mapa entra em seguida.
- **Por quê:** a tela antiga ficava parada até o primeiro mapa ficar pronto, e o toque parecia não ter funcionado.
- **Como:** a mesma solução dos mapas grandes (rodada 297), agora numa peça só, usada nos dois lugares.
- **Medidas (celular simulado 6 vezes mais lento, uma medida por quiz, 11 quizzes):** tempo até a pergunta aparecer, de 113–377 para 31–196 ms (mediana de 223 para 69). O mapa fica pronto no mesmo tempo de antes (mediana de 223 e 229 ms). O mais lento ainda é Rios, com 196 ms.
- **Enquadramento conferido, sem mudança:** os 19 quizzes de região no modo clicar, em 360 × 740. Fora da tela só ficam territórios distantes (Guiana Francesa, Caribe holandês) e o leste da Rússia, na Europa. No modo digitar com o teclado aberto, medi 17 deles; as sub-regiões ficam pequenas, porque o mapa abre até o polo (escolha do usuário).
- **Arquivos:** `src/components/usePintou.ts` (novo), `src/components/GeoMap.tsx`, `src/extras/Extras.tsx`.
- **Verificação:** em Lagos e "Nomear no mapa", nada muda de lugar quando o mapa entra. Todas as etapas do `npm run check` passaram (448 testes). Não há teste automático de velocidade, e nada foi testado num celular de verdade.
- **Commit:** "Rios, lagos e outros abrem antes do mapa".

### Rodada 337 — França e Holanda em tamanho normal, e mapa na lista de erros

- **"Nomear no mapa":** 15 países saíam menores do que podiam, porque o quadro tentava mostrar também territórios distantes. Os piores eram a França (por causa da Guiana Francesa) e a Holanda (ilhas no Caribe), que ganhava um círculo atravessando o Atlântico. Agora o quadro segue a parte principal do país. Tamanho da maior parte do país, num quadro de 300 de largura:

| País | Antes | Agora |
|---|---|---|
| Holanda | 6 | 69 |
| França | 11 | 81 |
| Portugal | 27 | 80 |
| Japão | 34 | 88 |
| Noruega | 35 | 80 |
| Equador | 39 | 80 |
| África do Sul | 43 | 91 |
| Estados Unidos | 48 | 100 |
| Espanha | 50 | 99 |

  Mudaram também Austrália, Canadá, Reino Unido, Grécia, Papua Nova Guiné e Maurício.
- **Lista de erros no fim do jogo:** em rios, lagos, mares, ilhas e "Nomear no mapa", cada erro mostra o mapa do lugar. Antes, a lista só repetia "Que rio é esse?".
- **Abertura:** o sorteio só faz a conta demorada dos lugares próximos. Tempo até a pergunta aparecer, em celular simulado 6 vezes mais lento (uma medida antes, duas agora): Rios de 196 para 119–122 ms; Cordilheiras de 116 para 57–61; Lagos de 110 para 63–73. Penínsulas deu 46 antes e 71–72 agora; o código dela foi aliviado igual, e na rodada 336 ela tinha dado 89.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Erros.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** medida em todos os países do quiz; fotos de 10 dos 15 que mudaram; lista de erros fotografada em celular comum e em celular baixo com texto grande. Todas as etapas do `npm run check` passaram (448 testes). Não há teste automático desse enquadramento, e nada foi testado num celular de verdade.
- **Commit:** "França e Holanda em tamanho normal; mapa na lista de erros".

### Rodada 338 — Contorno da França sem a Guiana, e dois lugares incompletos fora das perguntas

- **Contorno da França e da Noruega:** a França vinha com a Guiana Francesa do outro lado do Atlântico e ocupava 46 de um quadro de 300. A Noruega vinha com Svalbard. Agora aparece só a parte principal.
- **Contorno de atóis:** as ilhas da Micronésia, Maldivas, Kiribati, Tuvalu, Seicheles e Tonga tinham de 2 a 9 pontos e quase não se viam. A borda ficou mais grossa.
- **Fora das perguntas:** o Rio São Lourenço, porque a fonte só traz 106 km dele, e o Mar de Scotia, porque a fonte só traz um pedaço de uns 480 km². Os dois apareciam como um risco. Continuam nos dados, marcados como "raro".
- **O que foi medido e já estava bom:** os outros 636 lugares de 12 quizzes (rios, lagos, mares, ilhas, golfos…): nenhum fica cortado, e os pequenos são pequenos de verdade.
- **Arquivos:** `src/perguntas/Contorno.tsx`, `src/perguntas/contorno.test.tsx` (novo), `scripts/dados/build-rios.mjs`, `scripts/dados/build-lugares.mjs`, `src/data/rios.json`, `src/data/fisica.json`.
- **Verificação:** foto de 24 contornos. Os dados foram gerados de novo sem internet, e só esses dois itens mudaram. Todas as etapas do `npm run check` passaram (449 testes, um novo para o contorno). Nada foi testado num celular de verdade.
- **Commit:** "Contorno da França sem a Guiana; lugares incompletos fora das perguntas".

### Rodada 339 — Zoom forte no mapa-múndi mais leve; San Marino aparece inteiro; Jamaica do tamanho certo

- **Zoom no mapa-múndi:** o mundo é desenhado quatro vezes lado a lado, para poder girar. Ao aproximar muito, as quatro cópias recebiam o contorno detalhado. Agora só recebem as que aparecem na tela.
- **Medida (celular simulado, 6 vezes mais lento):** a parada ao soltar o dedo caiu de 154–186 ms para 56–89 ms, e o desenho guardado ficou 59% menor (de 7,1 para 2,9 milhões de letras).
- **San Marino e Vaticano:** a Itália era desenhada por cima deles, e de San Marino só se via um triângulo na costa. A ordem certa tinha se perdido numa reforma antiga. Agora ficam por cima, e um teste novo guarda isso.
- **Jamaica e outras ilhas aumentadas pela lupa:** o aumento continuava igual com o mapa aproximado, e a Jamaica cobria parte do Haiti. Agora ele diminui conforme a pessoa aproxima. O Vaticano, que é minúsculo, continua com o aumento máximo.
- **O que foi conferido e já estava bom:** as 22 regiões do Modo estudo e 13 telas em tablet (768 de largura) e em celular estreito (320): nada cortado, nenhum botão pequeno demais.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/lupaOrdem.test.tsx` (novo).
- **Verificação:** fotos com zoom de San Marino, Vaticano, Malta e Jamaica. O toque no centro de San Marino e do Vaticano acerta neles. Todas as etapas do `npm run check` passaram (450 testes). O mapa realista com a lupa não foi fotografado, e nada foi testado num celular de verdade.
- **Commit:** "Zoom do mundo mais leve; San Marino por cima da Itália; lupa diminui ao aproximar".

### Rodada 340 — Honduras, Panamá e outros sem o contorno grosso; versão 0.109.3

- **O que mudou:** no mapa-múndi, países de terra firme com muitas ilhotas na costa (Honduras, Panamá, Equador, Dinamarca, Grécia, Coreia do Sul…) ganhavam o traço grosso feito para países de ilhas. No mapa realista isso virava um anel verde em volta deles. Agora o traço grosso fica só com países de ilhas, como Bahamas, Kiribati e Maldivas.
- **Por quê:** a regra olhava só o tamanho das ilhas. Agora também confere se o país faz fronteira com outro.
- **Mapa realista:** conferido com as mudanças da rodada 339 (San Marino, Vaticano e Jamaica): está certo.
- **Versão:** 0.109.3, com APK e exe novos.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts`, `src/components/fronteira.test.tsx` (novo), `package.json`, `package-lock.json`, `README.md`, `android/app/build.gradle`.
- **Verificação:** lista dos países com traço grosso antes e depois; fotos do mapa comum e do realista. Todas as etapas do `npm run check` passaram (451 testes). Nada foi testado num celular de verdade.
- **Commit:** "Traço grosso só em país de ilhas; versão 0.109.3".

### Rodada 341 — O nome da resposta revelada aparece na tela

- **Mapa-múndi:** depois de três erros o jogo mostra o país certo com o nome e, nos pequenos, uma seta. No celular o nome e a seta eram desenhados numa cópia do mundo que ficava fora da tela. Agora vão para a cópia que está no meio da tela.
- **Medida:** antes, 10 de 10 nomes revelados no mapa-múndi ficavam fora da tela. Depois, nenhum, e também nenhum em mais 20 respostas da África e da Oceania.
- **O mapa anda só o necessário:** quando a resposta estava na beirada (Cabo Verde), o mapa a levava para o meio e metade da África saía da tela. Agora anda só o que falta. Também conta que a pergunta cobre a parte de baixo do mapa.
- **Nome do erro:** quando caía em cima do nome certo, os dois ficavam ilegíveis. Agora fica logo abaixo.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/rotulos.ts`, `src/components/rotulos.test.ts`.
- **Verificação:** respostas reveladas de propósito em quatro mapas, com medida e fotos. Todas as etapas do `npm run check` passaram (452 testes). A mesma correção vale para os nomes das ilhas e "Minha posição" no Modo estudo, que não foram fotografados. Nada foi testado num celular de verdade.
- **Commit:** "Nome da resposta revelada sempre na tela; mapa anda só o necessário".

### Rodada 342 — O nome da resposta não fica mais atrás da barra de cima

- **O que mudou:** quando a resposta revelada estava no alto do mapa (Ilhas Três Reis, na Nova Zelândia), o nome ficava escondido atrás da barra com "Erros" e "Tempo". Agora o jogo desconta a barra de cima e a pergunta de baixo: o mapa desce o que falta, e o nome e a seta aparecem inteiros.
- **O que foi testado:** respostas reveladas de propósito nos estados de sete países (Estados Unidos, Chile, França, Indonésia, Japão, Noruega e Nova Zelândia), nas capitais dos Estados Unidos e nas cidades do Alabama. Nenhum outro nome ficou fora da tela.
- **Modo estudo:** os nomes das ilhas e "Minha posição", que faltava conferir da rodada 341, aparecem no lugar certo.
- **Arquivos:** `src/components/rotulos.ts`, `src/components/GeoMap.tsx`, `src/components/rotulos.test.ts`.
- **Verificação:** nas Ilhas Três Reis, o nome passou a ficar a 55 pixels do topo, abaixo da barra, que termina em 42. Todas as etapas do `npm run check` passaram (453 testes). Nada foi testado num celular de verdade.
- **Commit:** "Nome da resposta não fica atrás da barra de cima".

### Rodada 343 — Modo Digitar mostra onde fica o país que você acertou

- **O que mudou:** no modo Digitar, ao acertar um nome, o mapa mostra esse nome em cima do lugar e, nos pequenos, uma seta branca. Antes, ao escrever "Tuvalu" ou "Bahrein", só mudavam o contador e um pontinho. Se o lugar estiver fora da tela, o mapa anda até ele.
- **Onde não vale:** na dificuldade "Sem pistas", que não mostra nomes, e nas cidades, que já mostravam o próprio nome.
- **O que foi conferido e já estava bom:** Rota entre países, Vizinhos, membros da União Europeia e da OPEP e países com fronteira com a Rússia.
- **Arquivos:** `src/game/TypeGame.tsx`, `src/components/GeoMap.tsx`, `src/components/GeoMap.css`.
- **Verificação:** fotos com a tela na altura do teclado aberto, no Mundo inteiro, na Ásia Ocidental e na Noruega. Todas as etapas do `npm run check` passaram (453 testes). Nada foi testado num celular de verdade.
- **Commit:** "Modo digitar mostra onde fica o país acertado".

### Rodada 344 — Tocar num país não conta mais como o vizinho pequeno

- **O que mudou:** ao tocar dentro de um país, perto de um vizinho pequeno, o jogo podia entender o vizinho: Senegal virava Gâmbia, e Gabão virava Guiné Equatorial. Agora o país debaixo do dedo também vale. Se nenhum dos dois for o pedido, o erro só vai para o pequeno quando o toque foi bem perto dele.
- **Por quê:** a ajuda para acertar países minúsculos roubava toques certos dos países maiores.
- **Medição:** 14.600 toques dentro dos países maiores, em seis mapas (Mundo inteiro, Oceania, América Central, Europa, África e Ásia). Antes, 1.064 iam para o vizinho; agora, nenhum. Os países pequenos continuam tão fáceis de acertar quanto antes.
- **O que continua igual:** no Mundo inteiro sem aproximar, um toque a 5 pixels do meio de um país pequeno quase sempre cai em outro; ali é preciso dar zoom.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/GeoMap.tsx`, `src/components/mapaGeometria.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (454 testes, um novo). Os toques foram simulados numa tela de 360 pixels; nada foi testado num celular de verdade.
- **Commit:** "País debaixo do dedo vale mesmo perto de um vizinho pequeno".

### Rodada 345 — Ficou mais fácil acertar ilhas pequenas com o dedo

- **O que mudou:** o toque ao lado de um país pequeno agora vale até 16 pixels de distância na tela, como já era nas cidades. O ajuste "Marcador de país pequeno" continua mudando esse alcance.
- **Por quê:** o alcance era medido em unidades do desenho e encolhia no celular: 4 pixels no Mundo inteiro e 7 na Ásia. Tocar ao lado de uma ilha, no mar, muitas vezes não fazia nada.
- **Medição (toque a 9 pixels do meio, tela de 360):** o acerto foi de 55% para 83% na Oceania, de 9% para 59% na América Central, de 17% para 46% na Ásia, de 13% para 25% no Japão, de 73% para 77% na África e de 4% para 12% no Mundo inteiro.
- **O outro lado:** toques que antes eram ignorados agora sempre contam. No Mundo inteiro sem zoom, onde os países ficam colados, parte deles vira erro (de 79% para 88% a 9 pixels).
- **O que foi conferido e já estava bom:** nos estados de oito países, nenhum de 31.546 toques foi para o vizinho. O jogo respondeu ao toque em até 127 ms com o processador 6 vezes mais lento (Mundo inteiro e Europa).
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (454 testes). Os toques foram simulados; nada foi testado num celular de verdade.
- **Commit:** "Alcance do toque em país pequeno medido em pixels da tela".

### Rodada 346 — Aproximar com toque duplo não marca mais erro

- **O que mudou:** no quiz de clicar, o toque duplo que aproxima o mapa gastava uma tentativa, porque o primeiro toque já valia como resposta. Agora, quando o segundo toque chega, o erro do primeiro é desfeito, e o segundo não conta. Vale também nos quizzes de membros e de fronteiras.
- **Por que assim:** esperar para saber se vem outro toque atrasaria todas as respostas. O toque simples continua respondendo na hora.
- **O que continua igual:** se o primeiro toque do toque duplo for no país certo, ele conta como acerto.
- **O que foi conferido e já estava bom:** arrastar, ir e voltar, fazer pinça e segurar o dedo não marcam resposta (seis pontos do mapa em cada gesto, na África e na Oceania).
- **Arquivos:** `src/components/GeoMap.tsx`, `src/game/ClickGame.tsx`, `src/extras/Extras.tsx`, `src/telas.test.tsx`.
- **Verificação:** com toque simulado, 12 toques duplos na África e na Oceania deram 0 erros (antes, 7 dos 12 mudavam o placar), e o zoom continua funcionando. Todas as etapas do `npm run check` passaram (455 testes, um novo). Nada foi testado num celular de verdade.
- **Commit:** "Toque duplo para aproximar não marca erro".

### Rodada 347 — Tocar em cidades amontoadas aproxima o mapa em vez de sortear a resposta

- **O que mudou:** nos quizzes de cidades, quando duas cidades estão a menos de 8 pixels uma da outra, o toque aproxima o mapa ali, e o toque seguinte responde. O amontoado vai para o meio da tela, com os pontos separados.
- **Por quê:** no Havaí, a maioria das 20 cidades fica empilhada em volta de Honolulu. Tocar a 5 pixels do ponto certo contava como outra cidade em 75% das vezes. Enquadrar melhor não resolvia, porque Hilo fica longe e também precisa aparecer.
- **Também corrigido:** um ponto já respondido podia esconder a cidade certa, e o toque era ignorado. As bolinhas cresciam sem limite com o zoom e voltavam a se cobrir; agora param em 16 pixels.
- **Quando não aproxima:** se a cidade tocada está sozinha, se as coladas já foram respondidas ou se a resposta está sendo revelada.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts`, `src/components/GeoMap.css`, `src/components/mapaGeometria.test.ts`.
- **Verificação:** um robô com dedo simulado, tocando 3 pixels ao lado do ponto, jogou as 20 maiores cidades do Havaí, do Alabama, do Kansas e do Colorado: 80 de 80 certas, nenhum erro, no máximo dois toques por cidade. Todas as etapas do `npm run check` passaram (456 testes, um novo). Nada foi testado num celular de verdade.
- **Commit:** "Toque em cidades amontoadas aproxima em vez de responder".

### Rodada 348 — O toque vale onde o dedo encostou, e o amontoado de países aproxima

- **O defeito:** no celular, o navegador empurra o toque alguns pixels para o alvo que acha mais provável. É uma ajuda para links de páginas, mas no mapa ela trocava o país: tocar dentro do Peru contava como Equador, e dentro do Cazaquistão, como Uzbequistão. A correção da rodada 344 não pegava isso, porque foi testada com cliques, e não com toques de dedo.
- **O que mudou:** o jogo usa a posição exata em que o dedo encostou. E, se o dedo cobre três ou mais países e o tocado é miúdo na tela (Caribe, Bálcãs e Golfo no Mundo inteiro), o toque aproxima o mapa ali, sem contar como resposta.
- **Medição (dedo simulado, 3 pixels ao lado do meio de cada país):** Mundo inteiro, de 34 para 57 certas em 70; América Central, de 19 para 21 em 21; Europa, de 43 para 45 em 45 só com a posição do dedo, e 43 em 45 na repetição com as duas mudanças (Croácia e Itália erraram).
- **O que ainda erra:** quando o dedo cai de fato em cima de outro país miúdo, como Lesoto no lugar de Essuatíni.
- **Conferido depois:** Havaí e Kansas, 40 de 40 cidades certas; toque duplo, arraste, pinça e segurar o dedo não marcam resposta; o jogo responde ao toque em até 101 ms com o processador 6 vezes mais lento.
- **Arquivo:** `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (456 testes). Não há teste automático novo: o empurrão só acontece num navegador de verdade. Nada foi testado num celular de verdade.
- **Commit:** "Toque vale onde o dedo encostou; amontoado de países aproxima".

### Rodada 349 — O que está debaixo da ponta do dedo vale

- **O que mudou:** se o lugar pedido está a até 4 pixels do ponto em que o dedo encostou, ele conta como tocado. Antes, na divisa, o toque caía no vizinho e virava erro; e, se o vizinho já estava respondido, o toque não fazia nada, por mais que a pessoa repetisse.
- **No mar:** tocar encostado na costa vale para essa costa. Antes, podia valer uma ilhota mais distante de outro lugar (Kanagawa, no Japão).
- **Medição (dedo simulado, 3 pixels ao lado do meio de cada lugar):** Estados Unidos 50 de 50, Japão 47 de 47, Brasil 27 de 27, Suíça 25 de 26, Europa 45 de 45 e América Central 21 de 21. Mundo inteiro: 66 de 70 (57 na rodada 348 e 34 antes dela).
- **Não ficou fácil demais:** tocando 14 pixels ao lado, o robô errou 14 de 20 no Mundo inteiro.
- **O que ainda falha:** alguns lugares minúsculos, como Cidade do Vaticano, Singapura e Appenzell Exterior.
- **Arquivo:** `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (456 testes). Não há teste automático novo: a regra depende da tela de um navegador de verdade. O jogo respondeu ao toque em até 107 ms com o processador 6 vezes mais lento. Nada foi testado num celular de verdade.
- **Commit:** "O que está debaixo da ponta do dedo vale".

### Rodada 350 — Versão 0.109.4, para o APK e o exe novos

- **O que mudou:** só o número da versão (0.109.4) e o número interno do APK (142). O código do jogo é o da rodada 349.
- **Por quê:** a cada 10 rodadas saem um APK e um exe novos. O exe leva as melhorias das rodadas 341 a 349, principalmente as do toque no mapa. O APK é uma janela para o site, então só mostra essas melhorias depois da publicação.
- **Arquivos:** `package.json`, `package-lock.json`, `README.md` e `android/app/build.gradle`.
- **Verificação:** todas as etapas do `npm run check` passaram (456 testes).
- **Commit:** "Versão 0.109.4".

### Rodada 351 — Todo país miúdo debaixo do dedo conta

- **O defeito:** com duas ilhotas debaixo do dedo, só a mais próxima contava. Tocar em Singapura valia como a ilha da Indonésia ao lado. Se a vizinha já estava respondida, o toque não fazia nada, por mais que a pessoa repetisse (Singapura, Granada e Haiti).
- **O que mudou:** o país pedido vale se qualquer ilhota dele está debaixo do dedo (cerca de 5 pixels). O jogo também olha mais pontos em volta do dedo, para não pular países estreitos.
- **Medição (dedo simulado, 3 pixels ao lado do meio de cada país):** Mundo inteiro, 109 de 110; Ásia, 47 de 48, e 48 de 48 tocando a 4 pixels; Japão, 47 de 47; América Central, 21 de 21. Antes da mudança, a África já tinha 54 de 54, a Oceania 14 de 14, a Itália 20 de 20 e a França 13 de 13.
- **Não ficou fácil demais:** tocando 14 pixels ao lado, o robô errou 21 de 30 no Mundo inteiro.
- **Limite:** o robô do Mundo inteiro jogou os 110 primeiros países sorteados, e não os 198.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts` e o teste dele.
- **Verificação:** todas as etapas do `npm run check` passaram (457 testes, um novo). O jogo respondeu ao toque em até 132 ms com o processador 6 vezes mais lento. Nada foi testado num celular de verdade.
- **Commit:** "Todo país miúdo debaixo do dedo conta".

### Rodada 352 — Toque nos quizzes de membros, e versão 0.109.5

- **O defeito:** nos quizzes de membros (União Europeia, Mercosul e OPEP), só o país mais próximo do dedo contava. Tocar na Itália, perto de Roma, dava erro como Cidade do Vaticano.
- **O que mudou:** se há um membro ainda não achado debaixo do dedo, ele vale, como já era no quiz de clicar.
- **Medição (dedo simulado, 3 pixels ao lado do meio):** União Europeia, 27 de 27 membros aceitos; Mercosul, 4 de 4; OPEP, 5 de 8 na primeira tentativa. Na OPEP, o toque no Gabão contou como Guiné Equatorial, o do Congo valeu com o nome "Congo", que o robô não reconheceu, e a Guiné Equatorial já estava achada.
- **Erros continuam erros:** de 8 países europeus que não são membros, 7 deram erro. A Suíça, tocada na divisa, contou como Alemanha.
- **Versão:** 0.109.5 (número interno do APK: 143), publicada a pedido do usuário. Os ciclos param aqui, também a pedido.
- **Arquivos:** `src/extras/Extras.tsx` e os quatro que guardam o número da versão.
- **Verificação:** todas as etapas do `npm run check` passaram (457 testes). Não há teste automático novo. Nada foi testado num celular de verdade.
- **Commit:** "Versão 0.109.5: toque nos quizzes de membros".

### Rodada 353 — Mundo inteiro sem o mar que não existe

- **Pedido do usuário (2026-12-24):** tirar a faixa de mar que não existe do Mundo inteiro, e não deixar afastar além disso.
- **O defeito:** no celular (360 × 740), o mundo ocupava 175 dos 656 pixels de altura do mapa. O resto era mar acima do polo Norte e abaixo da Antártida. Com o mapa aproximado, arrastar também passava dos polos.
- **O que mudou:** o mapa abre do polo Norte, encostado na barra, até a Antártida, na base da tela (no modo digitar, até o painel). Esse zoom é o mínimo, e arrastar não passa dos polos.
- **Efeito:** no celular, os países ficam 3,9 vezes maiores, e o mundo não cabe mais na largura: arrasta-se para os lados, e ele dá a volta. O mapa continua abrindo no Pacífico.
- **Medição:** 0 pixel além dos polos no celular, no tablet e no computador, em clicar e digitar, ao abrir, afastando e arrastando com e sem zoom. Também com o teclado aberto e o celular virado. O jogo respondeu ao toque em até 100 ms com o processador 6 vezes mais lento.
- **O que falta:** os continentes ainda mostram um pouco desse mar (Oceania, cerca de 117 pixels embaixo; América do Sul, 80), e fica para a rodada seguinte.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/mapaGeometria.ts` e o teste dele.
- **Verificação:** todas as etapas do `npm run check` passaram (461 testes, quatro novos). Nada foi testado num celular de verdade.
- **Commit:** "Mundo inteiro sem mar além dos polos".

### Rodada 354 — Continentes sem o mar que não existe

- **O defeito:** no celular (360 × 740), a Europa e a Ásia abriam com 121 pixels de mar acima do polo Norte, a Oceania com 117 abaixo da Antártida, a América do Sul com 80, e o quiz da OPEP com 146 somando os dois lados. No computador, de 31 a 73 pixels em vários mapas.
- **O que mudou:** o mapa anda até o polo encostar na borda e, quando falta altura, aproxima até onde nenhum país do quiz é cortado. Arrastar e aproximar também não passam dos polos.
- **Onde não dava para cobrir tudo:** Ásia e OPEP, no celular, já usam a largura toda. O mapa termina na Antártida, e o resto é o fundo da tela, e não mar.
- **Medição:** 0 pixel de mar além dos polos ao abrir em 12 mapas no celular e, em 7 deles, também no computador. Arrastando, com e sem zoom, também 0, menos na Oceania (celular) e no Mercosul (computador), em que o tempo da medição acabou antes. A América Central e a Oceania no computador não foram medidas de novo depois da mudança.
- **Toque (dedo simulado, 3 pixels ao lado do meio):** Europa 45 de 45, Ásia 48 de 48, América Central 21 de 21.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/GeoMap.css`, `src/components/mapaGeometria.ts` e o teste dele.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes, um novo). Nada foi testado num celular de verdade.
- **Commit:** "Continentes sem mar além dos polos".

### Rodada 355 — Oceania cheia no celular comprido, e a medição que faltava

- **O que mudou:** para cobrir a tela, o mapa do continente agora pode aproximar até os países encostarem nas bordas laterais (antes parava com 1% de folga de cada lado).
- **Por quê:** em celular comprido (412 × 915), a Oceania ainda deixava 15 pixels sem mapa embaixo. Agora são 0. Na Ásia, a sobra de fundo caiu de 193 para 179 pixels nessa tela e de 104 para 92 em 360 × 740; mais que isso cortaria países.
- **Medição que faltava na rodada 354:** Oceania e América Central (celular e computador), Mercosul e fronteira com a Rússia (computador): 0 pixel de mar além dos polos, ao abrir e arrastando, com e sem zoom.
- **Países escondidos:** em 8 mapas e 4 tamanhos de tela, nenhum país do quiz abre com o meio atrás da barra, da resposta ou dos botões. A exceção é a Rússia nos mapas da Europa: o meio dela fica na Ásia, fora da tela, mas a parte europeia aparece.
- **Fluidez:** arrastar o Mundo inteiro com o processador 6 vezes mais lento continua em um quadro a cada 17 ms, como na versão 0.109.5 (pior caso: 17 ms antes, 34 ms agora, uma vez).
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Oceania cobre a tela inteira no celular comprido".

### Rodada 356 — Botões e régua no lugar certo nos quizzes de membros e fronteiras

- **O que mudou:** no celular em pé, os botões de zoom dos quizzes "Membros de…" e "Países com fronteira com…" saíram de cima do mapa, no alto, e foram para baixo. A régua de distância fica na borda do mapa, e não mais solta no vazio embaixo dele.
- **Por quê:** no alto, os botões cobriam o norte da Rússia no quiz dos vizinhos dela, e Svalbard no da União Europeia. Na OPEP e na Rússia, a régua ficava até 250 pixels abaixo do mapa.
- **Medição:** nos 8 quizzes, em 4 tamanhos de celular, os botões não cobrem nenhum país do quiz ao abrir, com uma exceção: um pedaço da Grécia no quiz da Alemanha, em telas baixas (320 × 568 e 360 × 640). A régua fica a 8 pixels da borda do mapa, desce com ele ao aproximar e volta ao afastar.
- **Arquivos:** `src/components/GeoMap.tsx` e `src/perguntas/Perguntas.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Botões de zoom e régua sem cobrir países nos quizzes de membros".

### Rodada 357 — Mapas de estados maiores no celular

- **O que mudou:** nos quizzes de estados e regiões, o país abre o maior possível, até 94% da largura ou da altura livre. Antes havia uma folga fixa em volta: a Itália usava 81% da largura do celular, a Suécia 71% e o Chile 50%.
- **Ganho:** pela conta, com a tela de 360 × 740, os mapas crescem 11% no caso do meio e até 25% (Moçambique), em 183 de 184 países. Ficam de fora os países com ilhas em quadros e os quizzes de cidades.
- **Sem esconder nada:** se uma região cairia atrás dos botões de zoom, o mapa sobe; se não há espaço, abre um pouco menor (Filipinas). No modo digitar, com os botões no alto, o mapa desce quando sobra espaço (Itália e Japão).
- **Minimapa:** países finos como o Chile ganharam o anel laranja, que faltava. Ao escolher o canto, esconder uma região inteira agora pesa mais que cobrir a beirada de outra. Ele também espera o zoom inicial ser desenhado antes de medir.
- **Medição:** nenhuma região com o meio escondido em 37 países no celular (360 × 740), 10 deles também em outros dois tamanhos de tela. Parte deles foi medida antes dos últimos ajustes (minimapa e modo digitar).
- **Toque (dedo simulado, 3 pixels ao lado do meio):** Japão 47 de 47. Itália 19 de 20: na Ligúria, uma faixa curva, o meio calculado pelo robô cai no mar; nenhum toque contou como erro.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/MiniMapa.tsx` e `src/components/mapaGeometria.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Mapas de estados abrem maiores no celular".

### Rodada 358 — Quizzes de cidades abrem mais perto das cidades

- **O que mudou:** o mapa do quiz de cidades abre no estado inteiro, no maior tamanho que cabe, ou mais perto quando as cidades ocupam só um pedaço dele. As cidades ficam com até 62% da tela, e o resto mostra o contorno do estado.
- **Por quê:** no celular, as 20 cidades de São Paulo ocupavam 34% da largura e quase se cobriam. A regra antiga só aproximava em casos extremos e fazia a conta sem olhar o tamanho da tela.
- **Medição (360 × 740, 20 cidades, 16 estados):** São Paulo passou de 34% para 62% da largura, e os pares de pontos encostados caíram de 30 para 17; em Buenos Aires, de 48 para 41; na Flórida, de 12 para 10. Nenhum piorou; Texas ficou igual. Nenhuma cidade abre atrás da barra, da resposta, dos botões ou do minimapa.
- **Toque (dedo simulado, 3 pixels ao lado, processador 6 vezes mais lento):** São Paulo, Rio de Janeiro, Buenos Aires e Flórida, 20 de 20 cada, sem erro.
- **Também conferido, sem precisar mudar:** 9 países com ilhas em quadros (Espanha, Equador, Nova Zelândia, Taiwan, Maurício, Seicheles, Micronésia, Antígua e Barbuda e Palau): nenhuma região escondida.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Quizzes de cidades abrem mais perto das cidades".

### Rodada 359 — Fim de jogo com o continente inteiro à vista

- **O defeito (criado na rodada 354):** no celular em pé, ao terminar um quiz de continente, o cartão do resultado cobria metade da América do Sul e quase toda a Austrália.
- **O que mudou:** o mapa agora se ajusta ao espaço acima do cartão. Conferido em foto na América do Sul, na Oceania e na Europa. O Mundo inteiro usa o mesmo código, mas o fim dele não foi fotografado (198 países passam do tempo do teste).
- **No computador:** com o resultado ao lado, faltava a continuação do mundo à direita do mapa. Agora ela é desenhada.
- **Fluidez (processador 6 vezes mais lento):** Noruega, Canadá e Vietnã iguais à versão 0.109.5, um quadro a cada 17 ms. O Mundo inteiro também anda a 17 ms. A Ásia teve até 2 engasgos por passada, de 67 a 84 ms; falta comparar com a versão antiga.
- **Achado, ainda sem correção:** o mapa-múndi usado é arredondado perto dos polos. Em tela larga, nos cantos, sobra mar que não existe (Ásia e Antártida cortadas em curva). As medições das rodadas 353 a 355 só olhavam acima e abaixo dos polos. Corrigir pede outra projeção, que muda o formato de todos os países: decisão do usuário.
- **Arquivos:** `src/components/GeoMap.tsx`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Fim de jogo com o continente inteiro à vista".

### Rodada 360 — Versão 0.109.6

- **O que mudou:** só o número da versão, para o APK e o exe com as rodadas 353 a 359.
- **Engasgos da Ásia, comparados com a 0.109.5 (processador 6 vezes mais lento):** o de 50 ms por arraste já existia. O primeiro arraste ficou um pouco pior: um atraso único de até 84 ms no começo do gesto, contra até 50 ms antes. No resto, um quadro a cada 17 ms nas duas versões.
- **Por que ficou assim:** não há trabalho longo do código nesses momentos. A explicação mais provável é o preparo da imagem do mapa, que agora abre maior. Diminuir pediria um mapa menor ou borrado.
- **Arquivos:** `package.json`, `package-lock.json`, `README.md`, `android/app/build.gradle`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Versão 0.109.6".

### Rodada 361 — Cartão de resultado cabe em celular pequeno

- **O que mudou:** saiu do cartão de fim de jogo a frase "Nenhum erro.", que repetia o "Erros: 0" de cima. Em tela com menos de 360 de largura, os botões ficaram um pouco mais estreitos e cabem lado a lado.
- **Por quê:** em celular pequeno (320 × 568), o botão "Compartilhar" aparecia cortado. O mapa também ganhou espaço, porque o cartão ficou mais baixo.
- **Medição:** América do Sul e Tailândia em quatro telas (320 × 568, 360 × 640, 412 × 915 e 740 × 360): nenhum botão cortado. Com erros na partida (América do Sul), os três botões também aparecem inteiros; a lista de erros continua rolando dentro do cartão.
- **Arquivos:** `src/game/ClickGame.tsx`, `src/game/ClickGame.css`, `src/telas.test.tsx` e a frase apagada nos arquivos de idioma em `src/i18n/`.
- **Verificação:** todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade; os outros idiomas não foram fotografados.
- **Commit:** "Cartão de resultado cabe em celular pequeno".

### Rodada 362 — Respostas cabem nos botões em celular pequeno

- **O que mudou:**
  - "República semipresidencialista" não vaza mais do botão: quebra em "semi-presidencialista". Qualquer outra palavra maior que o botão também quebra em vez de vazar.
  - Em celular baixo (até 600 de altura), o mapa da pergunta ficou um pouco menor, e o botão "Próxima" aparece inteiro.
  - O "✓" e o "✗" ficam sempre junto da palavra. Com mouse, em janela estreita, ficavam sozinhos na linha de cima.
- **Como foi achado:** um robô abriu 70 quizzes de "Mais quizzes" em tela de 320 × 568, respondeu a uma pergunta em cada e procurou texto cortado, botões sobrepostos e botões fora da tela. Os menus (em português, alemão e polonês) não tinham defeito.
- **Verificação:** depois da correção, 52 dos 70 quizzes foram abertos de novo, e em nenhum o "Próxima" saiu da tela. Sete deles, em 320 × 568 e 360 × 600, foram refeitos com o ajuste final do mapa, sem mar falso dos lados. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Arquivos:** `src/perguntas/Perguntas.css`, `src/perguntas/Perguntas.tsx`, `src/extras/Extras.tsx`, `src/i18n/pt.ts`, `src/i18n/es.ts`.
- **Commit:** "Respostas cabem nos botões em celular pequeno".

### Rodada 363 — Palavras inteiras na letra grande e fluidez dos quizzes medida

- **O que mudou:**
  - Com letra grande e fonte para dislexia juntas, as respostas das perguntas com mapa usam uma letra um pouco menor. Nomes como "Champlain" partiam no meio.
  - Desfeita uma parte da rodada 362: o "✓" e o "✗" colados na palavra faziam nomes compridos ("Cordilheira", "Montserrat") partirem. Quando a palavra ocupa o botão todo, a marca volta a ficar na linha de cima.
- **Textos conferidos por robô (uma pergunta por quiz):** os 18 quizzes que faltavam em 320 × 568; 29 em alemão; 29 com letra grande; 29 com letra grande e fonte para dislexia. Também 56 telas de menus, estudo, bandeiras e capitais com letra grande. Só a última combinação de letra tinha defeito.
- **Fluidez (processador 6 vezes mais lento, 51 dos 70 quizzes):** a resposta aparece em até 50 ms. A abertura mais lenta foi "Países com fronteira com a Rússia", com 0,7 s. A demora de 2 a 3 segundos contada pelo usuário não apareceu.
- **Arquivos:** `src/perguntas/Perguntas.css`, `src/perguntas/Perguntas.tsx`, `src/extras/Extras.tsx`.
- **Verificação:** depois do ajuste final, 14 quizzes foram refeitos com a letra grande e larga, sem palavra partida. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Palavras inteiras nas respostas com letra grande".

### Rodada 364 — Mapinhas das perguntas sem mar falso

- **O que mudou:**
  - Em "Nomear no mapa", a Rússia aparecia minúscula, com o mundo inteiro no meio do quadro e 32% dele de mar que não existe. Agora ela enche o quadro. Canadá e Estados Unidos também abrem um pouco maiores.
  - Em "Ilhas do Pacífico", o mapa das ilhas Chatham, de Páscoa e Rapa Iti para no polo Sul. Nas Chatham, 22% do quadro era mar falso.
  - Oceanos e a Cordilheira dos Andes têm um tamanho mínimo, para o mundo cobrir o quadro. O Atlântico e o Pacífico perdem uma ponta no norte.
- **Como foi achado:** uma conta em cada mapa vê se algum ponto do quadro fica fora do planeta. Na primeira medição, de 889 mapas, 6 dos que caem no quiz tinham sobra.
- **O teste agora é permanente:** cobre todos os países, ilhas do Pacífico, do Caribe e da Grécia, lagos, cordilheiras, penínsulas, golfos, montanhas, desertos, mares, oceanos e rios.
- **Ainda sobra:** em celular baixo, onde o quadro fica mais largo, os oceanos podem mostrar um pouco de mar falso nos cantos. O mapa final do Oceano Antártico não foi fotografado.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/pertoDoQuadro.test.ts`.
- **Verificação:** fotos de antes e depois e 10 perguntas do quiz de verdade. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Mapinhas das perguntas sem mar falso".

### Rodada 365 — Oceanos sem mar falso também em celular baixo

- **O que mudou:** em celular baixo, o mapa dos oceanos Atlântico, Pacífico, Índico e Antártico fica um pouco mais estreito, sem os lados que mostravam mar que não existe. Os mares pequenos continuam na largura toda.
- **Por quê:** era a sobra anotada na rodada 364.
- **Conferido sem mudar nada:** os mapas de 10 regiões do modo estudo, em celular e computador. Os países aparecem inteiros. Só a Rússia, na Europa Oriental em celular em pé, passa da borda direita, como já era combinado.
- **Arquivos:** `src/extras/Extras.tsx`, `src/perguntas/Perguntas.css`.
- **Verificação:** fotos do Atlântico, do Pacífico e do Antártico em 360 x 600 e tamanho do quadro medido em mais 4 telas. O Índico só teve o tamanho medido. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Oceanos sem mar falso em celular baixo".

### Rodada 366 — Placar inteiro à vista com a fonte para dislexia

- **O que mudou:** nos quizzes de clicar, no celular, o placar do topo (acertos, erros e tempo) não fica mais debaixo do botão de voltar nem encosta na borda direita. Com a fonte para dislexia, a letra do placar acompanha a largura da tela e fica menor do que antes.
- **Por quê:** o placar não quebra linha. Com letra larga ele vazava pelos dois lados. No pior caso medido (letra grande e fonte para dislexia, tela de 360), isso acontecia em 16 dos 19 idiomas, inclusive português.
- **Conferido sem mudar nada:** com letra grande e fonte para dislexia, Europa, África, Ásia, Oceania e América do Sul abrem com os países à vista. Só a Rússia passa da borda, como já era combinado.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** placar no pior caso (198/198, 28 erros, 12:34) medido em 19 idiomas, 4 combinações de letra e 3 larguras de tela. Em 360 e 390 não sobrou defeito. Em 320, o indonésio com letra grande ainda passa 1 px da borda. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Placar inteiro com a fonte para dislexia".

### Rodada 367 — Resultado, ajustes e régua com a fonte para dislexia

- **O que mudou:**
  - Cartão de resultado: em tela pequena, com a fonte para dislexia, "Jogar de novo" e "Compartilhar" aparecem inteiros. Os textos e botões do cartão ficam menores do que antes.
  - Ajustes: "Dificuldade" não quebra mais no meio da palavra. Se faltar espaço, quem ocupa duas linhas é o valor ao lado ("Com fronteiras").
  - Régua do mapa: "2000 km" cabe na barra com a fonte para dislexia.
- **Por quê:** com letra grande e fonte para dislexia, um ou os dois botões do resultado ficavam cortados em 3 das 4 telas medidas, e os ajustes partiam palavras em 7 dos 19 idiomas.
- **Arquivos:** `src/game/ClickGame.css`, `src/index.css`, `src/components/GeoMap.css`.
- **Verificação:** América do Sul jogada até o fim, sem erros, com o cartão medido em 320 x 568, 360 x 640, 412 x 915 e 740 x 360. Ajustes medidos em 19 idiomas, em 360 de largura. O cartão só foi visto em português e sem erros na partida. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Resultado e ajustes cabem com a fonte para dislexia".

### Rodada 368 — Ilhas certas no mapa realista, e fluidez medida com cada opção

- **O que mudou:** no mapa realista, as Filipinas apareciam como um traço verde grosso com buracos, e Samoa aparecia azul, com o relevo do mar por dentro. Agora as ilhas de traço grosso e os países ampliados ficam de cor única, sem relevo. Os outros países continuam com o relevo.
- **Fluidez medida:** no quiz do mundo inteiro, com o processador 6 vezes mais lento, o arrasto ficou em 60 quadros por segundo nas 4 combinações testadas: mapa comum, realista, com rios, e realista com rios e sem fronteiras. O pior quadro levou 34 ms. O travamento de 2 a 3 segundos relatado não apareceu.
- **Ainda sobra:** no mapa realista, Trinidad e Tobago fica quase da cor do mar no quiz do Caribe.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/GeoMap.css`.
- **Verificação:** fotos do mapa realista no mundo inteiro, na Europa, na Oceania e no Caribe. Não vi os mapas de estados com ele. Todas as etapas do `npm run check` passaram (462 testes). Nada foi testado num celular de verdade.
- **Commit:** "Ilhas certas no mapa realista".

### Rodada 369 — Mapa realista liso, com relevo sem quadradinhos

- **O que mudou, só no mapa realista:**
  - O relevo dos países pequenos (Grécia) não aparece mais em quadradinhos: cada ponto mistura os 4 pontos vizinhos da imagem.
  - Trinidad e Tobago e os outros países miúdos ficam de cor única. Antes, Trinidad quase sumia no mar.
  - O relevo demora menos para ser calculado: na Grécia, de 3,4 para 2,6 segundos, e no mundo inteiro, de cerca de 5 para 4 ou 5 segundos (varia muito), com o processador 6 vezes mais lento.
  - A maior pausa durante o carregamento da imagem caiu de cerca de 400 para 215 ms, no mundo inteiro.
- **Ainda sobra:** quando o relevo entra na tela há uma pausa única de uns 400 ms, com o processador 6 vezes mais lento. Antes foi de 519 ms na única medição feita. Fora ela e a do carregamento, o arrasto fica em 60 quadros por segundo.
- **Um palpite errado:** achei que o tempo ia quase todo em converter pontos da tela em coordenadas. Converter 64 vezes menos quase não mudou o total; o que mais pesava era ler as cores da imagem.
- **Arquivos:** `src/components/relevo.ts`, `src/components/relevo.test.ts`, `src/components/GeoMap.tsx`, `src/components/GeoMap.css`.
- **Verificação:** fotos do mundo inteiro, Europa, África, Caribe e dos estados do Brasil, Grécia, Japão e Indonésia, em parte no tema escuro. As fotos do Caribe, África, Brasil e Indonésia são de antes da mudança no cálculo. Todas as etapas do `npm run check` passaram (463 testes, 1 novo). Não testei no exe nem num celular de verdade.
- **Commit:** "Relevo do mapa realista liso e mais rápido".

### Rodada 370 — Versão 0.109.7

- **O que mudou:** número da versão, para o APK e o exe com as melhorias das rodadas 361 a 369.
- **Por quê:** o APK e o exe saem a cada 10 rodadas.
- **Arquivos:** `package.json`, `package-lock.json`, `README.md`, `android/app/build.gradle` (versionCode 145).
- **Verificação:** todas as etapas do `npm run check` passaram (463 testes). O APK abre o site, que continua na 0.109.5 até ser publicado.
- **Commit:** "Versão 0.109.7".

### Rodada 371 — Conferência do resultado com erros e dos mapas em tablet

- **O que mudou:** nada no app. Foi uma rodada de conferência, e nenhum defeito para corrigir apareceu.
- **Resultado com erros:** no quiz da América do Sul, em tela de 360 × 640, os três botões do cartão cabem nos 19 idiomas, com a letra comum e com letra grande mais fonte para dislexia.
- **Tablet (768 × 1024 e 1024 × 768):** Europa (Clicar e Digitar), África, Ásia e América do Sul abrem com todos os países na tela, menos a Rússia, que passa da borda na Europa como combinado. Os estados de Canadá, Chile, Suécia, Grécia, Japão, Indonésia, Tailândia e Dinamarca também aparecem todos. A Oceania só foi medida em pé. O mundo enche a altura da tela e o resto aparece arrastando para o lado.
- **Tentativa desfeita:** numa foto, a nota de disputa cobria parte do nome "Venezuela" no fim do jogo. A correção mexia no nome da resposta revelada, que não estava na tela em nenhum dos 24 finais de jogo medidos na versão antiga. Pelo código, o nome da foto deve ser o do erro, que some sozinho. A mudança foi retirada.
- **Arquivos:** só este diário e `PROGRESS.md`.
- **Verificação:** todas as etapas do `npm run check` passaram (463 testes). Nada foi testado num tablet de verdade.
- **Commit:** "Conferência do resultado e dos mapas em tablet".

### Rodada 372 — No modo Digitar, o país abre abaixo dos botões

- **O que mudou:** no celular em pé, os quizzes de estados e de cidades do modo Digitar abrem com o país abaixo dos botões de zoom e do mini-mapa.
- **Por quê:** o cálculo da área livre ignorava os botões, que ficam no alto da tela nesse modo. O norte da Suécia, da Noruega (Svalbard), da Finlândia e da Tailândia abria embaixo deles.
- **Medida:** em oito países (Suécia, Noruega, Finlândia, Grécia, Japão, Canadá, Tailândia e Dinamarca), quatro tinham região sob os botões em 360 × 740 e todos em 360 × 560. Agora nenhum tem.
- **O preço:** o país abre menor quando é a altura que manda. A Suécia ocupa cerca de 25% menos área em 360 × 740 e 35% menos em 360 × 560. Dá para aproximar.
- **Também conferido:** França, Portugal, Chile, Vietnã e cidades da Califórnia abrem fora dos botões; nas Filipinas, só uma ilhota do norte encosta neles. A tela depois de Desistir continua certa.
- **Placar:** o espaço mínimo entre os itens passou de 8 para 6 pixels em telas de até 420 de largura. O indonésio com letra grande passava 1 pixel em 320; agora os 19 idiomas cabem em 320, 360 e 390, com as quatro combinações de letra.
- **O que falta:** no tablet em pé, a pontinha nordeste de Hokkaido (Japão) ainda fica sob os botões.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/game/JogoTela.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (463 testes). Nada foi testado num celular de verdade.
- **Commit:** "País abre abaixo dos botões no modo Digitar".

### Rodada 373 — O mapa do modo Digitar termina onde a caixa começa

- **O que mudou:** no celular, o mapa do modo Digitar não entra mais por baixo da caixa de escrever.
- **Por quê:** a caixa tem de 175 a 179 pixels de altura, e o mapa só reservava 155. Em celulares baixos, a moldura da Madeira (Portugal), dois quadros de ilhas da Nova Zelândia e o sul dos Estados Unidos abriam cortados.
- **Medida:** em 360 × 740 e 360 × 560, com letra grande e fonte para dislexia, o mapa acaba no mesmo ponto em que a caixa começa, e Portugal, Estados Unidos e Nova Zelândia aparecem inteiros.
- **Mar falso:** fotos de Europa, Mundo e América do Sul no modo Digitar, ao abrir e depois de arrastar para os dois lados, não mostram mar além dos polos.
- **Também conferido, sem defeito:** em dez países no modo Clicar (celular e tablet em pé) e nos continentes, América Central e Caribe nos dois modos (celular), nada abre com mais de 25% coberto por botões, pergunta ou mini-mapa. O medidor não enxerga lugares menores que 4 pixels.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (463 testes). Nada foi testado num celular de verdade.
- **Commit:** "Mapa do modo Digitar não entra sob a caixa".

### Rodada 374 — Com o teclado aberto, os botões de zoom não cobrem mais o mapa

- **O que mudou:** no modo Digitar, com o teclado do celular aberto, os botões de zoom saem da tela. Quando o teclado fecha, eles voltam. Com ele aberto, a pinça continua aproximando o mapa.
- **Por quê:** com o teclado sobra pouco mapa, e os botões cobriam lugares inteiros: Flórida, Luisiana e parte de Geórgia, Alabama e Mississippi em 360 × 440, e quase toda a América do Sul, no mapa-múndi, em 360 × 340.
- **Onde vale:** só em tela de toque com até 600 pixels de largura e 520 de altura. No computador os botões continuam.
- **Medida:** em Suécia, Grécia, Portugal, Estados Unidos, Europa, Mundo e Caribe, nos dois tamanhos, nenhum lugar abre com mais de 25% coberto, e os botões voltam ao fechar o teclado.
- **Arquivos:** `src/game/JogoTela.css`.
- **Verificação:** todas as etapas do `npm run check` passaram (463 testes). O teclado foi imitado encolhendo a tela; a pinça não foi testada de novo nesta rodada, e nada foi testado num celular de verdade.
- **Commit:** "Botões de zoom saem com o teclado aberto".

### Rodada 375 — Modo domínio responde na hora; versão 0.109.8

- **O que mudou:** ao tocar em "Domínio Europa" ou "Domínio América", o título aparece na hora, e o mapa e a lista entram em seguida. Ao escolher "Mundo inteiro", o mapa é medido em pedaços pequenos, nos intervalos livres.
- **Por quê:** o mapa era calculado antes de a tela responder, e o toque parecia não ter valido. No mundo, o cálculo inteiro prendia a tela enquanto a pessoa escolhia o modo.
- **Medida (celular simulado, 6 vezes mais lento):** o domínio responde em 31 a 65 ms, contra 600 a 673; o mapa e a lista ainda levam cerca de meio segundo para aparecer. No mundo, a maior pausa caiu de 382 a 513 ms para 199 a 227, em quatro medidas de cada lado.
- **Já estava bom:** no modo Digitar, cada letra leva 9 ms e cada resposta certa no mundo, cerca de 90 ms.
- **O desenho não mudou:** as medidas de Mundo, Ásia, Oceania e Domínio Europa são iguais às de antes.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/GeoMap.tsx`, `src/components/adiantarMapa.test.tsx`, `src/dominio/DominioAmerica.tsx` e os arquivos com o número da versão.
- **Verificação:** todas as etapas do `npm run check` passaram (464 testes, um novo). Nada foi testado num celular de verdade.
- **Publicação:** autorizada pelo usuário em 2026-12-25. O APK e o exe continuam na 0.109.7.
- **Commit:** "Versão 0.109.8: domínio responde na hora".
