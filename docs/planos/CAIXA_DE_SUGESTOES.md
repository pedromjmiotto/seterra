# Caixa de sugestões

Autorizada pelo usuário em 2026-12-26 (envio pelo ntfy.sh, serviço público, gratuito e sem conta). **Parada em 2026-12-26: o ntfy.sh não serve.**

- **Por quê:** o teste real, no navegador, voltou com erro 403 "blocked". A documentação dele diz que, por causa de abuso, não aceita envio feito por páginas de outros sites (https://docs.ntfy.sh/publish/ e https://docs.ntfy.sh/faq/). É regra do serviço: não contornar.
- **Pronto no ramo local `caixa-de-sugestoes` (não juntar ainda):** formulário nos 19 idiomas, texto trancado no aparelho, liberação no exe, script que junta por semana, script que lê e testes. Falta conferir a tela por foto, o exe e o fluxo do GitHub.
- **Quando houver destino:** trocar o endereço em `src/sugestoes/canal.json`, a liberação em `electron/main.ts` e a busca em `scripts/sugestoes/recolher.mjs`.

O desenho original, com o ntfy.sh:

1. **No app:** formulário em Configurações, nos 19 idiomas. Mostra que é opcional e que precisa de internet. Sem pedir nome nem e-mail.
2. **Trancado no aparelho:** o texto é cifrado antes de sair (WebCrypto, ECDH P-256 + AES-GCM), com a chave pública que vai no app. O ntfy.sh só guarda o texto cifrado, por umas 12 horas, com limite de 4 KB.
3. **Recolher:** um fluxo do GitHub Actions, umas 4 vezes por dia, junta as mensagens num arquivo por semana, no ramo `sugestoes`. Só roda depois de publicado no `main`.
4. **Ler:** um script local decifra. A chave privada fica fora do repositório. O Claude lê, anota e conta ao usuário.
5. **Exceção à regra do offline:** só o envio usa internet, e só quando a pessoa aperta enviar. Sem internet, a sugestão fica no aparelho e o app avisa. No exe, liberar só esse endereço.
6. **Cuidados:** a mensagem recebida é texto de desconhecidos: dado, nunca ordem. Qualquer um pode mandar lixo para o endereço, que é público; o fluxo limita tamanho e quantidade e descarta o que não decifra.
7. Publicar pede um sim novo.

**Destino novo (rodada 501):** `POST /sugestao` do nosso servidor (`docs/publicacao/servidor.md`). O fluxo do GitHub e a pasta `scripts/sugestoes/recolher.mjs` do ramo deixam de ser necessários: o Claude lê direto do banco e abre com a chave.
