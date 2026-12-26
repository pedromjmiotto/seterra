# Placar on-line

Pedido pelo usuário em 2026-12-26: os melhores resultados de cada quiz, entre todos os jogadores. **Espera a conta gratuita da Cloudflare, a mesma da caixa de sugestões.** O programa do servidor está pronto e testado em `servidor/` (rodada 501, `docs/publicacao/servidor.md`), sem publicar. Falta a parte do app e o filtro de palavrões, que precisa baixar uma lista aberta.

1. **Servidor:** um Worker (programa pequeno da Cloudflare) com um banco D1. Conferir limites e preço na página oficial antes de criar. Senha e chave ficam fora do repositório.
2. **O que é guardado:** apelido, quiz, modo, dificuldade, acerto, tempo e dia. Mais um código sorteado no aparelho, para a pessoa trocar ou apagar o próprio resultado. Sem e-mail, sem local. O endereço de internet não é gravado no banco.
3. **Só com escolha:** desligado de início. Na primeira vez, o app diz que o apelido aparece para todo mundo e pede um que não seja o nome verdadeiro. O nome já usado no aparelho não é enviado sozinho.
4. **No app:** na tela de começo do quiz, ao lado dos "10 melhores resultados" do aparelho. Mesma ordem: mais acerto primeiro, depois menos tempo (`melhorPrimeiro`, em `src/game/usuarios.ts`).
5. **Sem internet:** o jogo segue igual. O melhor resultado espera no aparelho e vai na próxima vez.
6. **Trapaça:** não dá para impedir de todo, porque a conta é feita no aparelho. O servidor recusa quiz que não existe no catálogo, tempo impossível e envios demais, e guarda só o melhor de cada pessoa por quiz.
7. **Apelidos:** 2 a 16 letras; precisa de filtro de palavrões e de um jeito de apagar um apelido ruim. Lista de palavras só de fonte aberta.
8. **Regra do offline:** é exceção, como a caixa de sugestões. No exe, liberar só esse endereço.
9. Publicar pede um sim novo.
