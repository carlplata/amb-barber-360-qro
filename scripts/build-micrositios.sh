#!/usr/bin/env bash
# Copia los micrositios de alumnos (PHP) a la carpeta de salida: <salida>/<micrositio>/
# Cada micrositio = archivos comunes (micrositios/_comun) + los suyos (config, videos, estilos).
set -euo pipefail
OUT="${1:-dist}"
for dir in micrositios/*/; do
  name="$(basename "$dir")"
  [ "$name" = "_comun" ] && continue
  mkdir -p "$OUT/$name"
  cp micrositios/_comun/index.php micrositios/_comun/app.js micrositios/_comun/.htaccess "$OUT/$name/"
  cp "$dir"config.php "$dir"videos.php "$dir"styles.css "$dir"tokens.css "$dir"base.css "$OUT/$name/"
  echo "micrositio: /$name"
done
