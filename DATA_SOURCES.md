# Fontes de dados

Todo dado do jogo vem de arquivo de fonte aberta guardado no projeto. Esta lista registra cada fonte, sua licença e a data de obtenção. Datas em UTC.

## Pacotes npm (geometrias e códigos)

| Dado | Pacote / arquivo usado | Versão | Licença | Obtido em | Uso |
|---|---|---|---|---|---|
| Contornos de países | `world-atlas/countries-50m.json` (derivado de Natural Earth) | 2.0.2 | ISC (pacote); dados Natural Earth em domínio público | 2026-12-11 | `src/data/geo.ts` |
| Contornos de estados dos EUA | `us-atlas/states-albers-10m.json` | 3.0.1 | ISC | 2026-12-11 | `src/data/geo.ts` |
| Nomes ISO 3166 em português | `i18n-iso-countries/langs/pt.json` | 7.14.0 | MIT | 2026-12-11 | nomes de países em `geo.ts` |
| Biblioteca de geometria/zoom | `d3-geo`, `d3-zoom`, `d3-selection`, `topojson-client` | ver package.json | ISC / BSD-3 (topojson-client) | 2026-12-11 | código |
| Bandeiras SVG | `flag-icons` | 7.8.0 | MIT | 2026-12-11 | ainda não usado |

## Arquivos baixados para `src/data/source/`

| Arquivo | Origem | Licença | Baixado em | Uso |
|---|---|---|---|---|
| `src/data/source/countries.json` | https://raw.githubusercontent.com/mledoze/countries/master/countries.json (projeto mledoze/countries) | ODbL 1.0 (ver LICENSE do repositório) | 2026-12-11 | Membro dos quizzes de países: campos `region`, `subregion`, `independent`, `cca2`. Usado para gerar `src/data/quizzes.ts`. |
| `src/data/source/us-states-wikidata.json` e `us-states-pt.rq` | Wikidata SPARQL (https://query.wikidata.org), consulta: estados (Q35657) com P300 `US-XX` e rótulos pt/en | CC0 (dados estruturados do Wikidata) | 2026-12-11 | Nomes em português dos 50 estados (`ESTADOS_PT` em `geo.ts`). 49 rótulos pt vieram do Wikidata. |

## Entradas manuais (com justificativa)

- **Arizona** (`ESTADOS_PT['04']`): o rótulo pt está ausente no Wikidata. O nome "Arizona" foi confirmado pela existência do artigo https://pt.wikipedia.org/wiki/Arizona (consulta à API do pt.wikipedia em 2026-12-11, pageid 22834). Conteúdo textual do artigo não foi copiado; só o título.
- **Kosovo**: sem código numérico ISO no `world-atlas`. Casado pelo nome presente no dado (`NOME_PARA_ID` em `geo.ts`) e recebe o id `XK`, código de uso comum sem ISO oficial. Nome vem do próprio dado. Incluído no quiz Europa por pedido explícito. Em `mledoze`, `independent` = false.
- **Turquia (TR)**: incluída no quiz Europa por pedido explícito. Em `mledoze`, region = Asia.
- **Chipre (CY)**: region = Europe em `mledoze`; incluída.
- **Exclusões do quiz Europa**: Cazaquistão (Ásia), Armênia, Azerbaijão e Geórgia (Cáucaso, região Ásia no `mledoze`).

## Critério dos quizzes

- Europa: `region === "Europe"` e `independent === true` em `countries.json`, mais Turquia (TR) e Kosovo (XK). Total: 47.
- Américas: `region === "Americas"` e `independent === true`. Total: 35.
- Estados dos EUA: os 50 estados de `us-atlas`, sem Distrito de Columbia (id FIPS 11). Total: 50.

## Problemas conhecidos (não afetam os quizzes atuais)

- O `i18n-iso-countries` (pt) traz nomes errados para o Congo: `CG` (República do Congo) sai como "República Democrática do Congo", e `CD` sai como "República Popular do Congo". Ambos ficam fora dos três quizzes desta parte. Antes de usar esses itens, o nome precisa de fonte confiável.
- Entidades sem id no `world-atlas` que não são quizzes (Somalilândia, Chipre do Norte, Glaciar Siachen, Território Britânico do Oceano Índico) são descartadas por `geo.ts`.
- Ilha Ashmore e Cartier tem o mesmo id da Austrália no `world-atlas`; `geo.ts` mantém a geometria de maior área.
