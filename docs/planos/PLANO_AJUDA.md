# Planejamento: aba de ajuda (?)

Status: planejado, ainda não implementado.

## Onde fica
- No menu inicial, ao lado da lupa de pesquisa, um botão "?".
- Ao tocar, abre uma aba (ou painel) com a explicação de cada parte do jogo.
- As telas principais não recebem texto de ajuda. Tudo fica nessa aba.

## Conteúdo (um item por tema)
1. Como jogar cada modo: clicar, digitar, treino, estudo, desafio diário.
2. Modo contagem regressiva: quando libera (após um quiz completo) e como é o recorde.
3. Pontuação: como o fator de dica e de fronteiras muda os pontos.
4. Dicas: quantas por partida e o que cada uma mostra (letra ou região).
5. Quizzes extras: o que é cada um (vizinhos, maior, ordem por população, etc.).
6. Mapa: pinça para ampliar, arrastar, teclado (setas, Enter).
7. Progresso e recordes: onde ficam, como zerar.
8. Idioma e configurações.
9. Fontes dos dados e licenças (créditos exigidos, como CC BY do Live Atlas e do GVP).

## Textos
- Em português, inglês e espanhol, nos arquivos de `src/i18n/`.
- Cada item tem título e um parágrafo curto (máximo de 3 linhas no celular).

## Como implementar (quando aprovado)
- Um componente novo `src/ajuda/Ajuda.tsx` com o botão "?" e a lista acima.
- O botão fica no cabeçalho do menu inicial, ao lado da lupa.
- Sem dependência nova. Sem conexão externa (funciona offline).
- Teste de componente: o botão abre e fecha a aba, e a aba lista todos os temas.

## Perguntas em aberto
- A aba abre como tela cheia ou como painel sobre o menu?
- Os créditos (fontes e licenças) ficam só aqui ou também na tela Sobre?
