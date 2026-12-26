# Perguntas e "Mais quizzes"

- **Capitais e bandeiras:** `src/perguntas/Perguntas.tsx`; sorteio em `src/game/perguntas.ts`.
- **Mais quizzes** (rios, lagos, vizinhos, moedas, membros…): `src/extras/Extras.tsx`. A lista está em `GRUPOS`, e cada pergunta é montada em `montar`. Regras em `logica.ts`, `governo.ts` e `mapaDosMembros.ts`.
- `entrega.ts` tira pergunta em que o nome entrega a resposta.
- O mapa da próxima pergunta é preparado antes; a pergunta aparece antes do mapa.
- Alternativas não podem ter duas respostas certas: países com dado duvidoso ficam fora da pergunta.
- Nota de país em disputa: `src/components/NotasDisputa.tsx` e `src/data/disputas.json`.
- Quizzes de membros e fronteiras (`.membros-mapa`): no celular em pé, os botões de zoom ficam embaixo do mapa, nunca por cima.
- "Nomear no mapa" (`projecaoDoPais`): nação de ilhas da Oceania abre até mostrar uma terra grande; um teste confere.
- Quiz "Contorno do país" (`Contorno.tsx`, só pela Busca): guarda as ilhas próximas; território distante fica fora.
- **Enquadramento do mapinha (rodada 407):** todo lugar precisa mostrar costa ou fronteira (`referencia.test.ts`). Os do meio de um país enorme abrem mais longe (`SEM_REFERENCIA`); Maurício e Islândia também (`LONGE`). País minúsculo tem contorno vermelho, porque o branco escondia as ilhotas.
- **Contorno do país (rodada 409):** países pequenos com desenho detalhado (Natural Earth 10m). Os com vizinho de terra vêm de `contornos.json`, só nesse quiz (`carregarContornos`); os países-ilha, de `contornosIlhas.json`, já em `carregarPaises` (rodada 410). Gerador: `scripts/dados/build-contornos.mjs`.
- **Mares e golfos (rodada 408):** desenhados por baixo da terra, porque o contorno da fonte invade a costa. O Oceano Antártico é visto do polo; a faixa irregular é o que a fonte traz. Lugar com menos de 10 px ganha círculo.
- **Mapa da pergunta (rodada 405):** o da próxima é preparado em fatias, um país por vez, enquanto a pessoa lê (`prepararMapa` em `Extras.tsx`). De uma vez só, travava até 0,28 s. O primeiro mapa do quiz (rodada 406) sai em fatias de 12 ms; o da próxima usa o tempo livre do navegador, porque fatia curta demorava e pesava em "Próxima".
- **Lista de erros (rodada 404):** nome comprido quebra ao lado do mapinha, que é menor em tela de até 340 px.
- **Bandeiras de estados (rodada 412):** `BandeirasEstados` em `src/extras/Extras.tsx` lista os países por continente (32: Brasil, Canadá, Estados Unidos e Itália no arquivo principal; os outros 28, desde a 448, em `src/data/bandeirasPaises/<PAÍS>.json`, trazidos ao escolher o país) e o quiz é só do país escolhido.
- **Mapa maior no celular em pé (rodada 428):** até 420 px de largura e a partir de 701 de altura, o mapa cresce até ficar quadrado e perde só as laterais do quadro (`Perguntas.css`). Um teste garante que o destaque não é cortado (`referencia.test.ts`); `.mapa-oceano` fica de fora.
- **Tablet e computador (rodada 431):** o mapa da pergunta usa a altura que sobra, até a largura dos botões (`ESTILO_MAPA` em `Extras.tsx`).
- **Tela baixa e deitada (rodada 431):** até 739 px de altura, respostas ao lado do mapa (`Perguntas.css`).
- "Membros" e "fronteiras": as faixas vazias acima e abaixo do mapa são da regra do polo a polo, e somem ao dar zoom.

- Menu de pausa (rodada 498): `usePausaSemRelogio`, em `src/components/usePausa.ts`. Mais quizzes e bandeiras de estados usam `TelaComPausa`, que troca a seta do cabeçalho pelo menu, e cada quiz avisa em que ponto está com `useAndamento`. No Desafio do Modo estudo não há menu: a seta é da tela de fora.
