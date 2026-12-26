# Servidor na Cloudflare

Código em `servidor/`: `index.ts` (caminhos), `google.ts` (login), `esquema.sql` (banco), `wrangler.toml`. **Ainda não publicado.** O Wrangler está em `~/ferramentas/wrangler`, fora do projeto.

| Pedido | O que faz |
|---|---|
| `GET /placar?quiz=` | Os 10 melhores do quiz (`quizId:modo:dificuldade`) |
| `POST /placar` | Guarda o resultado, se for o melhor da pessoa |
| `DELETE /placar` | Apaga tudo o que a pessoa pôs no placar |
| `POST /sugestao` | Guarda uma sugestão trancada no aparelho |
| `POST /entrar`, `POST /sair` | Troca a credencial do Google por uma sessão de 180 dias; encerra a sessão |
| `GET` e `PUT /progresso` | Lê e grava o progresso. Se outro aparelho gravou no meio, responde 409 com o atual, para juntar |
| `DELETE /conta` | Apaga o progresso e as sessões da conta |

- O banco não guarda e-mail, nome da conta, endereço de internet, nem o código do aparelho ou da sessão (só o resumo deles).
- Limites: 30 pedidos por minuto por endereço, contados só na memória; 500 sugestões por dia; progresso até 1,5 MB.
- Um progresso cheio pode passar disso: o app deve mandar comprimido. Também poupa os 10 ms de processamento do plano grátis.
- Testes: `servidor/index.test.ts`, junto dos outros. No simulador: `wrangler dev --local`, dentro de `servidor/`, sem conta.

## Publicar pela primeira vez (pede um sim)
1. `wrangler login`: abre a página da Cloudflare, e o usuário aperta "Allow".
2. `wrangler d1 create peterra`; copiar o `database_id` para o `wrangler.toml`.
3. `wrangler d1 execute peterra --remote --file esquema.sql`.
4. `wrangler deploy`. Anotar o endereço aqui.
5. Com o Client ID do Google, preencher `GOOGLE` no `wrangler.toml` e publicar de novo.
