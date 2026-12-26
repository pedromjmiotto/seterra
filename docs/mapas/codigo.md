# Mapa: onde está no código

| Para mexer em | Vá em |
|---|---|
| Desenho, zoom, arraste e toque | `src/components/GeoMap.tsx`: `GeoMapBase`; `enquadrar` põe o mapa na tela |
| Conta pesada, guardada para reuso | `GeoMap.tsx`: `calcularMapa`, `mapaPronto` |
| Preparar o mapa enquanto a pessoa escolhe o modo | `GeoMap.tsx`: `adiantarMapa` (só com a tela parada: `folga.ts`); `mapaGeometria.ts`: `medidasAdiantadas` |
| Projeção e tamanho | `src/components/mapaGeometria.ts`: `enquadrarMapa`, `enquadrarPais`, `enquadrarEua` |
| Polos e zoom mínimo | `mapaGeometria.ts`: `cobrirPolos`, `prenderNosPolos` |
| Limite do arraste em estados e cidades | `mapaGeometria.ts`: `prenderNoQuiz` |
| Ilhas em quadros à parte | `mapaGeometria.ts`: `LUGAR_DAS_ILHAS`, `enquadrarComQuadros`; relevo delas: `relevo.ts`, `lugarEm` |
| Qual lugar foi tocado | `mapaGeometria.ts`: `alvoPerto`, `alvosSob`, `quemFoiTocado` |
| Nomes e setas | `src/components/rotulos.ts` |
| Relevo do "Mapa realista" | `src/components/relevo.ts` pede, `relevo.worker.ts` pinta fora da linha principal, `relevoContas.ts` tem as contas; de perto (mais de 14 pontos por grau), até 12 quadrados nítidos de `src/assets/relevo/` (`quadradosDe`); ao aproximar, `nitidoRef` (`GeoMap.tsx`) repinta o trecho à vista |
| Contorno leve durante o gesto | `src/components/mapaLeve.ts`, `simplificar.ts` (tolerância: `tamanhoEmGraus`) |
| Mini-mapa do canto | `src/components/MiniMapa.tsx` |
| Altura do mapa nos jogos | `src/game/JogoTela.css` |

- `enquadramento`: `mundo`, `continente` (polo a polo), `pais` (estados e cidades) ou `eua`.
- Os alvos do toque seguem a ordem das partes em `geometry.coordinates`: trocar por contorno leve desalinha.
- A altura da caixa de escrever está reservada em `JogoTela.css`. Se a caixa crescer, o mapa abre cortado.
- Trecho longo de fronteira segue reto em latitude e longitude (`comPassosCurtos`): o arco do D3 abria uma fenda de mar entre os EUA e o Canadá.
- Fendas de mar na fronteira: `node ferramentas/fendas.mjs` (uso no topo do arquivo). A fita que as tapa é a `fitaDaFronteira`.
- Vizinhos detalhados dos países de até 60 graus: `src/data/vizinhosPerto/`, gerado por `scripts/dados/build-vizinhos-perto.mjs` (o build compacta em TopoJSON, no `vite.config.ts`); quem troca é `emVolta`, que também deixa só o que se alcança arrastando (`aoAlcance`, em `mapaGeometria.ts`), no `DominioAmerica.tsx`.
