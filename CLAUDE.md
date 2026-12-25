# Regras permanentes do projeto Seterra

## Antes de começar
- Leia `docs/estado-atual.md` e, pelo índice `docs/README.md`, só a pasta do assunto.
- Não leia inteiros: o diário, `DATA_SOURCES.md`, `docs/historico/`, os JSON de `src/data/` e os arquivos grandes de código. Use a busca e leia o trecho.
- Siga `docs/usuario/decisoes.md` (o que já foi decidido) e `docs/usuario/como-falar.md`.
- Mudou um assunto? Atualize o arquivo dele no mesmo commit. Decisão nova do usuário vai para `decisoes.md` na hora, com a data.
- O repositório é público: nada de senha, chave, e-mail ou dado pessoal nos arquivos.
- Publicar, enviar ao `main` e apagar o que você não criou pedem um sim na conversa, a cada vez.

## Regras

1. **Dados somente de fonte.** Nunca inventar, desenhar ou aproximar à mão fronteiras, coordenadas, populações, capitais ou nomes. Todo dado vem de arquivo de fonte aberta guardado no projeto.
2. **Parar quando faltar dado.** Se não for possível obter um dado de fonte confiável (sem internet, arquivo inexistente), PARAR e avisar o usuário. Nunca preencher de memória.
3. **Registrar fontes.** Cada fonte, licença e data de download é registrada em `DATA_SOURCES.md`.
4. **Uma parte por vez.** Fazer só o que foi pedido ou a rodada atual, sem adiantar o resto; ideias vão para `docs/pendencias/fazer.md`.
5. **Verificar antes de concluir.** Antes de dizer que uma parte terminou, rodar `npm run build` e os scripts de validação existentes (`npm run lint`, `npm run test`).
6. **Funcionar offline.** O app não pode depender de CDN ou de qualquer recurso externo em tempo de execução. Todo asset (dados, bandeiras, fontes) fica dentro do projeto.
7. **Progresso.** Ao fim de cada parte ou rodada, atualizar o diário (`docs/DIARIO_DE_MUDANCAS.md` explica) e `docs/estado-atual.md`.


## Exceções autorizadas pelo usuário
- 2026-12-11: nomes das capitais em português podem vir do conhecimento do modelo, desde que registrados em DATA_SOURCES.md e marcados para revisão.
- 2026-12-13: animal símbolo e prato típico que a fonte não traz (ou traz mal) podem vir do conhecimento do modelo, registrados em DATA_SOURCES.md e marcados para revisão. Vale só para esses dois campos.
- 2026-12-14: para o quiz de idiomas mais falados por continente (item 223), dados de contagem de falantes e fatos fáceis de conferir podem vir do conhecimento do modelo, registrados em DATA_SOURCES.md e marcados para revisão. Vale só para esse item.
- 2026-12-14: para os quizzes de esportes nacionais (253), instrumentos musicais típicos (254), danças típicas (255), países que mudaram de nome (258), fronteiras que mudaram (259) e países que deixaram de existir (260), o conhecimento do modelo pode ser usado, registrado em DATA_SOURCES.md e marcado para revisão. Vale só para esses itens.
- 2026-12-14: para os itens 249 (pontos turísticos), 250 (sítios do Patrimônio Mundial), 256 e 257 (moedas e nomes antigos), 261 a 263 (territórios dependentes), 264 (ilhas de outro país), 265 (países sem exército), 271 a 275 (países com costa em cada mar), 278 (cidades portuárias) e 279 (aeroportos internacionais), o conhecimento do modelo pode ser usado, registrado em DATA_SOURCES.md e marcado para revisão. Vale só para esses itens.
- 2026-12-16: itens 205 (bandeiras de províncias da China), 226 (data de independência) e licença das bandeiras de Hong Kong e Macau podem usar o conhecimento do modelo, registrados em DATA_SOURCES.md e marcados para revisão. Valem só para esses itens.
