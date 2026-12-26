# Estado atual (2026-12-25)

- **Versão:** 0.119.0 no site desde 2026-12-26; APK e exe 0.120.0 (rodadas até a 500). **Endereço novo desde 2026-12-25:** https://pedromjmiotto.github.io/peterra/. O antigo (`/seterra/`) saiu do ar, e APK até o 0.112.2 abre o antigo.
- **Branch de trabalho:** `melhorias-noite`. O `main` é o que está no site.
- **Ciclos:** retomados pelo usuário em 2026-12-25. Última rodada: 507. APK e exe na 500 (0.120.0).
- **Direção:** só polir; nada de conteúdo novo. Primeiro o enquadramento dos mapas e a fluidez no celular. Desde 2026-12-26, também as 100 coisas mais antigas, em ordem ([lista](pendencias/mais-antigas.md)).
- **Pronto:** todos os modos de jogo, 19 idiomas, site instalável, Android e Windows.
- **Ainda não publicado:** as rodadas 496 a 507 (o usuário quer mais melhorias da lista antes de publicar; quiz das maiores cidades, tons de verde em todos os países e fim de jogo do Digitar).
- **Depende do usuário:** [pendencias/decidir.md](pendencias/decidir.md). A conta na Cloudflare já existe (2026-12-26); falta ligar este computador a ela, com o usuário apertando "Allow" na página que `wrangler login` abre. Serve à caixa de sugestões ([plano](planos/CAIXA_DE_SUGESTOES.md)).
- **Sem resposta:** o jogo travou no celular do usuário (2 a 3 segundos) e isso nunca foi reproduzido. Falta saber se "Mapa realista" estava ligado.
- **Nunca testado:** celular ou tablet de verdade. Todas as medidas são de celular simulado.

Atualize este arquivo quando a versão, os ciclos ou a direção mudarem.

- **Login com o Google (pedido em 2026-12-26):** plano em `docs/planos/LOGIN_GOOGLE.md`; falta ligar a Cloudflare e o usuário criar o Client ID.

- **Servidor (rodada 501):** programa do placar, das sugestões e do progresso em `servidor/`, testado e não publicado. Espera o usuário ligar este computador à Cloudflare.

- **Lista das 100 mais antigas:** terminada na rodada 505 (`docs/pendencias/mais-antigas.md`).

- **Níveis de habilidade** (rodada 507): Bronze a Mestre, três divisões cada, em `src/game/nivel.ts`; saem das estatísticas, nada novo é guardado.
- **Visual:** a análise e o que falta estão em `docs/design/humanizar.md`.
