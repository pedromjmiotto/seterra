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

## Maiores cidades do mundo

`src/maiores/MaioresCidades.tsx`, dados em `src/data/maioresCidades.json`. Fica no fim da lista de continentes; escolhe-se 25, 50, 75 ou 100. O mapa é o do mundo sem respostas (`features` vazio): os países são fundo, e as cidades acompanham a cópia do mundo que está na tela. O Digitar aceita o nome em qualquer idioma do jogo.

- Primeira abertura (rodada 499): `src/usuarios/BoasVindas.tsx`, quatro passos: boas-vindas e idioma, achar o Brasil num mapa de verdade, o que o app tem, e o nome. "Pular" vai direto ao nome. Aparece quando não há nome salvo. O idioma começa no do aparelho (`idiomaDoAparelho`, em `src/config.ts`); se o app não tem esse idioma, começa em inglês.
