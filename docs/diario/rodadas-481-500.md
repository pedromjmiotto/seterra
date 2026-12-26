# Rodadas 481 a 500

### Rodada 481 — Ilhotas com a cor do terreno no realista

- **O que mudou:** no mapa realista, a ilha de poucos pontos na tela tinha o traço no verde escuro do país vizinho, sem o relevo por baixo: Bahamas, Pequenas Antilhas, Filipinas e o litoral do Canadá pareciam ilhas sem terreno. Agora o traço usa a cor do relevo daquele lugar, com o tom do país por cima. O modo clássico não muda.
- **Publicação:** a 0.116.0 foi para o site, com o sim do usuário na conversa.
- **Arquivos:** `src/components/mapaGl.ts`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos antes e depois de América do Sul, Ásia, Oceania e Canadá; gestos na Oceania realista no mesmo ritmo. Sem placa de vídeo, continua como antes. Não testado num celular de verdade.
- **Commit:** "Ilhotas com a cor do terreno no realista".

### Rodada 481, segunda parte — Terreno próprio nas ilhas pequenas

- **O que mudou:** a imagem do relevo passou a sair da versão detalhada da Natural Earth, usando só os pontos de terra. Cabo Verde ganhou relevo e a cor seca dele, Barbados a cor própria, e o litoral da Itália, da Islândia e das ilhas do Pacífico perdeu o turquesa do mar misturado. A imagem do app continua com 4096 x 2048 (o celular não gasta mais memória) e foi de 639 para 583 KB.
- **Arquivos:** `src/assets/relevo.jpg`, `scripts/dados/build-relevo.mjs` (no lugar de `build-relevo.ps1` e `estender-terra-relevo.mjs`), `DATA_SOURCES.md`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos de Maldivas, Malta, Cabo Verde, Barbados, Itália, Islândia, Tonga, Oceania e mundo. Atóis menores que uns 2 km seguem com a cor da terra vizinha. Não testado num celular de verdade.
- **Commit:** "Terreno próprio nas ilhas pequenas".

### Rodada 482 — Caixa de sugestões parada: o ntfy.sh não aceita páginas da web

- **O que mudou:** nada no jogo. O formulário, o texto trancado e os scripts foram feitos, mas o teste de envio real falhou, e o trabalho ficou no ramo local `caixa-de-sugestoes`.
- **Por quê:** o ntfy.sh recusa, por regra dele, envios de páginas de outros sites. Um formulário que nunca envia não entra no jogo.
- **Arquivos:** só `docs/`.
- **Verificação:** no ramo separado, 87 testes ligados à mudança passaram; sem internet, o aviso aparece e o texto continua no campo. No `melhorias-noite`, o código é idêntico ao da rodada 481, já conferido; a conferência inteira não foi repetida.
- **Commit:** "Registra a parada da caixa de sugestões".
