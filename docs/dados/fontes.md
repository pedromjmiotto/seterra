# Dados de fonte

- Regra: nada inventado. Todo dado vem de fonte aberta guardada no projeto; as exceções estão no `CLAUDE.md`.
- `DATA_SOURCES.md` (raiz) registra origem, licença e data. É grande: procure o assunto com a busca e leia só a seção.
- Arquivos originais: `data/fontes/` (149 MB). O jogo usa os prontos, em `src/data/`.
- Quem gera cada arquivo pronto: `scripts/dados/build-*.mjs`. Não edite o JSON pronto à mão; mude o script e gere de novo.

| Dado | Pronto em |
|---|---|
| 195 países, capitais, sub-regiões | `src/data/world.json` |
| Regiões de cada país | `src/data/estadosAmerica/<código>.json` (todos os continentes) |
| Cidades dos EUA | `src/data/cities/` |
| Rios, lagos, mares, desertos | `src/data/fisica.json`, `lugares.json` |
| Países em disputa e notas | `src/data/disputas.json` |
| Outros nomes aceitos no Digitar | `src/data/aliases.ts`, `aliasesIdiomas.json`, `nomesAceitos.json` |
| Textos do estudo | `src/data/study/` |

Faltou dado de fonte confiável: pare nesse item, avise e siga com o resto.
