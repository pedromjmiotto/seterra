# Estado atual (2026-12-25)

- **Versão:** 0.121.0 no site desde 2026-12-26 (rodadas até a 510); APK e exe na 0.122.0 (rodadas até a 520), ainda não publicada. **Endereço novo desde 2026-12-25:** https://pedromjmiotto.github.io/peterra/. O antigo (`/seterra/`) saiu do ar, e APK até o 0.112.2 abre o antigo.
- **Branch de trabalho:** `melhorias-noite`. O `main` é o que está no site.
- **Ciclos:** retomados pelo usuário em 2026-12-25. Última rodada: 520 (a próxima de conteúdo novo é a 524). APK e exe na 520 (0.122.0).
- **Direção:** cinco rodadas de melhora e uma de conteúdo novo (512, 518, 524...). Sempre: enquadramento dos mapas, fluidez no celular e visual humano.
- **Pronto:** todos os modos de jogo, 19 idiomas, site instalável, Android e Windows.
- **Ainda não publicado:** as rodadas 511 a 520.
- **Depende do usuário:** [pendencias/decidir.md](pendencias/decidir.md). A conta na Cloudflare já existe (2026-12-26); falta ligar este computador a ela, com o usuário apertando "Allow" na página que `wrangler login` abre. Serve à caixa de sugestões ([plano](planos/CAIXA_DE_SUGESTOES.md)).
- **Sem resposta:** o jogo travou no celular do usuário (2 a 3 segundos) e isso nunca foi reproduzido. Falta saber se "Mapa realista" estava ligado.
- **Nunca testado:** celular ou tablet de verdade. Todas as medidas são de celular simulado.

Atualize este arquivo quando a versão, os ciclos ou a direção mudarem.

- **Login com o Google (pedido em 2026-12-26):** plano em `docs/planos/LOGIN_GOOGLE.md`; falta ligar a Cloudflare e o usuário criar o Client ID.

- **Servidor (rodada 501):** programa do placar, das sugestões e do progresso em `servidor/`, testado e não publicado. Espera o usuário ligar este computador à Cloudflare.

- **Lista das 100 mais antigas:** terminada na rodada 505 (`docs/pendencias/mais-antigas.md`).

- **Níveis de habilidade** (rodada 507): Bronze a Mestre, três divisões cada, em `src/game/nivel.ts`; saem das estatísticas, nada novo é guardado.
- **Visual:** a análise e o que falta estão em `docs/design/humanizar.md`.

- **Painel do computador** (rodada 510): `src/components/PainelLado.tsx`, em tela de 1100 px ou mais, ao lado dos menus. A lista de telas é `COM_PAINEL`, em `src/App.tsx`; o CSS o esconde durante os jogos.
