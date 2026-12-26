# Outras telas

| Tela | Arquivo |
|---|---|
| Início, menus, escolha de quiz, ajustes | `src/App.tsx` (o tipo `Tela` lista todas) |
| Ajustes salvos e aplicados | `src/config.ts` |
| Desafio diário (10 perguntas, iguais para todos no dia) | `src/diario/Diario.tsx`, `src/game/diario.ts` |
| Estatísticas e conquistas | `src/estatisticas/`, `src/game/estatisticas.ts`; total de quizzes em `src/game/catalogo.ts` |
| Buscar | `src/pesquisa/` |
| Ajuda | `src/ajuda/` |
| Jogadores do aparelho | `src/usuarios/`, `src/game/usuarios.ts` |
| Códigos ("FPS" libera "Mostrar FPS") | `src/components/Codigos.tsx` |
| Botão Voltar do Android | `src/components/voltaAndroid.ts` |

- As telas grandes são carregadas depois (`telaAdiada`), nas folgas, para abrir sem "Carregando". O "Mais quizzes" só vem no Modo treino ou na Busca.
- Tela nova precisa do Voltar do Android funcionando.
