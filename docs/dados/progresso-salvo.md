# Progresso salvo no aparelho

Fica no `localStorage`; não há servidor nem conta. **Mudar uma chave ou o formato apaga o progresso de quem já joga.**

| Chave | O que guarda | Código |
|---|---|---|
| `seterra:config` | ajustes | `src/config.ts` |
| `seterra:usuarios` | até 5 nomes e quem está jogando | `src/game/usuarios.ts` |
| `seterra:hist:<quiz>:<modo>:<dificuldade>` | 10 melhores resultados de cada pessoa: `valor` (tempo) e `fracao` (acerto de 0 a 1; falta nos anteriores à rodada 434) | `usuarios.ts` |
| `seterra:recorde:…`, `seterra:recordes`, `seterra:relogio:…` | recordes | `src/game/recordes.ts` |
| `seterra:estatisticas` | partidas por quiz | `src/game/estatisticas.ts` |
| `seterra:dominio:<lugar>:<nível>` | acertos em estados e cidades | `src/game/dominio.ts` |
| `seterra:leitner` | revisão espaçada | `src/game/leitner.ts` |
| `seterra:diario` | desafio diário | `src/game/diario.ts` |

- O prefixo `seterra:` é o nome antigo do app e precisa continuar.
- Só o histórico separa por jogador; recordes e domínio são do aparelho.
- Grave com `salvar` e leia com `lerRegistro` (`src/game/salvar.ts`): dado estragado não pode derrubar o app.
- Exportar e importar: `src/game/backup.ts` leva todas as chaves.
- Mudança de formato pede leitura do antigo e teste com dado antigo.
