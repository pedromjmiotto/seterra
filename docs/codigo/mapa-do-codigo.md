# Mapa do código

Vite, React e TypeScript. Projeção de mapa com d3-geo. Comentários e nomes em português.

| Pasta | O que tem |
|---|---|
| `src/App.tsx` | todas as telas de menu e a navegação |
| `src/components/` | mapa (veja `mapas/codigo.md`), cabeçalho, notas, peças comuns |
| `src/game/` | jogos de clicar e digitar, e as regras sem tela (com teste ao lado) |
| `src/dominio/` | estados e cidades |
| `src/extras/` | "Mais quizzes" |
| `src/perguntas/` | capitais, bandeiras e contornos |
| `src/estudo/`, `src/diario/`, `src/estatisticas/`, `src/pesquisa/`, `src/ajuda/`, `src/usuarios/` | uma tela cada |
| `src/data/` | dados prontos |
| `src/i18n/` | textos por idioma |
| `src/dev/` | página de teste visual, fora do jogo |
| `scripts/dados/` | geram os dados prontos |
| `scripts/validacao/` | conferem países e cidades |
| `scripts/release/` | versão, APK e exe |
| `ferramentas/` | robôs de foto e medida |

## Achar coisas gastando pouco
- Busque o texto que aparece na tela em `src/i18n/pt.ts`; depois busque a chave dele em `src/`.
- `GeoMap.tsx` (1.084 linhas), `Extras.tsx`, `App.tsx` e `DominioAmerica.tsx` são grandes: busque a função e leia só o trecho.
- Não abra os JSON de `src/data/` inteiros.
- Os arquivos têm quebra de linha do Windows em parte: edição por script precisa preservar.
