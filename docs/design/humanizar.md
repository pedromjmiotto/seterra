# Mais bonito e mais humano (pedido de 2026-12-26)

Análise da rodada 507, por fotos em 360 px (claro e escuro) e 1280 px.

## O que dava ar de modelo pronto
- Tela inicial: cinco cartões brancos iguais, sem dizer por onde começar.
- Botões parados: nada reagia ao dedo.
- Fim de quiz seco: "Fim de jogo" e uma frase, igual para 2 e para 10 acertos.
- Computador: a lista ocupa uma coluna estreita e o resto da tela fica vazio.
- Listas de continentes e de quizzes não mostram o que a pessoa já fez.

## Feito na 507
- "Começar" em dourado; nomes dos cartões em negrito.
- Toque, resposta certa, resposta errada e placar final animados.
- Níveis de habilidade com medalha própria (o globo do jogo).

## Feito na 508
- Fim de quiz com frase conforme o resultado e carimbo de passaporte quando não há erro (`src/components/Reacao.tsx`).
- Marcas nas listas: ✓ terminado, estrela dominado, "1/3" num continente (`src/components/Marca.tsx`).
- Favoritos vazio leva ao Modo treino.

## Feito na 509
- Computador (900 px ou mais): lista à esquerda e globo inteiro à direita na tela inicial.
- Desafio diário com a mesma reação dos quizzes.
- Estatísticas de quem nunca jogou: convite com o botão "Começar".

A lista da análise acabou. Próximas ideias vão para `docs/pendencias/fazer.md`.

## Feito na 510 (pedido do usuário)
- Favoritos com coração. Tela inicial sem "Começar": "Modo treino" é o primeiro, em dourado.
- Computador: painel ao lado dos menus (nível, semana do Desafio diário, país do dia, últimos quizzes e favoritos), listas em duas colunas e menus maiores em monitor grande.

## Feito na 511
- Computador: perguntas, respostas, bandeiras e mapas maiores; começo de Bandeiras e Capitais com o painel e dois cartões altos.
