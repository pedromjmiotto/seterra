# Estados e Modo domínio

`src/dominio/DominioAmerica.tsx` (serve todos os continentes, apesar do nome) e `src/game/dominio.ts` (progresso e medalhas).

- **Estados:** quiz das regiões de um país. **Modo domínio:** cidades de cada estado.
- As cidades de um país abrem com 80% no quiz de estados (`LIMITE_DESBLOQUEIO`); acerto de segunda vale metade.
- Dados de cada país: `src/data/estadosAmerica/`, carregados só quando o país abre.
- A tela de países mostra primeiro o título; mapa e lista entram em seguida (rodada 375).
- País com uma região só fica fora de Estados (`temQuizEstados`).

Caminhos: Modo treino > Mapas > Estados > Domínio Europa > Suécia > Digitar. Modo treino > Mapas > Modo domínio > Domínio América > Estados Unidos > Califórnia > Top 20 > Clicar.
- O mapa de países de cada continente abre na faixa de latitude dele (`mapaDoDominio.ts`); só a América abre inteira.
- Os mapas dos continentes são preparados já na aba dos países (`listaDominio` em `src/App.tsx`), uma tela antes. Não pôr a Ásia na frente da fila: piorava as Américas (rodada 429).
