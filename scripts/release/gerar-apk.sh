#!/usr/bin/env bash
# Gera o APK assinado em ../Seterra-APK e apaga os antigos. Uso: npm run apk
# Precisa das variáveis de ambiente (nunca gravar senhas no projeto):
#   JAVA_HOME, ANDROID_HOME, GRADLE (caminho do gradle), SETERRA_KEYSTORE, SETERRA_STORE_PASS, SETERRA_KEY_PASS
set -euo pipefail
cd "$(dirname "$0")/../.."
: "${GRADLE:?}" "${SETERRA_STORE_PASS:?}" "${SETERRA_KEY_PASS:?}"
versao=$(node -p "require('./package.json').version")
# O OneDrive marca as pastas da montagem como somente leitura, e o Gradle não consegue trocá-las.
if command -v attrib >/dev/null && [ -d android/app/build ]; then attrib -R "$(cygpath -w "$PWD/android/app/build")\\*" //S //D; fi
(cd android && "$GRADLE" assembleRelease -q)
mkdir -p ../Seterra-APK
cp android/app/build/outputs/apk/release/app-release.apk "../Seterra-APK/PeTerra-$versao.apk"
find ../Seterra-APK -maxdepth 1 -name 'PeTerra-*.apk' ! -name "PeTerra-$versao.apk" -delete
ls ../Seterra-APK
