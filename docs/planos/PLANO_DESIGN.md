# Plano de design: aparência, intuitividade e início fácil

Objetivo: uma pessoa leiga abre o app e começa um quiz sem ajuda.
Enquanto este plano está ativo, não se adiciona conteúdo novo (quizzes, dados). Só se mexe em design, textos da interface e fluxo.

Regra de versão: cada bloco sai como uma versão MINOR (0.X.0). Cada bloco fecha com build, lint, testes e checagem no tamanho de celular.

## Bloco 1: começar em 10 segundos (versão 0.80.0) ✅
- [x] Botão "Começar" na tela inicial, que abre o mapa do mundo.
- [x] Descrição curta embaixo de Treino, Estudo e Desafio diário.
- [x] Rótulos em texto embaixo da lupa (Buscar), do "?" (Ajuda) e do menu (Ajustes).
- [x] Testes de tela ajustados ao novo botão "Começar".
- [ ] Captura de tela no tamanho de celular (ainda não feita).
- [ ] Teste com uma pessoa leiga (ver bloco 5).

## Bloco 2: reduzir a escolha (versão 0.81.0) ✅
- [x] Agrupar os quizzes de "Mais quizzes" por assunto em 6 grupos. Teste confere que cada quiz está em um só grupo.
- [ ] Cada grupo mostrar quantos quizzes tem (adiado: exige contagem por grupo).
- [ ] Cartão de quiz com uma frase do que ele pergunta e quantas perguntas tem.
- [ ] Barra de progresso ou contagem "3 de 10 feitos" em cada cartão.
- [ ] Recomendação simples depois do primeiro quiz: "Continue com a África" ou "Tente de novo: você errou em Ásia".

## Bloco 3: aparência e identidade visual (versão 0.82.0) ✅
- [x] Cores da marca definidas no tema claro e escuro. Textos com contraste de pelo menos 5,8:1 (medido).
- [x] Ícones de traço SVG na tela inicial, no Treino e nos quizzes (emojis trocados). Bandeira dos estados dos EUA continua em imagem.
- [x] Hierarquia de texto: título, corpo de 17 px e descrições de 16 px.
- [x] Globo decorativo já é a imagem principal da tela inicial.
- [x] Rótulos do topo em branco, legíveis sobre o cabeçalho.

## Bloco 4: retorno depois da resposta
- [ ] Depois de errar, o país certo pisca em verde no mapa, com uma frase curta de explicação.
- [ ] Animação só como resposta a uma ação (acerto, erro). Sem animação de entrada em todas as telas.

## Bloco 5: testar com leigos
- [ ] Testar com 5 pessoas que nunca usaram o app. Pedir para começar um quiz e anotar onde hesitam.
- [ ] Alvos de toque de pelo menos 44 px em todos os botões.
- [ ] Opção de reduzir animações nas configurações.
- [ ] Mensagens de erro em linguagem simples: o que aconteceu e o que fazer.

## Depois do redesenho (conteúdo volta depois destes blocos)
- Lote 3 restante (276 a 280 e itens 261 a 275, 278 e 279), itens de memória conferidos (253 a 260) e revisões de dados em `DATA_SOURCES.md`.
