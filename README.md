# PeTerra

Quiz de geografia em três idiomas (português, inglês e espanhol). Mapas interativos do mundo e dos estados dos EUA, perguntas de capitais e bandeiras, modo estudo com repetição espaçada, desafio diário e estatísticas. Funciona offline e pode ser instalado como aplicativo (PWA) ou usado como executável para Windows.

## Como rodar

Requisitos: Node.js 22 ou mais novo, e npm.

```powershell
npm install
npm run dev
```

Abra o endereço que o terminal mostrar (normalmente http://localhost:5173).

### Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Checagem de tipos e build de produção em `dist/` |
| `npm run preview` | Serve o build de `dist/` para testar |
| `npm run test` | Testes unitários (Vitest) |
| `npm run lint` | Lint (oxlint) |
| `npm run validate:world` | Confere os 195 países, capitais e sub-regiões em `src/data/world.json` |
| `npm run validate:cities` | Confere se cada cidade dos EUA cai dentro do seu estado |
| `npm run check` | Tudo acima, na ordem: testes, lint, validações e build. É o que roda no GitHub Actions a cada push |
| `npm run electron:dev` | Gera o build do Electron e abre o app no Electron |
| `npm run dist` | Gera o executável portátil do Windows em `release/` |
| `npm run versao -- 1.2.3` | Atualiza a versão em todos os arquivos |
| `npm run apk` | Gera o APK assinado (variáveis de ambiente em `scripts/release/gerar-apk.sh`) |
| `npm run build:electron` | Só o build do Electron: site em `dist-electron/app`, processo principal em `dist-electron/main.js` |
| `npm run build:cities` | Regenera `src/data/cities/` a partir dos arquivos do Census em `data/fontes/censo/` |

### Instalar como aplicativo

Com o build servido por HTTPS ou em `localhost`, o navegador oferece "Instalar PeTerra". Depois de carregado uma vez, o jogo funciona sem internet.

### Executável para Windows

```powershell
npm run dist
```

O arquivo sai em `release\PeTerra-0.109.14-portable.exe`. É um único arquivo portátil: não instala nada, basta abrir. O programa roda offline e guarda recordes e progresso no computador, então eles continuam salvos ao fechar e reabrir.

- O Windows pode mostrar um aviso de segurança (SmartScreen) porque o programa **não é assinado** com certificado digital. Para abrir, clique em "Mais informações" e depois em "Executar assim mesmo".
- O ícone é o próprio ícone do app (`public/icon-512.png`).
- O Electron fica em `electron/main.ts` (janela e segurança) e `electron/preload.ts` (ponte mínima). Nada é carregado da internet: pedidos externos são bloqueados e links abrem no navegador do sistema.

## Idiomas

Pt-BR é o idioma de referência. O idioma escolhido fica salvo no aparelho. Em "Opções" no menu inicial, o botão troca o idioma.

- **Interface:** textos em `src/i18n/pt.ts`, `en.ts` e `es.ts`. Para traduzir para outro idioma, copie um desses arquivos e adicione o código em `src/i18n/idiomas.ts`.
- **Nomes de países:** vêm do pacote i18n-iso-countries no idioma escolhido.
- **Estados dos EUA:** nome no idioma escolhido (pt, en ou es). **Cidades dos EUA:** nome oficial em inglês em todos os idiomas, sem tradução.
- **Capitais:** nome no idioma escolhido, a partir de `src/data/capitaisIdiomas.json` (en e es escritos a partir do conhecimento do modelo; revisar).

## Funcionalidades

- **Quizzes:** países da Europa e das Américas, estados dos EUA, mundo inteiro, continentes e sub-regiões.
- **Modos:** clicar no mapa ou digitar o nome. Três níveis de dificuldade no mapa: com fronteiras, sem fronteiras e sem pistas.
- **Capitais e bandeiras:** capital para país, país para capital, bandeira para país e país para bandeira.
- **Domínio EUA e Domínio América:** estados e cidades, com progresso por nível e Havaí num quadro.
- **Contrarrelógio:** 60 segundos.
- **Progresso:** exportar e importar em arquivo.
- **Modo estudo:** quatro etapas por sub-região. A repetição espaçada usa 5 caixas (sistema Leitner).
- **Estatísticas e conquistas:** melhor tempo e precisão por quiz e modo, doze conquistas.
- **Desafio diário:** as mesmas 10 perguntas para todos no mesmo dia. Sem servidor: o dia define a sequência.
- **Compartilhar:** resultado em texto, pela Web Share API quando o aparelho tem, ou copiado para a área de transferência.
- **Acessibilidade:** tema claro e escuro, modo para daltonismo (cores azul e laranja), sinal além da cor, foco visível e animações curtas que respeitam a preferência de movimento reduzido.

## Dados, fontes e licenças

Nenhum dado é buscado na internet em tempo de execução. Todo arquivo usado está no projeto. O registro completo, com data de download e versão, está em [DATA_SOURCES.md](DATA_SOURCES.md).

| Dado | Fonte | Licença |
|---|---|---|
| Contornos dos países | `world-atlas` (countries-50m), derivado de **Natural Earth** | Natural Earth: domínio público. Pacote `world-atlas`: ISC |
| Contornos dos estados dos EUA | `us-atlas` (states-10m), dados do **US Census Bureau** | Domínio público. Pacote: ISC |
| Lista de países, nomes em português, região e capitais (`src/data/world.json`) | **mledoze/countries** (`countries.json`) | **ODbL 1.0**. Ao redistribuir esses dados, a licença ODbL vale para eles |
| Coordenadas das capitais | **Natural Earth** (populated places, 10m) | Domínio público |
| Nomes em português dos estados dos EUA | **Wikidata** | CC0 |
| Nomes oficiais em inglês dos estados (`src/data/estadosEua.json`) | **US Census Bureau**, Vintage 2024 (`sub-est2024.csv`) | Domínio público |
| Cidades dos EUA (`src/data/cities/`) | **US Census Bureau**: Gazetteer de lugares 2024 e estimativas de população 2024 | Domínio público |
| Nomes de países em inglês, espanhol e português | Pacote **i18n-iso-countries** | MIT |
| Bandeiras (`src/data/...`, via `flag-icons`) | Pacote **flag-icons** 7.8.0 | MIT para o pacote. Cada bandeira é um símbolo nacional; use conforme a legislação do seu país |
| Sub-regiões (agrupamento do mundo) | Tabela de códigos de região **M49** (repositório de lukes) | **Licença não identificada** (o repositório marca "NOASSERTION"). Pendente: trocar pela tabela oficial da ONU ou confirmar a licença antes de publicar |
| Nomes das capitais em português | Escritos a partir do conhecimento do modelo, com autorização do responsável pelo projeto | Revisar antes de publicar. Registrado em DATA_SOURCES.md |

### Bibliotecas

- d3-geo, d3-zoom, d3-selection: **ISC**
- topojson-client: **BSD-3-Clause**
- React e React DOM: **MIT**
- vite-plugin-pwa, Vitest, oxlint: **MIT**
- Electron e electron-builder: **MIT**

### Pendências conhecidas

- A licença da tabela M49 precisa ser confirmada.
- Os nomes de capitais em português precisam de revisão.
- Israel (Jerusalém), Indonésia (Jacarta) e Palau (ponto de Melekeok no lugar de Ngerulmud) foram marcados para revisão.
- As capitais em inglês e espanhol vieram do conhecimento do modelo.

## Estrutura

```
src/
  components/   mapa (GeoMap) e componentes compartilhados
  data/         dados: world.json, quizzes, cidades, nomes, estudo
  dominio/      modos Domínio EUA e América
  estatisticas/ tela de estatísticas e conquistas
  diario/       desafio diário
  estudo/       modo estudo e revisão
  game/         regras: clicar, digitar, perguntas, Leitner, estatísticas, diário
  i18n/         textos em pt, en e es
  perguntas/    capitais e bandeiras
scripts/        geradores e validações dos dados
electron/       janela do executável para Windows
```

## Licença do projeto

Nenhuma licença de distribuição foi definida. Os dados de terceiros seguem as licenças acima.
