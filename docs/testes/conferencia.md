# Conferir antes de concluir

```powershell
npm run check
```
Roda lint, testes, validação de países e cidades e o build. É o mesmo do GitHub.

Mais rápido, em duas etapas (Git Bash):
```bash
export NODE_OPTIONS=--max-old-space-size=4096
npm run lint & npm run build & wait
(npm run validate:world; npm run validate:cities) & npm run test -- --maxWorkers=2; wait
```
- Só salve com todos os códigos de saída em 0. `| tail` esconde a falha.
- Saída 134 ou "Worker exited unexpectedly" é falta de memória: feche os navegadores de teste e use `--maxWorkers=1`.
- Defeito corrigido ganha um teste que falha sem a correção.
- Depois do check, **olhe a tela**: veja [robos.md](robos.md). Os testes não veem corte nem botão coberto.
