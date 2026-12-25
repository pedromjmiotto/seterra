# Diário: rodadas 421 a 440

### Rodada 421 — A lentidão do celular reproduzida, e os rios com o mesmo defeito

- **O que mudou:** com "Rios e lagos no mapa" ligado, aproximar e arrastar pesa bem menos. Os 116 rios eram um desenho único; agora é um por rio.
- **Por quê:** o usuário pediu a correção da lentidão em todos os quizzes (2026-12-25).
- **Lentidão reproduzida:** o robô novo `placa.mjs` mede a placa de vídeo, que é quem pinta no celular. Versão do site contra a nova, sem os rios (soma e maior tarefa, em ms):

| Gesto | Américas, site | Américas, nova | África, site | África, nova |
|---|---|---|---|---|
| Aproximar já perto | 383, maior 69 | 19, maior 8 | 477, maior 88 | 30, maior 9 |
| Arrastar | 378, maior 54 | 19, maior 3 | 520, maior 114 | 21, maior 4 |
| Afastar | 447, maior 71 | 29, maior 5 | 941, maior 124 | 76, maior 12 |

- **Rios com mapa realista:** aproximar já perto, 136 → 24 nas Américas, 160 → 24 no mundo e 161 → 67 na Noruega.
- **Também medidos, sem defeito:** estados de EUA, Brasil, Canadá, Indonésia, Rússia e Noruega, domínio, estudo e quiz com tudo respondido. O Canadá é o mais pesado (maior tarefa de uns 35 ms), pelo litoral recortado.
- **Arquivos:** `src/components/GeoMap.tsx`, `ferramentas/placa.mjs`.
- **Verificação:** todas as etapas do `npm run check` (490 testes); fotos com rios nas Américas e no Brasil. Não testado num celular de verdade. Entrou depois do APK e do exe da 0.111.0.
- **Commit:** "Lentidão reproduzida e rios em desenhos separados".

### Rodada 422 — Nenhum outro mapa pesado para a placa de vídeo

- **O que mudou:** nada no app. O robô `placa.mjs` ganhou `SO`, para medir só alguns gestos.
- **Medição (maior tarefa ao arrastar e ao afastar, a partir da abertura):** estados de 18 países, entre eles os de contorno mais recortado: 17 ms na China, 13 no Canadá e na Rússia, 10 ou menos nos outros. Capitais do Brasil e dos EUA, um grupo de estados, cidades e o Digitar (Europa, mundo e Brasil): 14 ou menos. Para comparar, a África na versão do site chegava a 114.
- **Ainda existe:** no mapa-múndi, a primeira aproximação faz uma pausa única de uns 60 ms (celular 6 vezes mais lento), na troca pelo contorno detalhado. Pequena demais para justificar mais código.
- **Verificação:** build e lint. Os testes não foram repetidos, porque o app é o mesmo da rodada 421.
- **Commit:** "Varredura da placa de vídeo nos outros mapas".
