# Rodadas 501 a 520

### Rodada 501 — Programa do servidor, ainda sem publicar

- **O que é:** o programa que vai rodar na Cloudflare e guardar o placar on-line, as sugestões e o progresso de quem entrar com o Google. Nada muda no app ainda.
- **Dois aparelhos:** quem grava depois de outro aparelho recebe a versão mais nova para juntar; nenhum apaga o outro.
- **Privacidade:** o banco não guarda e-mail, nome da conta nem endereço de internet.
- **Arquivos:** `servidor/`, `tsconfig.servidor.json`, `tsconfig.json`, `.gitignore`, docs.
- **Verificação:** 7 testes contra um banco de verdade, com credenciais falsas de vários tipos recusadas; fluxo inteiro no simulador da Cloudflare, com 1,4 MB de progresso; todas as etapas do `npm run check`. Não testado com uma credencial verdadeira do Google.
- **Commit:** "Servidor do placar, das sugestões e do progresso, sem publicar".
