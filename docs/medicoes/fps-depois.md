# Medição de FPS — DEPOIS das correções (0.4.1)

Mesmo aparelho e mesmo roteiro da medição anterior (`docs/medicoes/fps-antes.md`).

| Quiz | FPS antes (r1 / r2) | FPS depois (r1 / r2) | >50 ms antes (r1 / r2) | >50 ms depois (r1 / r2) | Pior quadro ms antes → depois |
|---|---|---|---|---|---|
| Mundo inteiro | 45 / 45 | 42 / 44 | 4 / 5 | 8 / 6 | 133 → 116 |
| Europa | 56 / 54 | 55 / 56 | 2 / 4 | 4 / 1 | 66 → 66 |
| Américas | 55 / 56 | 55 / 56 | 2 / 1 | 2 / 2 | 66 → 66 |
| África | 55 / 56 | 54 / 57 | 2 / 1 | 0 / 1 | 66 → 50/66 |
| Ásia | 56 / 55 | 54 / 58 | 1 / 1 | 2 / 0 | 66 → 66/50 |
| Oceania (ilhas) | 54 / 55 | 56 / 54 | 0 / 0 | 0 / 0 | 50 → 50 |
| Caribe (ilhas) | 55 / 54 | 55 / 54 | 1 / 1 | 0 / 1 | 66 → 50/83 |
| Europa Ocidental (dense) | 55 / 56 | 53 / 54 | 2 / 1 | 1 / 2 | 66 → 66 |
| Sub-região da África | 55 / 54 | 54 / 55 | 0 / 0 | 1 / 0 | 50 → 66/50 |
| Estados dos EUA | 60 / 60 | 60 / 60 | 0 / 0 | 0 / 0 | 17 → 17/33 |

Conclusão: nenhuma diferença consistente. Todas as variações estão dentro do ruído entre rodadas.
O teto de 60 FPS limita os quizzes leves; o mundo continua em torno de 43 FPS nas duas versões.
As correções feitas (cópias visíveis, zoom por quadro, hover sem filtro) não são o gargalo medido por este roteiro.
