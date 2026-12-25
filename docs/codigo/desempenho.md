# Desempenho

Meça antes e depois, com o processador 6 vezes mais lento. O computador esconde o problema.

- **Tela primeiro, mapa depois:** `usePintou` segura o que é pesado até a tela aparecer.
- **Preparar nas folgas:** `adiantarMapa` calcula o mapa enquanto a pessoa escolhe o modo.
- **Sem corte (rodada 397):** `semCorte` pula a procura do meridiano de corte do D3 em quem não o cruza. O desenho sai igual (`semCorte.test.ts`). Todo contorno ou medida nova deve passar por ele.
- **Contas fixas adiantadas (rodada 397):** `adiantarPaises` mede limites e centro de cada país nas folgas, logo depois de abrir o jogo.
- **Dedo na tela:** durante o gesto, contorno leve; o detalhado entra depois. Afastando, o leve entra no meio do gesto (rodada 395).
- **Já tentado (rodada 395):** forçar essa troca no mesmo quadro (`flushSync`). O ganho se confundiu com a variação da medida. Desfeito.
- Arrastar já roda a 60 quadros por segundo na simulação.

## Medidas de 2026-12-25 (rodada 375, 6 vezes mais lento)
| Toque | Responde em | Maior pausa depois |
|---|---|---|
| Menus | 24 a 190 ms | cerca de 20 ms |
| Domínio Europa ou América (rodada 384) | 31 a 67 ms | 83 a 128 ms |
| Domínio Ásia ou Oceania (rodada 384) | cerca de 30 ms | 259 a 387 ms |
| Mundo inteiro | cerca de 30 ms | 199 a 227 ms |
| Região do estudo (rodada 383) | 92 a 236 ms | 70 a 115 ms |

- **Buscar (rodada 396):** o mundo e os continentes ficam prontos em cerca de 6 s; o quiz abre em 0,05 a 0,07 s, contra 0,35 a 0,55 s. Aberto antes disso, demora como antes. O preparo causa uma pausa de 0,1 a 0,2 s, só depois de 0,6 s sem escrever.
- **Ainda lento:** "Ponto de vista do mapa", nos Ajustes (0,17 a 0,29 s: relê todos os países), e o Caribe no estudo, se aberto logo (até 0,3 s).
- **"Países com fronteira com a China" e "Membros da OPEP" (rodada 397):** pausa de 0,30 a 0,36 s, contra 0,48 s. Desde a rodada 398, os oito mapas de membros e fronteiras são preparados na lista, em cerca de 4 s: abrem em 0,06 s. Antes desse tempo, demoram como na 397.
- Letra no Digitar: 9 ms. "Mapa realista" (rodada 393): 1,5 a 2,2 s para o relevo aparecer, com pausa de até 90 ms. Ligado ou não, arrastar e aproximar são iguais.
- Responder, terminar e recomeçar um quiz (rodada 393): 16 a 78 ms.
- **Já tentado (rodada 380):** calcular o mapa do domínio em fatias antes de mostrá-lo. A travada cai para 265 ms, mas o mapa aparece até 0,4 s depois. Desfeito.
- Abrir o app (rodada 399, celular 6 vezes mais lento): a tela inicial responde em cerca de 0,65 s, contra 0,75 s. O globo de enfeite vem pronto de `src/data/globo.json`, e a versão leve dos países confere a área com uma conta plana.
- **Já tentado (rodada 399):** gravar os dados grandes como texto (`json.stringify` no Vite). Não abriu mais rápido. Desfeito.
- **Cuidado com o medidor:** `toques.mjs` às vezes conta o mapa que entra depois como se fosse a resposta. Na dúvida, repita e compare.
