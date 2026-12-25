# Diário: rodadas 401 a 420

### Rodada 401 — O mapa aparece antes ao tocar em "Jogar"

- **O que mudou (celular simulado, 6 vezes mais lento, para quem toca sem esperar nada):**
  - Mapa do mundo: 0,32 a 0,41 s; antes, 0,45 a 0,64 s.
  - África: 0,28 s; antes, 0,35 s. Europa: ganho pequeno, dentro da variação da medida.
  - Domínio da Ásia: pausa de cerca de 0,3 s; antes, 0,43 s. Oceania: o mapa aparece 0,1 s antes.
- **Como:** contornos, caixas e centros dos países são projetados ponto a ponto, sem as buscas do D3. A procura de fronteiras compara números em vez de textos.
- **Aparência:** nada muda. Os 1.204 contornos do mundo, da Oceania e do domínio da Ásia saíram idênticos na tela.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/GeoMap.tsx`, `src/components/semCorte.test.ts`.
- **Verificação:** todas as etapas do `npm run check` passaram (480 testes). Dois testes novos: um compara todos os países com o D3, em quatro mapas; o outro confere todas as fronteiras. Não testado num celular de verdade. Fora do site.
- **Commit:** "Mapa do mundo e dos continentes abrem mais rápido".
