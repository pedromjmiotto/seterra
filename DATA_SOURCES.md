# Fontes de dados

Todo dado do jogo vem de arquivo de fonte aberta guardado no projeto. Esta lista registra cada fonte, sua licença e a data de obtenção. Datas em UTC.

## Pacotes npm (geometrias e códigos)

| Dado | Pacote / arquivo usado | Versão | Licença | Obtido em | Uso |
|---|---|---|---|---|---|
| Contornos leves dos países | `world-atlas/countries-50m.json`, simplificado por conta (0,05 grau) | 2.0.2 | ISC (pacote); dados Natural Earth em domínio público | 2026-12-11 | `src/data/paisesLeves.json`, gerado por `scripts/dados/build-paises-leves.mjs` |
| Globo de enfeite da tela inicial | `world-atlas/land-110m.json` (derivado de Natural Earth) | 2.0.2 | ISC (pacote); dados Natural Earth em domínio público | 2026-12-11 | `src/data/globo.json`, gerado por `scripts/dados/build-globo.mjs` |
| Vizinhos dos países de até 60 graus, com a costa detalhada | `world-atlas/countries-10m.json` (derivado de Natural Earth 10m), simplificado por conta | 2.0.2 | ISC (pacote); dados Natural Earth em domínio público | 2026-12-26 | `src/data/vizinhosPerto/`, gerado por `scripts/dados/build-vizinhos-perto.mjs` |
| Contornos de países | `world-atlas/countries-50m.json` (derivado de Natural Earth) | 2.0.2 | ISC (pacote); dados Natural Earth em domínio público | 2026-12-11 | `src/data/geo.ts` |
| Contornos de estados dos EUA | `us-atlas/states-albers-10m.json` | 3.0.1 | ISC | 2026-12-11 | `src/data/geo.ts` |
| Nomes ISO 3166 em português | `i18n-iso-countries/langs/pt.json` | 7.14.0 | MIT | 2026-12-11 | nomes de países em `geo.ts` |
| Biblioteca de geometria/zoom | `d3-geo`, `d3-zoom`, `d3-selection`, `topojson-client`, `earcut` (2026-12-25) | ver package.json | ISC / BSD-3 (topojson-client) | 2026-12-11 | código |
| Bandeiras SVG | `flag-icons` | 7.8.0 | MIT | 2026-12-11 | ainda não usado |

## Arquivos baixados para `data/fontes/`

| Arquivo | Origem | Licença | Baixado em | Uso |
|---|---|---|---|---|
| `src/data/fontes/countries.json` | https://raw.githubusercontent.com/mledoze/countries/master/countries.json (projeto mledoze/countries) | ODbL 1.0 (ver LICENSE do repositório). O app leva só `src/data/paisesFonte.json`, com 7 campos tirados dela por `scripts/dados/build-paises-fonte.mjs` | 2026-12-11 | Membro dos quizzes de países: campos `region`, `subregion`, `independent`, `cca2`. Usado para gerar `src/data/quizzes.ts`. |
| `src/data/fontes/us-states-wikidata.json` e `us-states-pt.rq` | Wikidata SPARQL (https://query.wikidata.org), consulta: estados (Q35657) com P300 `US-XX` e rótulos pt/en | CC0 (dados estruturados do Wikidata) | 2026-12-11 | Nomes em português dos 50 estados (`ESTADOS_PT` em `geo.ts`). 49 rótulos pt vieram do Wikidata. |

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
- Entidades sem id no `world-atlas`: Somalilândia e Chipre do Norte entram no contorno da Somália e do Chipre, como na visão da ONU, e o Glaciar Siachen no da Índia, que o controla (`comPedacos`, em `mapaLeve.ts`). Antes eram descartadas e apareciam como mar. O Território Britânico do Oceano Índico continua de fora.
- Ilha Ashmore e Cartier tem o mesmo id da Austrália no `world-atlas`; `geo.ts` mantém a geometria de maior área.

## Dados do mundo (Parte 6, em revisão)

| Dado | Origem | Licença | Obtido em (UTC) | Uso |
|---|---|---|---|---|
| Lista de países e nomes em português (`translations.por`), código ISO numérico, alfa-2 e alfa-3, região | `src/data/fontes/countries.json` (mledoze/countries, já baixado) | ODbL 1.0 | 2026-12-11 | `scripts/dados/build-world.mjs` → `src/data/world.json`. Obs.: marca o Vaticano como membro da ONU; o script o exclui da lista de 193. |
| Sub-região M49 (base da classificação) | `data/fontes/m49-iso.csv`, https://raw.githubusercontent.com/lukes/ISO-3166-Countries-with-Regional-Codes/master/all/all.csv | **Licença não identificada** (repositório marca "NOASSERTION") | 2026-12-11 | Agrupamento por sub-região. Pendente: trocar pela tabela oficial da ONU (unstats M49) ou confirmar a licença antes de publicar. |
| Divisão do modo estudo (ONU M49: 5 continentes e 22 sub-regiões) | Nomes conferidos em https://unstats.un.org/unsd/methodology/m49/ (página oficial da ONU). Países vêm de `data/fontes/m49-iso.csv` (acima) | Página oficial da ONU (uso público) | 2026-12-12 | `scripts/dados/build-study.mjs` → `src/data/study/*.json`. Nomes em português são tradução nossa, a revisar. |
| Capitais: nome em inglês e coordenadas | `data/fontes/ne_10m_populated_places_simple.geojson` (Natural Earth 10m, populated places, de https://github.com/nvkelso/natural-earth-vector) | Domínio público (Natural Earth) | 2026-12-11 | Campo `capitais` de cada país. Filtro: `featurecla == "Admin-0 capital"`. O arquivo não traz nomes em português. |

Pendências de dados do mundo (ver `docs/planos/REVISAO_MUNDO.md`):
- Nome em português das capitais: a Natural Earth não traz; ficam pendentes.
- Capitais com mais de uma entrada na Natural Earth: Bolívia (Sucre, La Paz), Costa do Marfim (Yamoussoukro, Abidjan), Mianmar (Naypyidaw, Yangon), África do Sul (4 entradas). Nauru e Palestina não têm capital na fonte.
- Bandeiras: pacote `flag-icons` 7.8.0 (MIT), arquivos `flags/4x3/<alfa-2>.svg`. Conferidos para os 195 países em 2026-12-11.
- Obs.: a capital de Cazaquistão vem como "Nur-Sultan" na Natural Earth (nome antigo). Confirmar antes de publicar.

## Decisões de 2026-12-11 (respostas do usuário)
- **Nomes das capitais em português:** escritos a partir do conhecimento do modelo, autorizados pelo usuário. Arquivo: `scripts/dados/capitais-pt.mjs`. Revisar antes de publicar.
- **Astana:** nome oficial, substitui "Nur-Sultan" da Natural Earth.
- **Johannesburg:** excluída. A Natural Earth a traz como capital, mas a África do Sul tem três capitais: Pretória, Cidade do Cabo e Bloemfontein.
- **Nauru e Palestina:** marcados como `capitalInexistente`, sem capital inventada.
- **Mais de uma capital:** todas ficam em `capitais`. O jogo aceitará cada uma em qualquer ordem (a implementar).
- **Pendências a revisar com a fonte:** a Natural Earth lista Dar es Salaam como capital da Tanzânia, Cotonu como capital do Benin e Yamoussoukro como capital da Costa do Marfim. Não alterei esses dados.

## Correções de capitais oficiais e mapa-mundo (Parte 6/7)
- Capitais corrigidas para as oficiais (`CAPITAIS_OFICIAIS` em `scripts/dados/build-world.mjs`): Benin (Porto-Novo), Tanzânia (Dodoma), Costa do Marfim (Yamoussoukro), Mianmar (Naypyidaw), Sri Lanka (Sri Jayawardenepura Kotte), Burundi (Gitega), Andorra (Andorra la Vella), Palau (Ngerulmud).
- Coordenadas: vêm da Natural Earth. Andorra usa o ponto "Andorra" da Natural Earth, que é a própria capital. Palau usa o ponto "Melekeok" (cidade-estado onde fica Ngerulmud), porque a Natural Earth não traz Ngerulmud. Revisar.
- África do Sul (três capitais) e Bolívia (duas capitais: Sucre e La Paz) mantêm as duas/três como oficiais.
- Israel mantém Jerusalém, como vem da Natural Earth. Revisar a posição oficial.
- Enquadramento por sub-região: `src/data/enquadramentos.json`, gerado por `scripts/dados/build-mapa.mjs` a partir da geometria (centro = média de um voto por país). A escala vem do ajuste automático da projeção.
- Países sem forma no countries-50m: só Tuvalu. O desenho dele nos quizzes vem do Natural Earth 10m (`src/data/paisesFaltantes.json`). A lista em `src/data/semGeometria.json` só é usada na página de desenvolvimento.

## Apelidos (aliases.ts) conferidos
- Cada apelido de `scripts/dados/apelidos-candidatos.json` foi consultado na API da Wikipédia em português (`scripts/validacao/conferir-aliases.mjs`, 2026-12-11). Só entra em `src/data/aliases.ts` se cair no mesmo artigo do nome oficial de `world.json`. Resultado: 28 de 32 confirmados (`scripts/dados/apelidos-confirmados.json`).
- Ficaram de fora por não caírem no mesmo artigo: "Timor Oriental", "Estados Federados da Micronésia", "RDC" e "Congo-Brazzaville". Para o Congo a Wikipédia separa República do Congo e República Democrática do Congo; não aceitamos apelidos ambíguos.
- Projeção dos EUA: o dado Albers já vem com o eixo certo; removido o espelhamento vertical que deixava o mapa de cabeça para baixo.

## Cidades dos EUA (src/data/cities/)
- **Gazetteer de lugares 2024** (US Census Bureau, domínio público). Arquivo: `https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_Gaz_place_national.zip`, baixado em 2026-12-11. Cópia bruta: `data/fontes/censo/2024_Gaz_place_national.zip` e `data/fontes/censo/2024_Gaz_place_national.txt`. Usado para nome, tipo (LSAD) e coordenadas (INTPTLAT/INTPTLONG).
- **Estimativas de população por município 2024** (US Census Bureau, Vintage 2024, população em 1º/07/2024). Arquivo: `https://www2.census.gov/programs-surveys/popest/datasets/2020-2024/cities/totals/sub-est2024.csv`, baixado em 2026-12-11. Cópia bruta: `data/fontes/censo/sub-est2024.csv`. Campo usado: POPESTIMATE2024.
- Contornos dos estados para `validate:cities`: `us-atlas` (states-10m.json), dados do Census, domínio público.
- Regra: cidade = município incorporado com LSAD 21 (borough), 25 (city), 43 (town), 47 (village). Exclui CDP (57), comunidades e zonas urbanas de Porto Rico (55, 62) e 'metro township' (35). Não usa distrito de Columbia nem Porto Rico.
- Casos especiais incluídos e marcados com o campo `especial` (para conferência): Anchorage (municipalidade), Juneau, Sitka e Wrangell (cidade e borough), Bethel Park, Monroeville e Murrysville (municipalidade), Milford, Indianapolis, Augusta, Athens, Macon-Bibb, Louisville/Jefferson, Lexington-Fayette, Butte-Silver Bow, Anaconda-Deer Lodge, Carson City, Princeton, Nashville-Davidson (parte 'balance' de governo consolidado: a população é da parte que o Census publica), Ranson (corporação), Greeley, Cusseta-Chattahoochee, Georgetown-Quitman, Webster, Echols.
- Lugares incorporados dos 50 estados sem estimativa de população no arquivo do Census: 35, excluídos e não conferidos um a um (o script imprime a contagem).
- Ano da fonte: 2024 (campo `ano` em cada cidade).
- Coordenadas do Census são pontos internos ("internal point"): alguns caem sobre água ou fora do polígono de terra do estado. `validate:cities` os aponta; não foram alterados. Decisão do usuário: manter. Lista em `scripts/validacao/excecoes-cidades.json` (9 casos); qualquer outro ponto fora do polígono faz o script falhar.

## Domínio EUA (uso das cidades)
- Estados em longitude/latitude: `us-atlas/states-10m.json` (domínio público, US Census Bureau), via pacote `us-atlas`.
- Projeção: d3 `geoAlbersUsa`, a mesma para estados e cidades.
- Progresso do jogador: localStorage, chave `seterra:dominio:<fips>:<nível>`. Domínio do estado = melhor fração de acertos entre os níveis jogados.

## Parte 12 — PWA e ícones
- vite-plugin-pwa (licença MIT), usado para manifesto e cache offline do build.
- Ícones public/icon-192.png e public/icon-512.png: gerados em código sem fonte externa (círculo branco e faixa verde sobre azul). Sem licença de terceiros.

## Parte 13 — Idiomas, estatísticas e publicação
- **Nomes oficiais em inglês dos estados:** `src/data/estadosEua.json`, gerado por `scripts/dados/build-estados-en.mjs` a partir de `data/fontes/censo/sub-est2024.csv` (US Census Bureau, Vintage 2024, domínio público). Uso em todos os idiomas.
- **Nomes de países em en e es:** pacote i18n-iso-countries (MIT), arquivos `langs/en.json` e `langs/es.json`. Registrados em `src/data/nomesPaises.ts`.
- **Textos da interface em en e es:** `src/i18n/en.ts` e `src/i18n/es.ts`, escritos neste projeto (sem fonte externa).
- **Nomes de sub-regiões e continentes em en e es:** rótulos deste projeto, em `src/i18n/`.
- **Capitais:** continuam só em português (sem fonte em inglês ou espanhol no projeto).
- **Desafio diário e estatísticas:** lógica própria, sem dado externo.
- **Ícones PWA:** gerados em código (ver Parte 12).

## Parte 14 — Tradução completa (pt, en, es)
- **Capitais em inglês e espanhol:** `src/data/capitaisIdiomas.json`, 196 entradas na mesma ordem de `world.json`. Origem: **conhecimento do modelo**, autorizado pelo usuário. Não há fonte de capitais em en/es no projeto. Revisar antes de publicar.
- **Nomes dos estados em espanhol:** `ESTADOS_ES` em `src/data/geo.ts`. Origem: conhecimento do modelo. Revisar antes de publicar.
- **Estados em português:** `ESTADOS_PT` (Wikidata, CC0, como antes). Em inglês: `src/data/estadosEua.json` (Census).
- **Cidades dos EUA:** nome oficial em inglês (Census) em todos os idiomas. Não foram traduzidas.
- **Nomes de países:** pt do dado; en e es do i18n-iso-countries (MIT).

## Parte 16 — Interface: fontes e centro dos mapas de continente
- **Fraunces** (títulos), pacote `@fontsource-variable/fraunces` 5.3.1, licença **SIL Open Font License 1.1**, empacotada em `node_modules` e embutida no build (sem CDN).
- **Atkinson Hyperlegible** (texto), pacote `@fontsource/atkinson-hyperlegible` 5.3.1, licença **SIL Open Font License 1.1**, embutida no build.
- Centro do mapa dos quizzes de continente: calculado a partir dos próprios países do quiz (centroide de cada país, pesos iguais). Nenhum dado novo.

## Inclusão de Taiwan, Kosovo e Saara Ocidental (0.10.2)
- Fonte dos países: `src/data/fontes/countries.json` (mledoze). Geometria: `world-atlas/countries-50m.json` (já usada).
- Capitais: Taipei e Pristina vêm da `ne_10m_populated_places_simple.geojson` (Natural Earth). El Aaiún vem de Laayoune, ponto da Natural Earth, lido pelo código do Marrocos (`coordenadaDe`).
- Nomes em português de Taipei (Taipé), Pristina e El Aaiún: do conhecimento do modelo, com exceção registrada no CLAUDE.md. **A revisar.**
- Região: Taiwan e Kosovo não têm linha na divisão M49 (`m49-iso.csv`). Classificação manual em `build-world.mjs` e `build-study.mjs`: Taiwan = Ásia Oriental, Kosovo = Europa Meridional (agrupado em Europa Ocidental). Saara Ocidental já vem na M49 (África Setentrional). **A revisar.**

## Domínio América (0.11.1)
- Estados e províncias: `data/fontes/ne_10m_admin_1_states_provinces.geojson` (Natural Earth 10m admin-1, domínio público), baixado de https://github.com/nvkelso/natural-earth-vector em 2026-12-12.
- Cidades: `data/fontes/ne_10m_populated_places_simple.geojson` (Natural Earth 10m populated places, domínio público). Cada cidade vai ao estado que a contém (point-in-polygon); ficam as 50 mais populosas, sem repetir nome no mesmo estado por estado.
- Rússia, Fiji, Nova Zelândia e Kiribati (2026-12-25): longitudes seguidas depois de 180°, e os pedaços que a fonte corta nesse meridiano juntados por `scripts/dados/linhaDeData.mjs`. Nenhum ponto novo.
- Saída: `src/data/estadosAmerica.json`, gerada por `scripts/dados/build-estados-america.mjs`. Países: América do Sul, Central e do Norte, sem o Caribe e sem os EUA (que têm o modo próprio).
- Nomes em inglês/local, como vêm da fonte. Não há nomes em português.

## Domínio América por estado: cidades GeoNames (0.13.0)
- Cidades: GeoNames, `data/fontes/geonames-cities500.txt` (arquivo `cities500.zip`, baixado de https://download.geonames.org/export/dump/ em 2026-12-13). Licença: Creative Commons Attribution 4.0 (CC BY 4.0), exigindo atribuição (já mostrada no modo). Usa-se cidades com pelo menos 500 habitantes, ordenadas por população.
- Estados: Natural Earth 10m admin-1 (`ne_10m_admin_1_states_provinces.geojson`, domínio público), baixado em 2026-12-12. Cada cidade vai ao estado em que cai (ponto dentro do polígono).
- Saída: `src/data/estadosAmerica.json`, gerada por `scripts/dados/build-estados-america.mjs`.
- Cobertura: 381 estados; 102 têm 50 cidades ou mais. Os demais têm menos cidades na fonte, e o modo mostra só as que existem. Não completei com cidades de memória, por regra do projeto.

## Modo Américas por país, quiz dos estados e cadeado (0.14.0)
- Estados: mesmos dados de `estadosAmerica.json`. Agora incluem todos os estados nomeados da Natural Earth, mesmo os sem cidade na fonte, para o quiz dos estados ficar completo.
- Cidades: GeoNames cities500 (CC BY 4.0), como na 0.13.0.

## Nomes dos estados em pt, es e en (0.16.0)
- Natural Earth 10m admin-1 (mesmo arquivo), campos `name_pt`, `name_es`, `name_en`. Saída: `src/data/estadosAmericaNomes.json`.
- Ajustes no script: preposição inicial retirada ("de Antofagasta"); quando a tradução só corta o nome local, repete outro estado do país ou troca o nome (San Andrés y Providencia), fica o nome local.

## Apelidos em inglês e espanhol (0.16.0)
- `scripts/dados/apelidos-candidatos-idiomas.json` conferido por `scripts/validacao/conferir-aliases-idiomas.mjs` nas Wikipédias en e es (consulta em 2026-12-13): só entra o que cai no mesmo artigo do nome oficial (i18n-iso-countries). Saída: `src/data/aliasesIdiomas.json`.

## Revisão dos nomes vindos do modelo (0.16.0, Wikidata, CC0, consulta em 2026-12-13)
- Capitais (P36): diferenças são quase todas grafias aceitas (ex.: Banguecoque/Bangcoque); nada foi alterado.
- Capital da Guiné Equatorial trocada de Malabo para **Ciudad de la Paz** por decisão do usuário (0.17.0); nome e coordenadas da Wikidata (Q1140136).
- Estados dos EUA em espanhol: conferem.
- Nome nativo: Bolívia, Suíça, Noruega, Peru e Paraguai usam o idioma principal entre os do mledoze. Moeda da Micronésia (USD) vem da Wikidata (P38).

## Ficha do país (0.19.0)
- Área, idiomas e fronteiras: `src/data/fontes/countries.json` (mledoze, ODbL). Só entra a fronteira que os dois países registram: a fonte põe a Índia como vizinha do Sri Lanka, que é uma ilha. As outras 318 foram conferidas em 2026-12-22 com os contornos da Natural Earth 10m; só Djibuti e Somália não se tocam lá, porque o mapa desenha a Somalilândia à parte.
- População (desde 2026-12-22): Banco Mundial, indicador SP.POP.TOTL, ano 2025, CC BY 4.0 (exige atribuição, mostrada na tela Sobre), de https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL, baixada em 2026-12-22 e salva em `data/fontes/banco-mundial-populacao.json`. Vaticano, Taiwan e Saara Ocidental não estão lá e continuam com a Wikidata. Antes, todos vinham da Wikidata, com anos misturados.
- População desses três (P1082, valor preferido ou maior) e ponto mais alto dos países da América do Sul (P610 + P2044, em metros): Wikidata, CC0, salvos em `data/fontes/wikidata-paises.json` (data no arquivo).
- Saída: `src/data/fichasPaises.json`, gerada por `scripts/dados/build-fichas.mjs`. O ponto mais alto serve de curiosidade enquanto o usuário não escreve a sua.

## Mapas dos EUA (0.19.0)
- Estados: `us-atlas/states-10m.json`; Canadá e México: `world-atlas`. Alasca na posição verdadeira (projeção Albers dos estados contíguos); Havaí na mesma escala, dentro de um quadro deslocado para perto da Califórnia.

## Domínio América dividido por país (0.20.0)
- `scripts/dados/build-estados-america.mjs` passa a gravar `src/data/estadosAmerica/<país>.json` e `src/data/estadosAmericaPaises.json`. Mesmas fontes.

## Cidades do Havaí (0.20.1)
- O Havaí não tem município incorporado no Census, então suas 50 cidades vêm de `data/fontes/geonames-cities500.txt` (GeoNames, CC BY 4.0), gerado por `scripts/dados/build-cities.mjs`.

## Animal símbolo e prato típico (0.23.0)
- Listas "List of national animals" e "National dish" da Wikipédia em inglês (CC BY-SA 4.0); nomes em pt/es pelos artigos correspondentes e, quando o artigo tem o nome científico, pelo rótulo da Wikidata (CC0). Consulta salva em `data/fontes/wikipedia-simbolos.json` (data no arquivo).
- Saída: `src/data/simbolosPaises.json`, gerada por `scripts/dados/build-simbolos.mjs`. Países fora das listas ficam sem o campo.
- **Para revisão:** nem toda escolha é oficial; alguns nomes sem artigo em português ficam em inglês ou com o nome científico.

### Revisão do animal e prato (0.23.1)
- `data/fontes/simbolos-revisao.json` vem do **conhecimento do modelo** (autorizado em 2026-12-13): preenche o que faltava e corrige nomes. Sobrepõe a Wikipédia. **Tudo marcado para revisão**: muitos países não têm animal nem prato oficial.

## Domínio Europa e Caribe (0.24.0)
- Mesmas fontes da América: Natural Earth 10m admin-1 (domínio público) e GeoNames cities500 (CC BY 4.0), por `scripts/dados/build-estados-america.mjs`. `topojson-server` (ISC, devDependency) une os polígonos.
- Europa: França, Itália, Espanha, Reino Unido, Irlanda, Eslovênia, Letônia, Malta, Macedônia do Norte e Kosovo agrupados pelo campo `region` (nomes sem tradução). Territórios distantes ficam de fora. Vaticano e Mônaco não têm unidades para um quiz.
- A fonte atribui a Crimeia à Rússia; o GeoNames atribui as cidades à Ucrânia, então a Crimeia não tem quiz de cidades.

## 50 cidades por estado e Domínio Ásia, África e Oceania (0.25.0)
- `data/fontes/geonames-extra.txt`: localidades dos arquivos completos por país do GeoNames (https://download.geonames.org/export/dump/, CC BY 4.0, baixados em 2026-12-13), só as que completam as 50 de cada estado. Gerado por `scripts/dados/build-cidades-extra.mjs`.
- Onde ainda há menos de 50, o GeoNames não tem mais localidades dentro do polígono; nada foi preenchido de memória.
- Muitas não têm população na fonte; a ordem entre elas é por sede administrativa e quantidade de nomes alternativos.
- Agrupados por região (campo `region`): além dos europeus, Filipinas, Tailândia, Azerbaijão e Uganda.

## Lugares do OpenStreetMap (0.27.0)
- Fonte: OpenStreetMap via Overpass API (overpass-api.de). © colaboradores do OpenStreetMap, licença ODbL. Baixado em 2026-12-13.
- Uso: completar estados/províncias que o GeoNames deixou abaixo de 50 cidades (place=city|town|village|hamlet, só nomes em alfabeto latino, ignorando lugares a menos de 1 km de um já listado).
- Geração: `scripts/dados/build-cidades-osm.mjs` → `data/fontes/osm-extra.txt`.

## Nomes de cidades por idioma (0.31.0)
- Fonte: GeoNames, `export/dump/alternatenames/{AE,BY,CN,DZ,MA,MK,RU,YE}.zip`, CC BY 4.0, baixado em 2026-12-13.
- Uso: nome em pt/en/es das cidades cujo nome original não usa alfabeto latino; sem nome na fonte, fica a forma latina do GeoNames.
- Geração: `scripts/dados/build-nomes-cidades.mjs` → `src/data/nomesCidades.json`.

## Geografia física, pontos turísticos e bandeiras de estados (0.33.0)
- Natural Earth (domínio público), baixado em 2026-12-13: `ne_10m_geography_regions_polys`, `ne_50m_geography_marine_polys`.
- Wikidata (CC0): Patrimônios Mundiais (pontos turísticos) e nomes dos estados.
- Wikimedia Commons: bandeiras dos estados do Brasil e dos EUA, só as marcadas como domínio público ou CC0; arquivo e licença de cada uma em `src/data/bandeirasEstados.json`. Mississippi ficou de fora (outra licença).
- Moedas e idiomas: `countries.json` (mledoze/countries, ODbL), nomes do CLDR gravados em arquivo (ver "Nomes dos idiomas e das moedas"). O quiz de moedas só usa países com uma moeda na fonte; as 184 foram conferidas com a Wikidata (P38, CC0) em 2026-12-22.
- Geração: `scripts/dados/build-extras.mjs` (pontos turísticos e bandeiras) e, desde 2026-12-22, `scripts/dados/build-lugares.mjs` (montanhas, desertos e mares).
- Rios (0.34.0): Natural Earth `ne_10m_rivers_lake_centerlines` (domínio público, 2026-12-13); nomes pt/en/es da Wikidata (CC0), casados pelo artigo em inglês com conferência de tipo e posição. Geração: `scripts/dados/build-rios.mjs` → `src/data/rios.json`.
- Mapa realista: Natural Earth I com relevo, versão detalhada (`NE1_HR_LC_SR_W`, 21600 x 10800, https://naciscdn.org/naturalearth/10m/raster/NE1_HR_LC_SR_W.zip, domínio público), baixada em 2026-12-26 com o sim do usuário (323 MB, fora do projeto; SHA-256 do zip `9ebd3a10…6ffb453e`), e `ne_50m_urban_areas`, baixado em 2026-12-13. `scripts/dados/build-relevo.mjs` reduz para 4096 x 2048 só com os pontos de terra e estende a cor da terra mais próxima por baixo do mar (acabamento visual: a ilha menor que uns 2 km, sem ponto de terra na fonte, tem a cor da vizinha). O mesmo script grava em `src/assets/relevo/` o terreno na nitidez da fonte (60 pontos por grau), em quadrados de 10 graus com terra, sem a Antártida, usados nos mapas de países pequenos e médios. Nenhum contorno muda. Até a rodada 480, a origem era `NE1_50M_SR_W`.
- Bandeira do Mississippi (0.35.0): Wikimedia Commons, "Copyrighted free use" (livre para qualquer uso).

## Cidades da Wikidata (0.36.0)
- Wikidata (CC0), consultada em 2026-12-13: povoações (Q486972) para completar as unidades com menos de 50 cidades; só nomes em alfabeto latino, dentro do polígono e a mais de 1 km das já listadas. Geração: `scripts/dados/build-cidades-wikidata.mjs` → `data/fontes/wikidata-extra.txt`.

## Fonte para dislexia (0.44.0)
- OpenDyslexic, Regular (`OpenDyslexic-Regular.woff2`, 103 KB), de github.com/antijingoist/opendyslexic (arquivo `compiled/`), baixado em 2026-12-13. Licença: SIL Open Font License 1.1 (`OFL-1.1`, pode usar e redistribuir). Fica em `src/assets/fontes/`.

## Nomes dos países na língua local (0.44.0)
- Wikidata (CC0), propriedade P1705 (nome nativo), consultada em 2026-12-13 pelo `scripts/dados/build-nomes-locais.mjs` → `src/data/nomesLocais.json`. Só entra o nome numa língua oficial do país (P37). São nomes **oficiais completos** (ex.: "Bundesrepublik Deutschland"), não os nomes curtos; só o Butão não tem entrada. Marcado para revisão.
- **Correções (2026-12-26):** 20 países usam o nome do Unicode CLDR (licença Unicode-3.0), pelo `Intl.DisplayNames` do Node 24. Seis estavam errados ou ilegíveis (San Marino, Eritreia, Sri Lanka, Mongólia, Taiwan e Jamaica) e 14 faltavam, como China e Dinamarca. Refazer sem baixar nada: `node scripts/dados/build-nomes-locais.mjs --so-correcoes`.

## Nomes de regiões em português: consenso (0.45.1)
- Para os estados da China, Rússia e dos países árabes: nome em português usado quando GeoNames (alternateNamesV2, CC-BY 4.0, baixado em 2026-12-13) e Wikidata (CC0, mesma data) concordam entre si e com nada do nome atual. Aplicado por `scripts/dados/comparar-nomes-regiao.mjs`. Os nomes "Oblast de…" e "Governamento de…" vêm dessas fontes e precisam de revisão de estilo.

## Capitais dos estados e tipo de divisão (0.50.0)
- Capitais (`src/data/capitaisEstados.json`): Wikidata (CC0), propriedade P36 pelo código ISO 3166-2 (P300), baixado em 2026-12-14 por `scripts/dados/build-capitais-estados.mjs`. Sem capital ou com mais de uma: fora do quiz. Nomes marcados para revisão.
- Tipo da divisão (`src/data/tiposDivisao.json`): campo `type_en` mais comum de cada país no Natural Earth admin-1 (domínio público) já no projeto. A tradução do termo é texto de interface.

- 0.53.0 (2026-12-14): capitais dos estados dos EUA pela mesma consulta ao Wikidata (CC0), id FIPS; 49 de 50 (Alasca fica de fora). Nomes marcados para revisão.

- 0.54.0 (2026-12-14): consulta das capitais passou a ler o rótulo "mul" do Wikidata; 6 capitais novas (Cúcuta, Ciego de Ávila, Nakuru, Toliara, Barcelona, Juneau). Grupos de estados são calculados pela posição de cada estado (src/game/grupos.ts), não vêm de fonte.

## Ilhas da Oceania (2026-12-14)
src/data/ilhasOceania.json: nomes e posição das 8 maiores ilhas, gerado por scripts/dados/build-ilhas.mjs a partir de ne_10m_geography_regions_polys (Natural Earth, domínio público, já registrado).

## Pontos de vista do mapa (baixado em 2026-12-14)
data/fontes/ne_10m_pontos_de_vista.geojson: só as feições MAR, SAH e UKR de ne_10m_admin_0_countries_bra.geojson, Natural Earth v5.1.2 (domínio público), https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson. As versões _esp e _usa trazem as mesmas três feições. Desde 2026-12-25 só vem daqui o paralelo que separa o Marrocos do Saara Ocidental (27,662° N, `DIVISA_DO_SAARA` em src/data/geo.ts); os contornos são os do world-atlas 50m, juntados e cortados, para casar com os vizinhos. A opção "ONU" usa esse contorno: o Natural Earth não publica um arquivo próprio da ONU.

## Países que o world-atlas não traz (2026-12-14)
- Gibraltar (GI), Ilhas Menores Distantes dos EUA (UM) e Tuvalu (TV): `src/data/paisesFaltantes.json`, gerado por `scripts/dados/build-paises-faltantes.mjs` a partir de `data/fontes/ne_10m_admin_0_countries.geojson` (Natural Earth 10m, v5.1.2, domínio público), baixado de https://github.com/nvkelso/natural-earth-vector em 2026-12-14. Autorizado pela pessoa.

## Ilhas, lagos e costa (2026-12-14, autorizado pela pessoa)
- `data/fontes/ne_10m_minor_islands.geojson` (1,3 MB), `ne_10m_lakes.geojson` (5,0 MB) e `ne_10m_coastline.geojson` (10,1 MB): Natural Earth 10m, v5.1.2, domínio público, baixados de https://github.com/nvkelso/natural-earth-vector em 2026-12-14.

- `src/data/ilhasPequenas.json` (gerado por `scripts/dados/build-ilhas-pequenas.mjs`): partes de `data/fontes/ne_10m_admin_0_countries.geojson` (Natural Earth 10m, v5.1.2, domínio público) que não estão no world-atlas 50m, só de países com área total abaixo de 50 mil km². 52 países, 618 partes. Usado para o contorno e o mapa afastado. Gerado em 2026-12-14.

## Fonte: lugares do mapa (2026-12-14)
- `src/data/lugares.json` (gerado por `scripts/dados/build-lugares.mjs`): de `ne_10m_geography_regions_polys` (Range/mtn, Pen/cape, Peninsula, ilhas de West Indies, Polynesia/Micronesia e Malay Archipelago), `ne_10m_lakes` (lagos com nome) e `ne_50m_geography_marine_polys` (gulf e bay). Natural Earth v5.1.2, domínio público. Nomes em português vêm do NAME_PT; golfos e baías só têm nome em inglês, que vale para os três idiomas até haver tradução.

## Capitais de estados e províncias (2026-12-14)
- `src/data/capitaisRegioes.json` (gerado por `scripts/dados/build-capitais-regioes.mjs` a partir da consulta SPARQL ao Wikidata, feita em 2026-12-14): Brasil (estados), Canadá (províncias e territórios), Austrália (estados e territórios), Rússia (regiões) e Argentina (províncias). Wikidata é CC0. Filtros: sem territórios externos, províncias extintas nem ilhas externas. Nomes em português e inglês do Wikidata; espanhol usa o inglês quando falta.
- Saída: 26 estados brasileiros, 13 províncias do Canadá, 8 estados australianos, 87 regiões russas (inclui oblasts históricos — revisar), 23 províncias argentinas.
- ⚠ Marcado para revisão: as regiões russas têm nomes que o Wikidata pode trazer fora de uso (ex.: "Cacássia"). Revisar antes do uso amplo.

## Bandeiras de províncias do Canadá e regiões da Itália (2026-12-14)
- `src/assets/bandeiras-regioes/*.png` e `src/data/bandeirasRegioes.json` (gerado por `scripts/dados/build-bandeiras-regioes.mjs`). Lista de arquivos vem da propriedade P41 do Wikidata (CC0); as imagens são do Wikimedia Commons, baixadas como PNG (512 px). 13 bandeiras do Canadá e 20 da Itália. Licença de cada arquivo: a conferir no Commons (muitas são domínio público, mas algumas são CC BY-SA). ⚠ Revisar antes de considerar esta fonte definitiva.
- Itália: a bandeira de Emília-Romanha é "de facto" (licença a conferir no arquivo do Commons).
- China: sem bandeiras encontradas no Wikidata com as consultas feitas. Item 205 não feito.

## Ilhas gregas (refeito em 2026-12-22)
- `src/data/ilhasGregas.json` (gerado por `scripts/dados/build-ilhas-gregas.mjs`). Contornos: Natural Earth 10m, países (domínio público). Nomes, coordenadas e fama: Wikidata (CC0), consulta de 2026-12-22 salva em `data/fontes/wikidata-ilhas-gregas.json`: ilhas da Grécia com artigo em 50 ou mais Wikipédias. Cada ilha usa o polígono que contém a coordenada dela; Lemnos e Tinos, com coordenada no mar, usam o mais próximo (até 0,1°). Sem contorno na fonte: Delos e Kastellorizo.

## Vulcões com erupções desde 1900 (2026-12-14)
- `src/data/vulcoes.json` (gerado por `scripts/dados/build-vulcoes.mjs`) a partir de `volcanoes_erupted_since_1900.csv` do projeto Live Atlas (github.com/liveatlasearth/most-active-volcanoes-since-1900), licença CC BY 4.0. Os dados são do Smithsonian Global Volcanism Program (GVP), que pede citação: Global Volcanism Program, Volcanoes of the World (v. 5.4.x), Smithsonian. Crédito a incluir na tela Sobre.
- "Ativo" = última erupção (campo `last_eruption_year`) em 2025 ou depois. 471 vulcões com país; 63 ativos. 4 vulcões sem país reconhecido ficaram de fora (Heard, Undersea Features, Geórgia do Sul, Santa Helena).
- Nomes dos vulcões: em inglês (nome próprio), igual nos três idiomas. Sem o "Mount" e o "Volcano" do nome (2026-12-22), porque a pergunta já diz "o vulcão". O arquivo foi ajustado direto, com a mesma regra do script, porque a entrada `v.csv` não está no projeto.
- País por nome em inglês (Intl.DisplayNames), com 4 ajustes manuais (EUA, China, RD Congo, São Vicente e Granadinas).

## Dados de países dos quizzes 224 a 231 (2026-12-14)
- `src/data/quizPaises.json` (gerado por `scripts/dados/build-quiz-paises.mjs`): forma de governo (Wikidata P122, CC0; só valores com rótulo em português), ano de criação (Wikidata P571, CC0; é a data de criação/formação do país, não de independência), membros de UE (Q458), OPEP (Q7795) e Mercosul (Q4264) (Wikidata P463, CC0), e país sem saída para o mar (`landlocked` de `src/data/fontes/countries.json`, mledoze/restcountries, ODbL).
- ⚠ Revisar: forma de governo tem 44 valores no Wikidata; o quiz usa só os valores com nome em português. Uma fonte só para governo.
- `src/data/religiaoMajoritaria.json` (gerado por `scripts/dados/build-religiao-majoritaria.mjs`): religião majoritária em 2010, das projeções do Pew Research Center, via `datasets/world-religion-projections` (CC BY 4.0). Arquivo baixado: `data/fontes/world-religion-projections-rounded_percentage.csv`. Só uma fonte; 25 nomes de país sem código ficaram de fora. Atribuição ao Pew é obrigatória.
- Nomes das categorias de religião em português são tradução do app (não vêm da fonte). ⚠ Revisar.
- 223 (idiomas mais falados por continente): não achei fonte aberta com contagem de falantes e licença CC BY. Não feito.

## Fronteiras e idiomas oficiais (2026-12-14)
- `src/data/paisesIdiomas.json` (gerado por `scripts/dados/build-paises-idiomas.mjs`) de `src/data/fontes/countries.json` (mledoze/restcountries, ODbL): número de vizinhos terrestres (`borders`) e idiomas oficiais (`languages`). Usado pelos quizzes 232 e 234 a 239. Desde 2026-12-22, os idiomas são cruzados com a Wikidata (P37, CC0; bruto em `data/fontes/wikidata-idiomas-oficiais.json`, baixado por `baixar-idiomas-oficiais.mjs`): só vira resposta o idioma que as duas fontes trazem, e o que só uma traz (`duvida`) fica fora da pergunta. O alemão da Áustria (`bar`) e da Suíça (`gsw`) vem como dialeto no mledoze e é gravado como alemão (`deu`), o oficial na Wikidata, também na ficha de estudo.
- Nomes dos idiomas: `src/data/nomesLinguas.json` (CLDR e Wikidata).

## Fusos horários por país (2026-12-14, item 233)
- `data/fontes/iana-zone.tab`: tz database da IANA (zone.tab), domínio público, baixado de github.com/eggert/tz em 2026-12-14.
- `src/data/fusosPaises.json` (gerado por `scripts/dados/build-fusos.mjs`): número de deslocamentos UTC distintos de cada país em 14/12/2026, calculado pelo Intl a partir das zonas da IANA. Ex.: Brasil 4, EUA 6, Rússia 11.
- ⚠ Tentei cruzar com o Wikidata (P421), mas a contagem é de outro tipo (itens de fuso, não de deslocamento): só 42 de 200 países batem. Por isso o cruzamento não serve; a definição usada é a de deslocamento UTC. Uma fonte só, com definição própria.

## Vizinhos de Brasil, China, Rússia, Índia e Alemanha (2026-12-14, itens 266 a 270)
- `src/data/vizinhosAlvo.json` (gerado por `scripts/dados/build-vizinhos-alvo.mjs`): países que fazem fronteira terrestre com cada um dos cinco, a partir do campo `borders` de `src/data/fontes/countries.json` (mledoze/restcountries, ODbL), convertido de ISO3 para cca2.
- Contagens: BR 10, CN 16, RU 14, IN 6, DE 9.
- ⚠ Fonte única. Revisar se a lista deve incluir Hong Kong e Macau como "países" na China (a fonte os trata como fronteira da China).

## Quizzes do lote 3 (2026-12-14, itens 247, 248, 251, 252, 277)
- `data/fontes/wikidata-lote3/altos.json`, `continentes.json` e `canais.json`: resultados brutos do Wikidata (CC0), consultados em 2026-12-14 com as consultas em `scripts/dados/lote3/` (ponto mais alto de cada país via P610/P2044; ponto mais alto de cada continente via P610; canais via P31/P279* com P17).
- ⚠ Continentes: o Wikidata não trouxe a Oceania. Ficou de fora, para buscar em fonte oficial.
- Canais (refeito em 2026-12-22): os 44 com artigo em 20 ou mais Wikipédias. Fora: o Canal da Crimeia do Norte (território em disputa) e o Novo Canal de Suez (parte do Canal de Suez). ⚠ Revisar: os nomes em português de 15 canais que a Wikidata não traz no idioma ou traz com inicial minúscula foram traduzidos pelo modelo (`PT_BR` em `scripts/dados/build-nomes-vias.mjs`).
- 251 e 252: prato típico e animal símbolo vêm de `src/data/simbolosPaises.json` (ver a seção de 2026-12-13). Exceção de 2026-12-13 do CLAUDE.md.
- `scripts/dados/build-lote3.mjs` gera `src/data/lote3.json`.

## Ferrovias famosas (2026-12-14, item 280)
- `data/fontes/wikidata-lote3/ferrovias.json`: Wikidata (CC0), consulta de linhas ferroviárias (P31/P279* Q728937) com P17, ordenadas por número de páginas (sitelinks). Consultado em 2026-12-14.
- ⚠ Filtro por nome (`scripts/dados/build-lote3.mjs`) remove metrô, bonde e similares, e ficam as 40 primeiras. Revisar a lista.

## Itens 253 a 260 do lote 3 (2026-12-14): conhecimento do modelo, para revisão
- Exceção do usuário (2026-12-14, registrada no CLAUDE.md). Dados em `src/data/lote3Memoria.json`, gerados por `scripts/dados/build-lote3-memoria.mjs`. Nenhum arquivo de fonte.
- 253 esportes nacionais (12), 254 instrumentos típicos (12), 255 danças típicas (8), 256 moedas antigas (4: a pergunta é "antes da mudança de nome", então só entram países que mudaram de nome), 257 nomes antigos (13), 258 mudaram de nome (14; 2026-12-19: listas ampliadas com fatos muito conhecidos, ex. Zaire, Ceilão, Pérsia, Sião, Costa do Ouro), 259 países que surgiram de outro após 1990 (9), 260 países extintos (7).
- ⚠ Todos para revisão. Os esportes e as danças nacionais são de conhecimento geral, mas alguns países têm mais de um esporte ou dança.

## Estreitos famosos (2026-12-14, item 276)
- `data/fontes/wikidata-lote3/estreitos.json`: Wikidata (CC0). Consulta de itens P31 = Q37901 (strait) com P17 (país), resolvida por `scripts/dados/lote3/resolver-estreitos.mjs` (nomes em pt ou en, ISO do país P297). 162 itens.
- ⚠ Só 3 estreitos entram no quiz: Bósforo, Dardanelos e Estreito de Cook, que ficam em um único país. Os outros têm mais de um país e o quiz de "em que país fica" ficaria ambíguo. A escolha dos três é do modelo, para revisão.

## Pontos turísticos e Patrimônio Mundial (2026-12-14, itens 249 e 250)
- Exceção do usuário (2026-12-14): dados de memória. Dados em `src/data/lote3Memoria.json` (chaves `pontos` e `sitios`), gerados por `scripts/dados/build-lote3-memoria.mjs`.
- Conferência: cada item foi conferido no artigo da Wikipedia em inglês do próprio ponto ou sítio (intro), verificando se o nome do país aparece no texto. Resultado em data/fontes/wikidata-consultas/_l3/verif249.out (temporário).
- ⚠ Cristo Redentor: a intro da Wikipedia não cita o Brasil, mas o item é do Rio de Janeiro. Revisar.
- Ampliação (2026-12-22): mais 39 pontos e 60 sítios, escolhidos pelo modelo. Para cada um, o país (P17) e, nos sítios, a condição de Patrimônio Mundial (P1435 ou P757) foram conferidos na Wikidata (CC0); os códigos e o resultado estão em `data/fontes/wikidata-lote3/nomes-vias.json`, chave `conferidos`. Os nomes nos outros idiomas são rótulos da Wikidata, e os nomes em português são a forma brasileira escolhida pelo modelo. ⚠ Revisar.
- ⚠ Revisar a lista original: 20 pontos e 20 sítios escolhidos de memória. Nomes em português; os textos em inglês e espanhol usam o mesmo nome.

## Data de independência (2026-12-16, item 226)
- `src/data/independencia.json` (gerado por `scripts/dados/build-independencia.mjs`): data de independência de cada um dos 198 países da lista. Conhecimento do modelo, autorizado pelo usuário em 2026-12-16 (CLAUDE.md). Sem arquivo de fonte.
  - 2026-12-19: o quiz "Ano de independência do país" (aba Mais quizzes, grupo Países e governo) usa só os países desta lista que têm data e nenhuma observação. Continua marcado para revisão do usuário.
- ⚠ Para revisão. Casos sem data consensual ficam vazios com nota: Palestina, Saara Ocidental, Taiwan, Tailândia, Japão, Etiópia (sem colonização).
- Datas de criação e de reino (ex.: França 987, Espanha 1479, Andorra 1278) são as da nota, não de independência moderna.

## Licença das bandeiras de Hong Kong e Macau (2026-12-16)
- Wikimedia Commons (API, consulta em 2026-12-16): `File:Flag of Hong Kong.svg` e `File:Flag of Macau.svg`, licença "Public domain" (campo LicenseShortName).
- Autorização do usuário em 2026-12-16 para usar conhecimento do modelo em conferências de licença; a consulta acima confirmou a licença, então não foi necessário.

## Item 205 (bandeiras de províncias da China): bloqueado
- Wikidata: só 3 itens com bandeira (Hong Kong, Macau; as províncias não têm P41). Commons: nomes "Flag of <província>.svg" testados (Guangdong, Jiangsu, Zhejiang, Sichuan, Fujian, Hainan, Yunnan): não existem. Taiwan Province (PD) existe, mas é a bandeira da província de 1949 (ROC), sem uso decidido.
- Consulta da categoria no Commons foi bloqueada por limite de requisições. Sem fonte de imagem confirmada; nenhuma bandeira foi adicionada.

## Regiões russas (2026-12-16)
- `src/data/capitaisRegioes.json` (gerado por `scripts/dados/build-capitais-regioes.mjs`, Wikidata CC0): 86 regiões. Retirada a República Autônoma Socialista de Gorno-Altaisk (Q1330803), república soviética extinta; a atual é o Altai (Q5971).
- Nomes: pt e en conferidos no Wikidata (rótulos atuais, sem data de fim, em 2026-12-16).
- ⚠ Para decisão: Crimeia (Q15966495), Donetsk (Q16150196), Lugansk (Q16746854), Zaporíjia (Q114333615) e Quérson (Q114331288) estão como sujeitos da Rússia no Wikidata. Pelo direito internacional e pela maioria das fontes, são território ucraniano. Sevastopol não está na lista.

## Territórios disputados (2026-12-16, 0.90.0)
- `src/data/disputas.json` (gerado por `scripts/dados/build-disputas.mjs`): 29 territórios com reivindicação de 2 ou mais países. Conhecimento do modelo, pedido do usuário em 2026-12-16; sem arquivo de fonte.
- ⚠ Para revisão. Notas só em português.
- Sebastopol (Q7525) foi acrescentada às regiões russas em `scripts/dados/build-capitais-regioes.mjs`.

## Capital da Guiné Equatorial (Cidade da Paz)
- Fonte da mudança: notícias de janeiro de 2026 sobre o decreto que transferiu a capital de Malabo para Ciudad de la Paz (Africanews, 5 jan. 2026; AllAfrica). Conferido em 2026-12-16.
- Ciudad de la Paz (en/es) já estava em `src/data/capitaisIdiomas.json`; o nome em português `nomePt` foi ajustado para "Cidade da Paz" em `src/data/world.json` a partir do conhecimento do modelo. **Marcado para revisão.**

## Conferência visual do antimeridiano (item 5, 2026-12-16)
- Conferido no app em desenvolvimento: Fiji (Melanésia), Kiribati (Micronésia) e a Rússia (Chukotka) no mapa do mundo. Nenhum fragmento solto ou forma cortada apareceu no zoom padrão. Não foi feita checagem com zoom aproximado.

## Nomes por idioma novo: capitais, estados e disputas (2026-12-17)
- Idiomas: fr, de, it, nl, pl, ro, cs, sv, hu, id, sw, ha, yo, az, uz, fil.
- Capitais dos países (`src/data/capitaisIdiomas.json`) e capitais dos estados (`src/data/capitaisEstados.json`): Wikidata (CC0), propriedade P36 (capital), consultada em 2026-12-17 por `scripts/dados/build-nomes-idiomas.mjs`. Só entra o nome quando a quantidade de capitais é a mesma da lista em inglês; sem rótulo na língua, cai no inglês. Estados com mais de uma capital atual ficam sem tradução. Rótulos com ", país" depois do nome são cortados.
- Filipino (fil): o Wikidata não aceita o código `fil` na consulta; usa-se o rótulo `tl` (Tagalog), a mesma língua padrão.
- Nomes de estados da América (`src/data/estadosAmericaNomes.json`): primeiro o campo `name_xx` da Natural Earth 10m admin-1 (domínio público, já registrada); sem ele, o rótulo do item Wikidata (CC0) pelo campo `wikidataid` da mesma fonte. Os 173 estados de grupos por região não têm id Wikidata e ficam só com pt/en/es.
- Cache das consultas: `data/fontes/wikidata-idiomas-rotulos.json` e `data/fontes/wikidata-idiomas-p36.json`.
- ⚠ Marcado para revisão: os nomes de capitais e estados nos idiomas novos vêm do Wikidata sem conferência de falante nativo; alguns rótulos podem usar grafia de outra língua (ex.: "Brazíliaváros", "Bràsílíà").
- Disputas (`src/data/disputas.json`, `scripts/dados/disputas-traducoes.mjs`): nome e nota traduzidos pelo modelo para os 16 idiomas novos, a partir dos textos pt/en/es já registrados (conhecimento do modelo, pedido do usuário em 2026-12-16). **Marcado para revisão** por falantes nativos.

## Fontes para os idiomas médios e muito difíceis (2026-12-17)
- Noto Sans (Google Fonts, licença SIL Open Font License 1.1, `OFL-1.1`), empacotada pelo npm `@fontsource` (pacotes MIT, com os arquivos woff2), versão 5.3.x, instalada em 2026-12-17 como devDependencies. Peso 400 apenas (`import '@fontsource/<pacote>/400.css'` em `src/main.tsx`).
- Pacotes: noto-sans (latino, cirílico, grego, vietnamita), arabic, hebrew, devanagari, bengali, gurmukhi, gujarati, telugu, tamil, kannada, malayalam, oriya, thai, ethiopic, myanmar, sc, jp, kr.
- Ficam em `node_modules` e são empacotadas pelo Vite em `dist/assets` (cerca de 8,7 MB de woff2, todos no precache do service worker para funcionar offline).
- Pilha de fontes: `--fonte-escritas` em `src/index.css`. O CJK (sc, jp, kr) fica por último; kanji japonês sai com a forma chinesa (Noto Sans SC) até o app definir o atributo `lang` do documento.

- **Quiz "Domínio de internet" (2026-12-22):** usa o campo `tld` de `src/data/fontes/countries.json` (mledoze/countries, ODbL 1.0, já registrado acima). Entram só domínios de duas letras (`.br`, `.de`), sem os de alfabeto próprio. Nenhum dado de memória.

- **Quiz "Código telefônico" (2026-12-22):** usa o campo `idd` (raiz e sufixos) de `src/data/fontes/countries.json` (mledoze/countries, ODbL 1.0, já registrado). Países com um só sufixo mostram raiz + sufixo (+1876); com vários, só a raiz (+1, +7). Nenhum dado de memória.

- **Quiz "Qual tem maior área" (2026-12-22):** usa o campo `area` (km²) de `src/data/fontes/countries.json` (mledoze/countries, ODbL 1.0, já registrado). Só pares do mesmo continente com pelo menos 10% de diferença. Nenhum dado de memória.

- **Quiz "Qual fica mais ao norte" (2026-12-22):** usa a latitude (`latlng[0]`) de `src/data/fontes/countries.json` (mledoze/countries, ODbL 1.0, já registrado). Só pares do mesmo continente com pelo menos 5° de diferença. Nenhum dado de memória.

- **Quiz "Continente do país" (2026-12-22):** usa a classificação por continente que o projeto já tem em `src/data/paises.ts` (derivada de `m49-iso.csv`, já registrado). Nomes dos continentes vêm do dicionário `regioes` de cada idioma. Nenhum dado novo nem de memória.

- **Quiz "Código ISO do país" (2026-12-22):** usa o código alfa-2 (ISO 3166-1) que o projeto já tem em `src/data/paises.ts`/`countries.json` (mledoze/countries, ODbL 1.0, já registrado). Kosovo (XK) fica de fora por não ter código ISO oficial. Nenhum dado de memória.

- **Quiz "Quantos vizinhos" (2026-12-22):** conta os `borders` de `src/data/fontes/countries.json` (mledoze/countries, ODbL 1.0, já registrado), só entre países que estão no app. Nenhum dado de memória.

- **Ferrovias e canais que cruzam fronteira (2026-12-22):** `src/data/lote3.json` ganhou o campo `tambem` (outros países do mesmo lugar), tirado dos brutos do Wikidata já registrados em `data/fontes/wikidata-lote3/`. São 11 ferrovias e 2 canais. Nenhum dado de memória.

- **Montanha mais alta por país (2026-12-22):** `lote3.json` passou de 209 para 198 registros, um por país: fica o de maior altitude na fonte (Wikidata, já registrado). A Colômbia tem dois picos empatados (5.775 m); o segundo fica em `tambem`. Nenhum dado de memória.

- **Quiz "Forma de governo" (2026-12-22):** os valores do Wikidata em `quizPaises.json` são agrupados em cinco categorias (`src/extras/governo.ts`). Só entram países com uma única categoria na fonte: 92. ⚠ Revisar: 12 países ficam de fora porque o valor da fonte parece errado, antigo ou discutível (BO, CG, KG, VA, QA, YE, IR, CV, RW, AZ, GY, MR). Essa escolha é do modelo; nenhum valor foi inventado ou trocado.

- **Nomes dos picos nos idiomas do app (2026-12-22):** `src/data/nomesPicos.json`, gerado por `scripts/dados/build-nomes-picos.mjs`. Fonte: rótulos do Wikidata (CC0) dos itens P610 (ponto mais alto) de cada país e continente. Bruto em `data/fontes/wikidata-lote3/nomes-picos.json`, consultado em 2026-12-22. 195 picos; onde o Wikidata não tem rótulo no idioma, o app mostra o nome em inglês (acontece mais em hauçá, iorubá, filipino, azerbaijano e uzbeque). A única mudança feita nos rótulos é a primeira letra maiúscula.
- ⚠ Revisar: o nome "Antártida" nos 19 idiomas (`regioes` em `src/i18n/`) foi escrito pelo modelo, como os outros textos da interface.

- **Nomes de lagos, golfos, cordilheiras, penínsulas e ilhas (2026-12-22):** `src/data/lugares.json` agora usa todos os nomes que o Natural Earth traz (português, inglês, espanhol, francês, alemão, italiano, holandês, polonês, sueco, húngaro e indonésio). Antes, lagos e golfos ficavam com um nome só, porque o script procurava o campo com letra maiúscula. Nos outros 8 idiomas aparece o inglês. Mesmos arquivos de fonte, já registrados (domínio público).
- **Lagos do quiz (2026-12-22):** de 743 para 147, só os de `scalerank` até 4 na fonte. Ficam de fora baías, canais e rios que vêm junto dos lagos, lagos repetidos e o Lago Pskov, que a fonte chama de "Lago Peipus" em português (nome do lago vizinho).

- **Montanhas, desertos e mares (2026-12-22):** `src/data/fisica.json` agora é gerado por `scripts/dados/build-lugares.mjs`, sem internet, com os nomes do Natural Earth em 11 idiomas. Saíram "Punjab" e "Caatinga", que a fonte marca como deserto mas são uma região agrícola e um bioma, e 24 golfos, baías, estreitos e canais do quiz de mares. Nenhum nome foi escrito à mão.

- **Nomes de países nos outros 16 idiomas (2026-12-22):** `src/data/nomesPaisesCldr.json`, gerado por `scripts/dados/build-nomes-paises.mjs`. Fonte: Unicode CLDR 48.0 (Unicode License v3), na versão que vem com o Node. Vale para fr, de, it, nl, pl, ro, cs, sv, hu, id, sw, ha, yo, az, uz e fil. O pacote i18n-iso-countries não foi usado nesses idiomas porque traz nomes longos ou errados (em holandês, "Bondsrepubliek Duitsland") e não tem iorubá nem filipino. Para a Palestina usa-se o nome curto do próprio CLDR ("Palestine", "Palestina"...).
- ⚠ Revisar: em hauçá o CLDR dá dois nomes para Mianmar ("Burma, Miyamar"). Em filipino, 84% dos nomes são iguais aos do inglês na própria fonte.

- **Outros nomes aceitos no modo digitar (2026-12-22):** `src/data/nomesAceitos.json`, gerado por `scripts/dados/build-nomes-paises.mjs`, para os 16 idiomas que não são pt, en nem es. Fontes: i18n-iso-countries 7.14.0 (MIT) e as partes dos nomes do CLDR 48.0 que têm parênteses ou vírgula. Só servem para aceitar a resposta; nunca aparecem na tela. Nome que serve a dois países fica de fora, e "Congo" sozinho também.
- ⚠ Revisar: o pacote tem alguns nomes estranhos em hauçá e suaíli, que passam a ser aceitos como resposta (em hauçá, "Yamal" para Iêmen).

- **Nomes de rios e pontos turísticos nos outros 16 idiomas (2026-12-22):** `src/data/nomesLugares.json`, gerado por `scripts/dados/build-nomes-lugares.mjs`. Fonte: rótulos do Wikidata (CC0), pelo código de cada lugar. Bruto em `data/fontes/wikidata-lote3/nomes-lugares.json`, consultado em 2026-12-22. São 230 lugares; onde falta o nome no idioma, aparece em inglês (todos em filipino, muitos em iorubá, hauçá, suaíli e uzbeque). A única mudança nos rótulos é a primeira letra maiúscula.

- **Nomes de canais, ferrovias e estreitos nos outros 18 idiomas (2026-12-22):** `src/data/nomesVias.json`, gerado por `scripts/dados/build-nomes-vias.mjs`. Fonte: rótulos do Wikidata (CC0). O código de cada item foi achado pelo nome exato mais o país; as 97 correspondências foram conferidas uma a uma pela descrição. Bruto em `data/fontes/wikidata-lote3/nomes-vias.json`, consultado em 2026-12-22. Onde falta o nome no idioma, aparece em inglês. O "Canal through Walcheren" não foi achado e saiu do quiz.

- **Nomes dos pontos famosos e sítios do Patrimônio Mundial nos outros 18 idiomas (2026-12-22):** 35 nomes acrescentados a `src/data/nomesVias.json` pelo mesmo `build-nomes-vias.mjs` (Wikidata, CC0; bruto `nomes-vias.json`, consultado de novo em 2026-12-22). A lista de lugares continua sendo a de memória (itens 249 e 250). O código de cada um foi conferido pela descrição. Veneza e os centros históricos de Cusco, Quito, Cracóvia, São Petersburgo, Edimburgo e Dubrovnik usam o nome da cidade nos outros idiomas.
- **Nomes em outro alfabeto (2026-12-22):** quando o rótulo internacional do Wikidata ("mul") vem em grego, cirílico ou japonês, o app usa o nome em inglês (`scripts/dados/nome-wikidata.mjs`).

- **Membros da UE, do Mercosul e da OPEP (2026-12-22):** refeitos a partir do Wikidata (P463, CC0), agora com a data de saída (P582). Bruto em `data/fontes/wikidata-lote3/organizacoes.json`, baixado por `scripts/dados/baixar-organizacoes.mjs` e lido por `build-quiz-paises.mjs`. Substitui a consulta de 2026-12-14 (`_w_org.json` e `_w_merc.json`, que ficam guardados mas não são mais lidos), que não olhava a data de saída. São 27 membros da UE, 6 do Mercosul e 11 da OPEP. A saída dos Emirados Árabes da OPEP (1º de maio de 2026) foi conferida em notícias (Al Jazeera, Khaleej Times).
- ⚠ Venezuela: suspensa do Mercosul desde 2016, mas continua contando como membro no quiz do mapa. Revisar.
- **Nomes das regiões agrupadas (2026-12-22):** Espanha, França, Itália, Reino Unido, Uganda e Filipinas em `src/data/estadosAmericaNomes.json`, por `scripts/dados/build-nomes-regioes.mjs`. Fonte: Wikidata (CC0); a região é o P131 das províncias da Natural Earth e só entra quando o nome confere. Bruto em `data/fontes/wikidata-regioes.json` (103 pares achados de 173 regiões; os dos outros países estão guardados, mas não são usados). Em português, o rótulo brasileiro vem antes do geral. Escolhas à mão, anotadas no script: item das Baleares, português de Centre-Val de Loire e as Filipinas sem português nem italiano.
- **Estados com nome repetido no mesmo país (2026-12-22):** quando a tradução deixa dois estados iguais (ex.: província e cidade de Buenos Aires em francês), ela sai dos dois e o app usa o nome em inglês (385 nomes retirados, 22 países, só nos 16 idiomas além de pt/en/es).
- ⚠ Para revisão: nomes em português pouco usados no Brasil, como "Grande Leste", "Altos da França" e "Marcas".
- **Capitais dos estados conferidas (2026-12-22):** `scripts/dados/conferir-estados.mjs` compara as duas pistas da Natural Earth (wikidataid e código ISO 3166-2) com a Wikidata (CC0), porque o Irã renumerou os códigos e a Natural Earth usa os antigos. Bruto em `data/fontes/wikidata-estados-conferidos.json`. Resultado em `src/data/capitaisEstados.json`: 34 capitais corrigidas, 29 novas e 8 retiradas. Nos 16 idiomas além de pt/en/es, 7 estados também tiveram o nome corrigido. Rodar depois de `build-capitais-estados.mjs` e `build-nomes-idiomas.mjs`, e antes de `build-nomes-regioes.mjs`.
- ⚠ Para revisão: 5 estados com o item da Wikidata escolhido à mão (Lima e Província de Lima, Darfur Oriental, região Centro do Togo e Monte Atos), anotados no script. O Vietnã ficou fora da conferência, porque a Natural Earth dá nome de região a algumas províncias.
- **Províncias do Vietnã (2026-12-22):** o mapa tem as 63 províncias de antes da fusão de 2025. Os nomes de Đồng Nai, Bắc Kạn e Hưng Yên vêm da Wikidata (CC0), confirmados pelo código ISO e pelo nome do GeoNames na Natural Earth. As sedes antigas de Gia Lai, Tây Ninh, Đồng Tháp, Cao Bằng, Lào Cai e Tuyên Quang vêm de `data/fontes/geonames-cities500.txt` (GeoNames, CC BY 4.0, código PPLA). Hanói e Cidade de Ho Chi Minh ficam sem capital, porque são a própria cidade. Tudo em `scripts/dados/conferir-estados.mjs`, que também tira os complementos entre parênteses dos nomes de capitais.
- **Nomes trocados na Natural Earth (2026-12-22):** no Equador, na Eritreia e na Guiana, a Natural Earth trocou nome, código ISO e wikidataid entre polígonos. O campo `gn_name` dela (nome do GeoNames) e as cidades do GeoNames dentro de cada polígono mostram o nome certo. A troca está em `TROCADOS`, em `scripts/dados/conferir-estados.mjs`. No mesmo script, 11 cidades com nível de província ficam sem capital, porque a Wikidata dá um bairro como sede.
- **Forma brasileira dos nomes (2026-12-22):** `scripts/dados/build-nomes-ptbr.mjs` troca o rótulo pt pelo pt-br da Wikidata (CC0) em 24 capitais de estados e 7 estados. Bruto em `data/fontes/wikidata-ptbr.json`. Como o rótulo pt-br também traz nomes compridos ("Distrito de Braga") e formas pouco usadas ("Sujuão"), só entram os pares da lista `ACEITOS`, escolhida à mão no script. Rodar por último, depois de `conferir-estados.mjs` e `build-nomes-regioes.mjs`.
- ⚠ Para revisão: a lista `ACEITOS`. Ficaram com a forma que a fonte dá em pt, sem alternativa aceita: "Ilhas Jónicas", "Assuão", "Palimbão", "Carcóvia" e "Chatigão", entre outras.

- **Capitais e países na forma brasileira (2026-12-22):** 13 capitais de `scripts/dados/capitais-pt.mjs` trocadas pela forma usada no Brasil ("Moscou", "Copenhague", "Teerã"…), comparadas com os rótulos `pt-br` da Wikidata (P36 de cada país, CC0, consulta em 2026-12-22; resposta não guardada). Taiwan, Botsuana, Malaui, Zimbábue e Djibuti usam o nome `pt-BR` do CLDR (via `Intl.DisplayNames`). As outras grafias aceitas no modo digitar (`OUTRAS_GRAFIAS` em `src/data/nomesPaises.ts`) vêm do conhecimento do modelo (exceção de 2026-12-11). **A revisar.**

- **Capitais de estados sem o tipo do município (2026-12-22):** `scripts/dados/build-nomes-ptbr.mjs` tira "Municipality", "County", "City", "Lungsod ng" etc. dos nomes que vêm da Wikidata (CC0). As exceções escritas à mão estão comentadas no script. **A revisar.**

- **Nomes de estados sem o tipo (2026-12-22):** `scripts/dados/build-nomes-ptbr.mjs` tira o tipo que a Natural Earth e a Wikidata trazem só em parte dos estados de um país ("Prefeitura de Boffa", "Absheron Economic Region"). Dez nomes em português foram escritos à mão a partir do nome em inglês da fonte (`EM_PT` no script: "Cidade de Kiev", "Província de Lima", "Zona Neutra"…). **A revisar.**
- **Nomes de estados com erro de digitação (2026-12-23):** 9 rótulos da Wikidata (CC0) escritos errado em alguns idiomas ("Charlottr", "Marborough"…) usam a grafia em que os outros idiomas do mesmo item concordam. Lista `DIGITACAO` em `scripts/dados/build-nomes-ptbr.mjs`.
- **Nomes dos idiomas e das moedas (2026-12-22):** `src/data/nomesLinguas.json` e `src/data/nomesMoedas.json` (só CLDR), gerados por `scripts/dados/build-nomes-linguas.mjs`. Fontes: Unicode CLDR (Unicode License v3), na versão que vem com o Node, e rótulos da Wikidata (CC0) para 20 idiomas que o CLDR não traz em algum idioma do app. Bruto em `data/fontes/wikidata-nomes-linguas.json`. Os códigos `bjz`, `hgm` e `zdj` do mledoze são de outra língua ou de um dialeto na Wikidata; o item foi escolhido pelo nome (crioulo de Belize, khoekhoe, comoriano).

## Posição das capitais conferida (2026-12-22)
- As capitais de `src/data/world.json` foram comparadas com a Wikidata (CC0, propriedades P36 e P625; consulta de conferência, resultado não guardado). 197 ficam a até 12 km do ponto da Wikidata; El Aaiún não foi comparada (a consulta não devolveu o Saara Ocidental).
- Niamei (Níger) estava 538 km a leste: a Natural Earth tem duas entradas "Niamey" e o script pegava a errada. Agora vale a marcada como capital do país.
- Países em que a Wikidata lista outro número de capitais: Sri Lanka, Iêmen, Palestina, Malásia, Benin, Essuatíni e Nauru. Nada foi alterado neles.

## Nomes dos estados dos EUA no português do Brasil (2026-12-22)
- Wikidata (CC0), rótulo pt-br onde ele difere do pt: New Hampshire, Nova Jérsei e Oregon (antes "Nova Hampshire", "Nova Jérsia" e "Óregon"); nas regiões da Itália, "Vêneto" (antes "Véneto"). "Luisiana" e "Nova Iorque" ficam: a primeira é também o rótulo pt-br, e Nova Iorque não tem rótulo pt-br próprio.
- No modo digitar, "Nova York" e "Nova Jersey" vêm dos nomes alternativos em português da Wikidata; o nome em inglês e a forma antiga vêm de `src/data/fontes/us-states-wikidata.json`.
- Os scripts `build-extras.mjs` e `build-bandeiras-regioes.mjs` foram ajustados para gerar os mesmos nomes, mas não foram executados de novo.
- **Ilhas da Indonésia (2026-12-22):** o Natural Earth põe as ilhas da Indonésia e das Filipinas na mesma região ("Malay Archipelago"). O script agora só guarda as ilhas com terra da Indonésia (`ne_10m_admin_0_countries`): 21 das 30.
- **Países dos vulcões (2026-12-22):** `scripts/dados/conferir-vulcoes.mjs` compara cada vulcão com a Wikidata (CC0), pelo número do Smithsonian (P1886 e P17); bruto em `data/fontes/wikidata-vulcoes.json`. Ficaram 396 dos 471: saíram os que ficam em mais de um país, os de país diferente do da Wikidata, os das ilhas Sandwich do Sul e os de nome técnico ("Seamount", "Rift"...). Rússia, França e Reino Unido estavam com códigos antigos (SU, FX, UK) e não apareciam no quiz. O vulcão Tacaná saiu por conhecimento do modelo (fronteira da Guatemala com o México), só para evitar resposta ambígua.
- **Religião majoritária (2026-12-22):** mesma fonte e mesmo ano (2010). O script agora usa só os códigos dos países do jogo e reconhece os nomes que a fonte escreve de outro jeito ("Burma (Myanmar)", "St. Kitts and Nevis"...): entraram 15 países, entre eles França, Reino Unido, Rússia e Turquia. Saíram os 9 em que nenhuma religião passa de 50%: Costa do Marfim, Guiné-Bissau, Coreia do Sul, Maurício, Nigéria, Singapura, Togo, Taiwan e Vietnã.
- **Quiz de mais fusos e mais vizinhos (2026-12-22):** o quiz de fusos deixa de fora China (a zona Asia/Urumqi, UTC+6, não é oficial), Ucrânia (Crimeia) e França, Reino Unido, Dinamarca e Países Baixos (a conta muda com os territórios). No de vizinhos, a China conta 14, sem Hong Kong e Macau. Os arquivos de dados não mudaram. ⚠ Os motivos vêm do conhecimento do modelo e só servem para tirar perguntas discutíveis; revisar.
- **Quiz de ano de criação (2026-12-22):** só entram os países em que o ano da Wikidata (P571) é igual ao de `src/data/independencia.json`: 140 dos 182 que tinham ano a partir de 1800. Nos outros, a Wikidata às vezes traz outro marco (Kuwait 1991, Afeganistão 2021, Trinidad e Tobago 1976). Os arquivos de dados não mudaram.
- **Organizações (2026-12-22):** o quiz passou de 3 para 8 organizações. `scripts/dados/baixar-organizacoes.mjs` agora baixa também os membros da OTAN (32), da ASEAN (11), da Liga Árabe (22), da União Africana (54) e da Commonwealth (56), da Wikidata (P463, CC0). A União Africana também reconhece o Saara Ocidental, que a consulta não traz e que por isso não é perguntado. Nomes nos 19 idiomas: rótulos da Wikidata, com a sigla no lugar do nome longo; em hauçá e iorubá, Liga Árabe, União Africana e Commonwealth ficam em inglês. ⚠ Revisar os nomes.
- **Montanhas, canais e ferrovias (2026-12-22):** na Tanzânia e na África, o quiz mostra Kilimanjaro (Wikidata Q7296, CC0, nos idiomas do app) no lugar de Kibo, nome do cume. A Austrália saiu do quiz de montanha mais alta, porque a fonte traz o Pico Mawson, na ilha Heard, e a resposta comum é o Kosciuszko. 14 ferrovias ganharam forma brasileira do nome em `scripts/dados/build-nomes-vias.mjs`, que é tradução do app. ⚠ Revisar.
- **Esportes, instrumentos e danças (2026-12-22, itens 253 a 255):** as listas passaram para 24 esportes, 35 instrumentos e 35 danças. A ligação com o país é conhecimento do modelo (exceção de 2026-12-14); a Wikidata cita o país em boa parte dos itens, mas não em todos. Nas Filipinas, Sepak takraw deu lugar a Arnis, esporte nacional por lei; a Índia saiu dos esportes, porque não tem esporte nacional oficial. Os nomes nos outros idiomas são rótulos da Wikidata (CC0), guardados em `data/fontes/wikidata-lote3/nomes-vias.json`. As marcas `evita` e `comum`, em `scripts/dados/build-lote3-memoria.mjs`, impedem opção errada que também combina com o país. ⚠ Revisar.
- **Nomes antigos, fronteiras e países extintos (2026-12-22, itens 257 a 260):** 24 nomes antigos (a mesma lista serve aos quizzes "nome antigo" e "nome atual"), 23 países que surgiram de outro e 13 países extintos. São conhecimento do modelo (exceção de 2026-12-14). Os nomes nos outros idiomas são rótulos da Wikidata (CC0), guardados em `data/fontes/wikidata-lote3/nomes-vias.json`. Ceilão, Birmânia, Sião, Pérsia e Daomé não têm item próprio com o nome antigo e foram traduzidos pelo modelo em `scripts/dados/build-nomes-vias.mjs`. ⚠ Revisar.
- **Moedas antigas (2026-12-22, item 256):** 25 países, com a moeda usada logo antes da atual (a maioria, antes do euro). Os dados e os nomes nos outros idiomas são conhecimento do modelo (exceção de 2026-12-14). Saíram Dólar rodesiano, Rúpia do Ceilão e Libra da Costa do Ouro, porque só mudaram de nome ou tiveram outra moeda entre elas e a atual. ⚠ Revisar.
- **Nomes de animais símbolo e pratos típicos nos idiomas do app (2026-12-22):** `data/fontes/wikidata-simbolos.json`, rótulos da Wikidata (CC0) achados pelo artigo da Wikipédia em inglês. `scripts/dados/build-nomes-simbolos.mjs` gera `src/data/nomesSimbolos.json`, sem nomes científicos. Onde não há nome no idioma, ou o artigo trata de outra coisa, o app mostra o nome em inglês.
- **Pratos e animais símbolo revistos (2026-12-22):** pratos de LT, GQ, GN, ML, GM, AG, BI, SB, BH, QA, KW, LV, LS, DM, IS, MH, TJ, LY, IE, NP e RU, e animais de AT, DK e PG, trocados em `data/fontes/simbolos-revisao.json` pelo **conhecimento do modelo** (autorizado em 2026-12-13). **Marcados para revisão.**
- **Nomes dos vulcões nos idiomas do app (2026-12-22):** `data/fontes/wikidata-nomes-vulcoes.json`, rótulos da Wikidata (CC0) achados pelo número do Smithsonian (P1886). `scripts/dados/build-nomes-vulcoes.mjs` gera `src/data/nomesVulcoes.json`, sem "monte" ou "vulcão" no nome e só com nomes parecidos com o original. Onde não há nome no idioma, o app mostra o do Smithsonian.
- **Nomes de mares, relevo, lagos e ilhas em mais idiomas (2026-12-22):** `data/fontes/wikidata-relevo.json`, rótulos da Wikidata (CC0) pelo `wikidataid` que a Natural Earth dá a cada lugar. `scripts/dados/build-lugares.mjs` usa esses rótulos só nos idiomas em que a Natural Earth não traz nome.
- **Contagem de idiomas oficiais (2026-12-22):** em `scripts/dados/build-paises-idiomas.mjs`, bokmål e nynorsk viram um idioma só (`nor`, código que a Wikidata traz para a Noruega). Jamaica, Etiópia, Lesoto, Peru, Colômbia, Venezuela, Equador, México e Nicarágua ficam fora das perguntas de contagem em que a resposta é discutível. Nenhum idioma novo entra como resposta; o motivo de cada exclusão vem do conhecimento do modelo. **Marcado para revisão.**
- **Religião majoritária (2026-12-22):** saíram também a Bósnia e os Países Baixos, em que a primeira religião tem menos de 10 pontos de vantagem sobre a segunda na própria fonte (Pew, 2010).
- **Nomes curtos das moedas (2026-12-22):** `src/data/moedasCurtas.json`, gerado por `scripts/dados/build-moedas-curtas.mjs` a partir de `nomesMoedas.json` (Unicode CLDR, Unicode License v3). O script só tira o gentílico do nome do CLDR; nenhum nome é novo. A regra compara com o nome em inglês e com as outras moedas do mesmo tipo.
- **Nomes brasileiros de mares, relevo e lagos (2026-12-22):** rótulos "pt-br" da Wikidata (CC0), em `data/fontes/wikidata-relevo.json`, no lugar do português de Portugal da Natural Earth, menos os 4 nomes listados em `MANTER` no `build-lugares.mjs`. A palavra "Lago" antes do nome, quando a fonte não a traz, é do app.

- Nomes de rios e pontos turísticos em português: rótulo "pt-br" da Wikidata (CC0) quando existe, da consulta já salva em `data/fontes/wikidata-lote3/nomes-lugares.json`. As palavras "Rio", "Río" e "Lago" são acrescentadas pelos scripts `build-nomes-lugares.mjs` e `build-lugares.mjs` quando a fonte não as traz.

- Fama dos lagos: número de Wikipédias com artigo de cada lago, da Wikidata (CC0), consultado em 2026-12-22 e salvo em `data/fontes/wikidata-fama-lagos.json`. Serve só para escolher quais viram pergunta (30 ou mais). Duas exceções vêm do conhecimento do modelo e ficam **para revisão**: o Lago Eyre entra, e a represa de Kakhovka, esvaziada em 2023, sai.

- Fama de cordilheiras, penínsulas e ilhas do Pacífico: mesma medida dos lagos, consultada em 2026-12-22. O arquivo agora se chama `data/fontes/wikidata-fama.json`. Mantidos por escolha do modelo, **para revisão**, porque a Natural Earth os liga ao código errado ou a nenhum: Aravalli, Monte Líbano, Tatra, Grampian, Espinhaço, Pacaraima, Serra Geral, Mantiqueira, Hoggar, Apeninos, Sivalik, La Guajira e Terra de Arnhem.
- Apeninos: nomes do item Q1285 da Wikidata (CC0), consultado em 2026-12-22 e salvo em `data/fontes/wikidata-relevo.json`. Nomes em inglês de Grampian, Espinhaço, Mantiqueira e Ahaggar: campo NAME da própria Natural Earth.

- Desertos e principais cordilheiras usam a mesma medida de fama (`data/fontes/wikidata-fama.json`), desde 2026-12-22.

- Fama dos vulcões: número de Wikipédias com artigo, da Wikidata (CC0), consultado em 2026-12-22 e salvo em `data/fontes/wikidata-fama.json`. Só vira pergunta o vulcão com 20 ou mais. Quando o número do Smithsonian tem vários itens (cratera, ilha), vale o maior.
- **Nomes comuns de países em inglês e espanhol (2026-12-23):** o i18n-iso-countries (MIT) chama alguns países pelo nome oficial ("Syrian Arab Republic", "Santa Sede"). Em 14 países em inglês e 12 em espanhol, o app usa o nome do Unicode CLDR 48 (Unicode License v3), gravado em `src/data/nomesPaisesCldr.json` por `scripts/dados/build-nomes-paises.mjs`. Os nomes oficiais seguem aceitos no modo digitar (`src/data/nomesAceitos.json`).
- **Regiões do modo estudo (2026-12-23):** nomes de 13 sub-regiões da ONU (M49) em 18 idiomas, em `src/data/nomesRegioes.json`, por `scripts/dados/build-regioes-estudo.mjs`. Fonte: Unicode CLDR 48 (Unicode License v3), na versão que vem com o Node. O CLDR chama "Austrália e Nova Zelândia" de "Australasia" e a Micronésia de "região da Micronésia", para não confundir com o país.
- **Quiz "Ordem por área" (2026-12-23):** usa o campo `area` de `src/data/fontes/countries.json` (mledoze/countries, ODbL 1.0, já registrado acima). Ficam de fora Saara Ocidental, Marrocos e Chipre, cuja área depende de quem conta o território disputado. Nenhum dado de memória.
- **Quiz "Densidade de população" (2026-12-23):** conta feita no app, população (`src/data/fichasPaises.json`) dividida pela área (campo `area` de `src/data/fontes/countries.json`), as duas já registradas acima. Os pares têm pelo menos 30% de diferença. Ficam de fora Saara Ocidental, Marrocos e Chipre (área em disputa) e o Vaticano (área arredondada). Nenhum dado de memória.
- **Nomes de lugares em maiúsculas (2026-12-23):** onde a Natural Earth traz o nome todo em maiúsculas, vale o rótulo da Wikidata (CC0, `data/fontes/wikidata-relevo.json`, agora também com espanhol, consultado em 2026-12-23); sem rótulo, o mesmo nome da fonte com as letras certas. "Desierto de monterrey" é erro das duas fontes: vale "Desierto de Chihuahua", título do artigo na Wikipédia em espanhol. A regra está em `scripts/dados/build-lugares.mjs`.
- **Conserto de rótulos de estados e capitais (2026-12-23):** `scripts/dados/build-nomes-regioes.mjs` troca letra cirílica solta em nome latino, tira nome em outro alfabeto (o app usa o inglês) e tira o complemento que só desfaz ambiguidade ("Saint James, Barbados"). Sem dado novo: a fonte continua a Wikidata (CC0). O nome em iorubá da província Oriental de Ruanda, trocado na fonte, saiu.
- **Bairros fora dos quizzes de cidades (2026-12-23):** em `scripts/dados/build-estados-america.mjs`, os registros que o GeoNames marca como bairro (PPLX) e os distritos numerados de Paris, Lyon e Marselha só entram em estado com menos de 10 cidades de verdade, como Berlim. Também saem os registros com símbolo solto no nome ("Sangau ?E?") ou sem nenhuma letra ("17"). A Crimeia e Sevastopol, que a Natural Earth põe na Rússia, passam para a Ucrânia no próprio gerador; antes era ajuste à mão.
- **Cidades coladas e nomes do censo dos EUA (2026-12-23):** nos quizzes de cidades, um lugar a menos de 500 m de outro maior do mesmo estado sai da lista (`build-estados-america.mjs` e `build-cities.mjs`). Nos EUA, 19 nomes do Census Bureau passaram à forma de uso ("Nashville-Davidson metropolitan government (balance)" virou "Nashville"). 18 deles foram conferidos com o GeoNames; a exceção é North Attleborough, que lá tem outra grafia.
- **Dias da semana e meses (2026-12-23):** `src/data/nomesDatas.json`, em azerbaijano, hauçá, uzbeque e iorubá, por `scripts/dados/build-nomes-datas.mjs`. Fonte: Unicode CLDR 48.0 (Unicode License v3), na versão que vem com o Node. Só esses quatro, porque o navegador não traz os nomes deles.
- **Cidades de mesmo nome (2026-12-23):** `src/data/cidadesRepetidas.json`, por país, os nomes que existem em mais de um estado. É derivado das listas de cidades do projeto (GeoNames e Census Bureau), sem fonte nova. Gerado por `npx vitest run partesPaises -u`.
- **Rios (2026-12-23, substitui a lista da 0.34.0):** `src/data/rios.json`, por `scripts/dados/build-rios.mjs`. Traçado: Natural Earth `ne_10m_rivers_lake_centerlines` (domínio público), rios de importância até 6. Nomes, coordenadas e fama: Wikidata (CC0), consulta de 2026-12-23 salva em `data/fontes/wikidata-rios.json`; só entra rio com artigo em 50 ou mais Wikipédias. Dois erros da fonte são corrigidos no gerador: o Paraguai vinha com o nome de Paraná, e o Snake, com o de Columbia. Nomes nos outros idiomas: `build-nomes-lugares.mjs`, que agora consulta só os lugares novos.
- **Correções na Natural Earth (2026-12-23):** no gerador `build-lugares.mjs`, as metades norte e sul do Atlântico e do Pacífico viram um oceano só. As duas faixas que a fonte chama de "Cordillera Blanca" (no campo de nome, "Cord. Central") não viram pergunta. "Nyanza" passa a ser "Lake Victoria" em inglês.
- `src/data/ilhasCaribe.json` (gerado por `scripts/dados/build-ilhas-caribe-pacifico.mjs`). Contornos: Natural Earth 10m, linha de costa (domínio público). Nomes, coordenadas e fama: Wikidata (CC0), consulta de 2026-12-23 salva em `data/fontes/wikidata-ilhas-caribe.json`: ilhas do Caribe com artigo em 45 ou mais Wikipédias, menos as desabitadas Navassa e Redonda. Somadas à mão, por estarem cadastradas como território ou já existirem no quiz: Porto Rico, Martinica, Bonaire, Anguilla, Andros e Grande Bahama. Só no mapa, sem virar pergunta: Guadalupe (duas ilhas), Saint Thomas, Saint Croix, Tortola e Grande Caimão.
- `src/data/ilhasPacifico.json` (gerado por `scripts/dados/build-ilhas-caribe-pacifico.mjs`). Contornos: Natural Earth 10m, linha de costa e, para Vanua Levu, países (domínio público). Nomes, coordenadas e fama: Wikidata (CC0), consulta de 2026-12-23 salva em `data/fontes/wikidata-ilhas-pacifico.json`. Vira pergunta a ilha com artigo em 45 ou mais Wikipédias, mais Pitcairn, que já estava no quiz; as outras ficam só no mapa. Fora: recifes, ruínas, sete ilhas desabitadas pouco conhecidas e os países de várias ilhas. Só no mapa também: Ilha Fraser (colada na Austrália) e Kahoolawe (desabitada).
- **Penínsulas marcadas de outro jeito na Natural Earth (2026-12-23):** a Península Ibérica (planalto na fonte), a Anatólia, a Jutlândia e a Bretanha (regiões) entram no quiz de penínsulas pelo gerador `build-lugares.mjs`. Nomes nos outros idiomas: Natural Earth e Wikidata (CC0), em `data/fontes/wikidata-relevo.json`. O Cabo Chelyuskin não vira pergunta: é um cabo.
- **Categorias e nomes corrigidos na Natural Earth (2026-12-23):** a geleira Vatnajökull, a região de Hadramaute (cordilheiras na fonte) e o planalto de Tassili n'Ajjer (deserto na fonte) não viram pergunta. "Monte Wuyi" passa a "Montes Wuyi" em português e espanhol, e a "Monti Wuyi" em italiano, no plural como nos outros idiomas da fonte.
- **Nomes que não são cidade no GeoNames, OSM e Wikidata (2026-12-23):** o gerador `build-estados-america.mjs` descarta, pelo próprio nome, museu, hotel, resort, escola, presídio, condado, província, município e afins. Distrito de uma cidade ("Seen (Kreis 3)", "Turksib District") conta como bairro e só fica onde o estado é quase uma cidade só, como Budapeste. Exceção: "Yaren District", único lugar do distrito de Yaren, em Nauru.
- **Mais nomes arrumados no GeoNames, OSM e Wikidata (2026-12-23):** o gerador `build-estados-america.mjs` também descarta centro de detenção, batalhão, empresa, torre de celular, sigla sozinha ("MTF"), "Village" sozinho e localidade búlgara com "m.". O nome passa a começar com maiúscula ("Les Escaldes"), menos o prefixo zulu ("eMbalenhle"), e perde "gorod", "thị xã", "(village)" e "(moshav)".
- **Cidades grandes para a busca (2026-12-23):** `src/data/cidadesGrandes.json`, por país, os nomes das cidades com 300 mil habitantes ou mais. É derivado das listas de cidades do projeto (GeoNames, OSM, Wikidata e Censo dos EUA) por `npx vitest run partesPaises -u`, sem fonte nova.
- **Cordilheiras partidas na Natural Earth (2026-12-23):** a fonte corta em dois pedaços os Montes Transantárticos e as Montanhas da Rainha Maud (na linha dos 180°) e os Gates Ocidentais (na ponta sul). O `build-lugares.mjs` junta os pedaços de mesmo nome num só. As duas Serras Nevadas, na Espanha e na Califórnia, são diferentes e continuam separadas.
- **Nomes de estados com erro de digitação, outros idiomas (2026-12-24):** mais 27 grafias da Wikidata (CC0) em húngaro, sueco, polonês, tcheco, holandês, italiano, romeno, indonésio, suaíli, hauçá, iorubá e uzbeque, na mesma lista `DIGITACAO`, pela forma usada nos outros idiomas do mesmo item.
- **Animais símbolo e pratos típicos sem tradução na Wikidata (2026-12-24):** 660 nomes em `data/fontes/nomes-simbolos-memoria.json`, do conhecimento do modelo (autorizado pelo usuário em 2026-12-13 para esses dois campos). **Para revisar.** Só entram onde a Wikidata não traz o nome.
- **Lugares incompletos na Natural Earth (2026-12-24):** a fonte só traz 106 km do Rio São Lourenço (`build-rios.mjs`) e um pedaço de uns 480 km² do Mar de Scotia (`build-lugares.mjs`). Ficam nos dados com `raro` e não viram pergunta.

- **Contornos detalhados de países pequenos (2026-12-25):** `src/data/contornosIlhas.json` (52 países e territórios sem vizinho de terra, usados em todos os mapas quando aproximados) e `src/data/contornos.json` (25 com vizinho, só no quiz "Contorno do país"), gerados por `scripts/dados/build-contornos.mjs` a partir de `data/fontes/ne_10m_admin_0_countries.geojson` (Natural Earth 10m, v5.1.2, domínio público, já registrado). Traz os países que têm menos de 110 pontos no arquivo 50m. Ficam de fora Chipre, Palestina, Israel, Saara Ocidental e Kosovo, cujo desenho segue as escolhas do jogo sobre territórios disputados.
- **Ícones dos continentes (2026-12-25):** `src/data/iconesContinentes.json`, contornos do `world-atlas` 110m (e pontos do 50m para ilhas pequenas), dados Natural Earth em domínio público. Gerado por `scripts/dados/build-icones-continentes.mjs`.

## Bandeiras de estados de mais 28 países (rodada 448)

- **Arquivos:** `src/data/bandeirasPaises/<PAÍS>.json` (418 bandeiras em WebP), gerados de `data/fontes/bandeiras-paises/` (imagens e `lista.json`, com o arquivo e a licença de cada uma) e de `data/fontes/wikidata-consultas/bandeiras_iso.json`.
- **Fonte:** Wikidata (CC0), propriedades P300 (código ISO 3166-2) e P41 (bandeira); imagens do Wikimedia Commons. Baixados em 2026-12-25.
- **Licença:** só entrou bandeira que o Commons marca como domínio público ou CC0. O desenho pode ter outras restrições de uso no país de origem (como todo brasão ou bandeira).
- **Ligação com o mapa:** código ISO e item do Wikidata do Natural Earth; quando os dois existem, têm de apontar a mesma bandeira. Para a Espanha, que acabou fora, o código foi escrito à mão no script.
- **Ficaram fora:** países com menos de 80% das bandeiras livres; bandeiras quase iguais no mesmo país; as que trazem o próprio nome em letras latinas; Crimeia e Sevastopol.
- **Refazer:** `node scripts/dados/build-bandeiras-paises.mjs baixar` e `node ferramentas/empacotar-bandeiras.mjs`.
- **A revisar:** vistas uma a uma em 2026-12-25, sem comparar com uma segunda fonte. Podem estar desatualizadas.

## As 100 maiores cidades do mundo (rodada 496)

- **Arquivos:** `src/data/maioresCidades.json`, gerado por `scripts/dados/build-maiores-cidades.mjs`.
- **População e ordem:** Nações Unidas, World Urbanization Prospects: The 2025 Revision, arquivo F19 (`data/fontes/onu-wup2025-f19-100-maiores-cidades.xlsx`), de https://population.un.org/wup/. Baixado em 2026-12-26, com o sim do usuário. Conta a área urbana contínua, e não o município: por isso Jacarta vem em primeiro.
- **Licença:** Creative Commons BY 3.0 IGO, escrita no próprio arquivo: "Copyright © 2025 by United Nations, made available under a Creative Commons license CC BY 3.0 IGO". A tela Sobre dá o crédito.
- **Nomes:** Wikidata (CC0), pelo código GeoNames de cada cidade, consultado em 2026-12-26 (`data/fontes/wikidata-maiores-cidades.json`). Oito cidades foram ligadas à mão no script. Capital de país com uma só capital usa o nome que o jogo já tinha.
- **Do conhecimento do modelo, a revisar:** as grafias extras aceitas ao digitar para Nova York e Nova Délhi.
- **A revisar:** alguns nomes em português saem na forma antiga ou europeia (Xiam, Mexede, Gidá, Nagoia, Carachi, Laore, Rangum, Calecute, Chatigão).

- **Quizzes de linhas imaginárias (2026-12-26):** `src/data/linhasImaginarias.json`, gerado por `scripts/dados/build-linhas-imaginarias.mjs` a partir de `data/fontes/ne_10m_admin_0_countries.geojson` (Natural Earth, domínio público, já registrado): países com um polígono de terra dos dois lados da linha. Trópicos em 23,436° (valor de conhecimento geral). Não podem ser tocados no quiz: Kiribati e Maldivas (a linha passa só pelo mar entre as ilhas), São Tomé e Príncipe (passa num ilhéu que a fonte não traz) e Marrocos (depende do Saara Ocidental).
- **Quizzes "País pelos vizinhos" e "Quem não é vizinho" (2026-12-26):** usam os vizinhos de `src/data/fichasPaises.json`, já registrados. Fora: Índia com Afeganistão e Marrocos com Mauritânia, que dependem de terra disputada.
- **Quiz "Capital mais próxima" (2026-12-26):** distância em linha reta entre as coordenadas de `src/data/world.json` (Natural Earth), só entre países de uma capital. A segunda mais perto fica pelo menos 15% mais longe.

- `src/data/centrosLugares.json` (2026-12-26): centro de cada rio, serra, deserto, mar, lago e ilha, calculado por `scripts/dados/build-centros-lugares.mjs` a partir dos arquivos de lugares já registrados aqui. Nenhuma fonte nova.

- **Seis quizzes da rodada 518 (2026-12-26):** nada foi baixado; usam fontes já registradas acima.
  - "Capital mais ao norte" e "Distância entre capitais": coordenadas de `src/data/world.json` (Natural Earth), só de países de uma capital. Distância em linha reta, arredondada.
  - "País da cidade" e "Cidade mais populosa": `src/data/maioresCidades.json` (ONU e Wikidata). Na segunda, as erradas têm no máximo 75% da população da certa. Taiwan fora da primeira.
  - "País do estado": `src/data/estadosDoQuiz.json`, gerado por `scripts/dados/build-estados-do-quiz.mjs` com os nomes do Natural Earth. Fora: país com menos de 10 milhões de habitantes, nome repetido, nome genérico ("Norte") e regiões disputadas (lista no script).
  - "Nome na língua local": `src/data/nomesLocais.json`.

- **Seis quizzes da rodada 524 (2026-12-26):** nada foi baixado; usam fontes já registradas acima.
  - "Hemisfério da capital": coordenadas de `src/data/world.json` (Natural Earth). Fora: capital a menos de 1 grau do Equador ou de Greenwich e país com mais de uma capital.
  - "Fronteiras no caminho": vizinhos de `src/data/fichasPaises.json`. Só entram pares em que a conta é a mesma com e sem as fronteiras discutíveis (Kosovo, Palestina, Saara Ocidental, Caxemira) e as de terra separada do país (Ceuta e Melilla, Kaliningrado, Nakhchivan, Cabinda). Indonésia, Timor-Leste, Papua-Nova Guiné e Brunei ficam fora.
  - "Lugar intruso": `src/data/estadosDoQuiz.json`.
  - "Mesma moeda": `src/data/paisesFonte.json`, só países de uma moeda.
  - "Quantas vezes cabe": áreas de `src/data/fichasPaises.json`; cada opção é o dobro da anterior.
  - "Independente há mais tempo": `src/data/independencia.json`, só datas sem ressalva, de 1800 em diante, com 15 anos de folga.
- **Correções da rodada 524:** a cidade de Astana aparecia como "Nur-Sultã" (nome de 2019 a 2022) em 11 idiomas; agora usa o nome de `src/data/capitaisIdiomas.json`. Jerusalém saiu de `src/data/estadosDoQuiz.json`, por disputa.
