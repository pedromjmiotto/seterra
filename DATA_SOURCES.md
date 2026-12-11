# Fontes de dados

Todo dado do jogo vem de arquivo de fonte aberta guardado no projeto. Esta lista registra cada fonte, sua licença e a data de obtenção.

| Dado | Pacote / fonte | Versão | Licença (conforme package.json do pacote) | Obtido em (UTC) | Observação |
|---|---|---|---|---|---|
| Contornos de países (mundo, 10m/50m/110m) | `world-atlas` (npm), derivado de Natural Earth | 2.0.2 | ISC | 2026-12-11 | Arquivos TopoJSON em `node_modules/world-atlas/`. Ainda não copiados para o projeto; ver Parte 1. |
| Contornos de estados dos EUA (10m) | `us-atlas` (npm) | 3.0.1 | ISC | 2026-12-11 | Arquivos TopoJSON em `node_modules/us-atlas/`. Ainda não usados. |
| Nomes e códigos ISO 3166 de países | `i18n-iso-countries` (npm) | 7.14.0 | MIT | 2026-12-11 | Nomes em português disponíveis via pacote de idiomas. Ainda não usado. |
| Bandeiras (SVG, offline) | `flag-icons` (npm) | 7.8.0 | MIT | 2026-12-11 | Ainda não usado. |
| Biblioteca de projeção e zoom | `d3-geo`, `d3-zoom`, `d3-selection`, `topojson-client` (npm) | 3.1.2 / 3.0.1 / 3.0.1 / 3.1.0 | ISC (d3-*), BSD-3-Clause (topojson-client; ver pacote) | 2026-12-11 | Código, não dado. |

Notas:
- Dados de Natural Earth (base de `world-atlas`) são de domínio público; a licença do pacote npm é ISC.
- Populações, capitais e demais dados ainda não foram obtidos. Quando forem, cada um entra nesta tabela com a fonte exata e a data de download.
