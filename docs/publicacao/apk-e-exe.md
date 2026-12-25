# Gerar APK e exe

A cada 10 rodadas (próxima: 450), ou quando o usuário pedir.

1. Suba a versão (`npm run versao -- X.Y.Z`), rode o check e salve.
2. `npm run apk`, com as variáveis descritas em `scripts/release/gerar-apk.sh`. As senhas ficam fora do projeto e nunca aparecem na conversa nem em arquivo daqui. Sai em `../Seterra-APK/`.
3. `npm run dist`. Sai em `release/PeTerra-X.Y.Z-portable.exe`.
4. Confira o APK: versão com `aapt2 dump badging` e certificado com `apksigner verify --print-certs`, igual ao de `public/.well-known/assetlinks.json`.
5. Confira o exe: `node ferramentas/abre-exe.mjs` e olhe a foto. Nenhum processo PeTerra pode sobrar.
6. Copie os dois para a pasta "PeTerra - exe e apk", na Área de Trabalho, e tire de lá só os da versão anterior.
7. Mande o APK na conversa. O exe passa de 30 MB e não vai: aponte a pasta.

`npm run dist | tail` esconde falha: confira se o arquivo da versão nova existe.
