# Rodadas 501 a 520

### Rodada 501 — Programa do servidor, ainda sem publicar

- **O que é:** o programa que vai rodar na Cloudflare e guardar o placar on-line, as sugestões e o progresso de quem entrar com o Google. Nada muda no app ainda.
- **Dois aparelhos:** quem grava depois de outro aparelho recebe a versão mais nova para juntar; nenhum apaga o outro.
- **Privacidade:** o banco não guarda e-mail, nome da conta nem endereço de internet.
- **Arquivos:** `servidor/`, `tsconfig.servidor.json`, `tsconfig.json`, `.gitignore`, docs.
- **Verificação:** 7 testes contra um banco de verdade, com credenciais falsas de vários tipos recusadas; fluxo inteiro no simulador da Cloudflare, com 1,4 MB de progresso; todas as etapas do `npm run check`. Não testado com uma credencial verdadeira do Google.
- **Commit:** "Servidor do placar, das sugestões e do progresso, sem publicar".

### Rodada 502 — Ficha do país no Modo estudo

- **Voltar do Android:** com a ficha do país ou o aviso de "bloqueado" abertos, o voltar saía da tela de baixo. Agora fecha só a janela. A tecla Esc também fecha o aviso.
- **Ficha:** tem margem no celular (encostava nas bordas), os dados ficam sempre alinhados à esquerda e o X continua no canto quando a ficha rola.
- **Cartões dos países:** os da mesma linha têm a mesma altura; em tela larga cabem mais por linha (eram dois, de 484 px cada).
- **Moeda:** Kiribati e Tuvalu mostravam as siglas "KID" e "TVD" soltas, sem nome na fonte; ficou só o dólar australiano.
- **Antártida:** a nota repetia "reivindicações sobrepostas", já dito no título; tirado nos 19 idiomas.
- **Teclado:** ao abrir, o foco vai para a janela; ao fechar, volta ao botão de antes.
- **Arquivos:** `src/estudo/Estudo.tsx` e `.css`, `src/components/{useEsc,focar}.ts`, `src/components/Bloqueado.tsx`, `src/data/disputas.json`, `scripts/dados/{build-disputas,disputas-traducoes}.mjs`, `src/telas.test.tsx`.
- **Verificação:** todas as etapas do `npm run check` (554 testes, um novo); fotos em 360, 320 e 1280 px, claro e escuro. Não testado num celular de verdade.
- **Commit:** "Ficha do país: voltar fecha só a ficha, margem no celular e cartões iguais".
