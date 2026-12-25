# Design

- **Cores, espaços e letra:** variáveis no topo de `src/index.css`. Tema escuro e daltonismo trocam só os valores; nunca escreva cor fixa num componente.
- **Marca:** azul-marinho `--cor-marca` e dourado `--cor-destaque`. Fundo claro azulado.
- **Letra:** Fraunces nos títulos, Atkinson Hyperlegible no texto, Noto Sans nas outras escritas, OpenDyslexic na opção para dislexia. Todas dentro do projeto.
- **Cores do mapa:** `--mapa-neutro` verde, `--mapa-primeira` branco, `--mapa-segunda` amarelo, `--mapa-vermelho`, `--mapa-contexto` verde escuro (vizinhos).
- **Domínio e estudo:** cinza sem progresso, amarelo parcial, verde completo.

## Toda tela precisa
- Caber em 320 px de largura e em celular baixo, sem rolar para o lado.
- Caber com letra grande e com a fonte de dislexia, nos 19 idiomas. Alemão, húngaro e indonésio são os mais compridos.
- Responder ao toque antes de fazer conta pesada (veja `codigo/desempenho.md`).
- Funcionar com o teclado do celular aberto, se houver onde escrever.
- Ter foco visível e respeitar "Reduzir movimento".
