# Medição de FPS — ANTES das correções

Aparelho: Android 10, tela 411x780, DPR 2.625, Chrome 158 (celular do usuário).
Ferramenta: `?bench` (10 quizzes, mesmo roteiro: zoom, arraste, zoom de volta).

| Quiz | Itens | FPS (rodada 1) | FPS (rodada 2) | >50 ms (1 / 2) | Pior quadro ms (1 / 2) |
|---|---|---|---|---|---|
| Mundo inteiro | 194 | 45 | 45 | 4 / 5 | 133 / 133 |
| Europa | 44 | 56 | 54 | 2 / 4 | 66 / 66 |
| Américas | 35 | 55 | 56 | 2 / 1 | 66 / 66 |
| África | 54 | 55 | 56 | 2 / 1 | 66 / 66 |
| Ásia | 48 | 56 | 55 | 1 / 1 | 66 / 66 |
| Oceania (ilhas) | 13 | 54 | 55 | 0 / 0 | 50 / 50 |
| Caribe (ilhas) | 21 | 55 | 54 | 1 / 1 | 66 / 66 |
| Europa Ocidental (dense) | 34 | 55 | 56 | 2 / 1 | 66 / 66 |
| Sub-região da África | 31 | 55 | 54 | 0 / 0 | 50 / 50 |
| Estados dos EUA | 50 | 60 | 60 | 0 / 0 | 17 / 17 |

Observação: no roteiro do benchmark, o celular fica perto de 55 FPS nos continentes. O mundo inteiro é o pior caso.
Os travamentos relatados pelo usuário não aparecem tão fortes neste roteiro: é possível que venham de outra interação (clique, troca de tela ou o primeiro carregamento).
