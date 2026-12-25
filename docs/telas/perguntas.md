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
