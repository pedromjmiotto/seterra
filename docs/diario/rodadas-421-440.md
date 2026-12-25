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
