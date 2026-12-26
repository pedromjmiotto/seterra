# Entrar com o Google e guardar o progresso

Pedido pelo usuário em 2026-12-26. Usa a mesma conta da Cloudflare do placar. O lado do servidor está pronto em `servidor/` (rodada 501, `docs/publicacao/servidor.md`), sem publicar; falta o lado do app. A primeira abertura nova (`src/usuarios/BoasVindas.tsx`) já existe e recebe o botão quando ele funcionar.

1. **Só o Google.** Sem conta com e-mail e senha: não guardamos senha de ninguém.
2. **Opcional.** Quem não entra joga igual, com tudo no aparelho. Importar e exportar continuam.
3. **Onde aparece:** no fim da primeira abertura, junto do nome, e em Configurações → Dados.
4. **O que falta do usuário:** criar no Google Cloud a identificação do app (Client ID, tipo "Web application", com a origem `https://pedromjmiotto.github.io`). Não tem segredo: o Client ID pode ser público. O e-mail de suporte que a tela do Google mostra é escolha dele: é público.
5. **Páginas exigidas pelo Google:** página inicial pública, política de privacidade e termos, em domínio dele. Conferir se `github.io` é aceito como domínio autorizado antes de contar com isso.
6. **No servidor:** o Worker confere a assinatura do Google, `aud`, `iss` e `exp`, e usa o `sub` como chave, nunca o e-mail (o Google avisa que o e-mail pode mudar). Decidir se o e-mail precisa ser guardado; se não, não guardar.
7. **O que é guardado:** o mesmo conteúdo de `exportarProgresso()`, um por conta. O limite do D1 é 2 MB por linha: medir o tamanho de um progresso cheio e comprimir se precisar.
8. **Juntar, não apagar:** celular e computador podem ter progressos diferentes. Regra por tipo de dado (melhor recorde, maior contagem, data mais nova), com teste. Trocar um pelo outro sem perguntar perde progresso.
9. **Vários nomes no aparelho:** a conta guarda o aparelho inteiro (até 5 nomes). Conferir como isso se junta com outro aparelho.
10. **Sair e apagar:** botão para sair e botão para apagar tudo o que está no servidor.
11. **Aparelhos:** site e APK usam o botão do Google na página. O exe não pode abrir o login dentro da janela (regra do Google): abre o navegador e recebe a resposta em `127.0.0.1`, com PKCE e um Client ID do tipo "Desktop app".
12. **Regra do offline:** é exceção, só para entrar e sincronizar. O resto segue sem internet.
13. Publicar pede um sim novo.

## Limites gratuitos da Cloudflare (lidos em 2026-12-26)
- Workers: 100 mil pedidos por dia e 10 ms de processamento por pedido. D1: 5 milhões de linhas lidas e 100 mil gravadas por dia, 5 GB no total, 500 MB por banco.
- Passou do limite: para de responder até a virada do dia em UTC; não cobra.
- Fontes: developers.cloudflare.com (workers/platform/pricing e limits, d1/platform/pricing e limits) e developers.google.com/identity (gsi/web/guides e protocols/oauth2/policies).
