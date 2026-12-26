# Rodadas 481 a 500

### Rodada 481 — Ilhotas com a cor do terreno no realista

- **O que mudou:** no mapa realista, a ilha de poucos pontos na tela tinha o traço no verde escuro do país vizinho, sem o relevo por baixo: Bahamas, Pequenas Antilhas, Filipinas e o litoral do Canadá pareciam ilhas sem terreno. Agora o traço usa a cor do relevo daquele lugar, com o tom do país por cima. O modo clássico não muda.
- **Publicação:** a 0.116.0 foi para o site, com o sim do usuário na conversa.
- **Arquivos:** `src/components/mapaGl.ts`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos antes e depois de América do Sul, Ásia, Oceania e Canadá; gestos na Oceania realista no mesmo ritmo. Sem placa de vídeo, continua como antes. Não testado num celular de verdade.
- **Commit:** "Ilhotas com a cor do terreno no realista".
