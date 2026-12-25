# Diário: rodadas 21 a 40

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

