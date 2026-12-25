# Diário: rodadas 441 a 460

### Rodada 441 — Menos lixo na memória, menos travadas

- **O que mudou:** mexer no mapa e abrir telas travam menos num celular lento. Quatro causas, todas nossas:
  - O desenho criava listas por país e por quadro só para saber o que está na tela. Era 87% da memória pedida durante os gestos, e a limpeza do navegador parava o mapa.
  - O cálculo dos contornos criava listas para cada ponto das fronteiras.
  - Com o mapa parado, o acerto das formas invisíveis refazia o estilo das 797 (41 ms). Agora só as ilhas aumentadas mudam.
  - Ligar a placa de vídeo e medir a tela aconteciam na mesma pausa. Agora são duas, menores.
- **Medição da memória:** nos gestos, Europa 24,6 → 2,2 MB e África 28,7 → 3,0 MB; ao abrir a Europa, 36 → 18,6 MB.
- **Medição dos quadros perdidos (8x mais lento, mais de 25 ms, cerca de 630 quadros):** África no Digitar 1 (112 ms) → 0; Canadá 0; América do Norte 0; mundo, no meio da rodada, 5 (até 108 ms) → 2 e 0 em duas vezes. Américas ainda perde 2 (75 ms), pela limpeza de memória que vem da abertura.
- **Pausa na primeira abertura (4x mais lento):** Domínio Europa 119 → 73 ms (média de 4), Europa Meridional no estudo cerca de 71 → 53 ms. Com a placa já ligada antes, não há diferença.
- **Os 2 ou 3 quadros da Europa não são do jogo:** aparecem no mesmo instante com o processador na velocidade normal, com menos de 1 ms de trabalho na página e na placa. Ao que tudo indica, é o relógio do navegador de teste.
- **Robô:** `PERDIDOS=1` no `quadros.mjs` diz o que acontecia em cada quadro perdido.
- **Arquivos:** `src/components/mapaGl.ts`, `GeoMap.tsx`, `mapaGeometria.ts`, `ferramentas/quadros.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; mesmas respostas da versão antiga na Europa, no Caribe, no mundo e na América do Norte com "Mapa realista", e no Domínio Europa no computador. Não testado num celular de verdade.
- **Commit:** "Menos lixo na memória ao mexer e ao abrir mapas".
