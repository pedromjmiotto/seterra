# Idiomas

- 19: pt (referência), en, es, fr, de, it, nl, pl, ro, cs, sv, hu, id, sw, ha, yo, az, uz, fil. Lista em `src/i18n/idiomas.ts`.
- Interface: um arquivo por idioma em `src/i18n/`. Texto novo entra em `pt.ts` e nos outros 18.
- Na tela, use `TEXTOS`; para dado traduzido, `textoDe`. Nada de texto fixo no componente.
- Nome de país: `nomeDoPais` (`src/data/nomesPaises`). Cidade não se traduz.
- Testes em `src/i18n/` pegam texto esquecido, cópia do inglês e plural errado.
- Depois de mudar um texto, confira se cabe: `ferramentas/placar.mjs` e `resultado.mjs`.
- 32 idiomas e a escrita da direita para a esquerda estão parados pela regra de não adicionar conteúdo.
