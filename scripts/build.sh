#!/usr/bin/env bash
# Assembla il portfolio pubblicabile in portfolio/dist:
#   /            -> sito portfolio (portfolio/site)
#   /demo/<nome> -> demo statiche dei progetti del Gruppo A
# Uso: bash scripts/build.sh   (dalla cartella portfolio)
set -euo pipefail

PORTFOLIO="$(cd "$(dirname "$0")/.." && pwd)"
PROGETTI="$(cd "$PORTFOLIO/.." && pwd)"
OUT="$PORTFOLIO/dist"

rm -rf "$OUT"
mkdir -p "$OUT/demo"
cp -r "$PORTFOLIO/site/." "$OUT/"

echo "→ To-Do App (statica)"
mkdir -p "$OUT/demo/todo-app"
cp -r "$PROGETTI/todo-app/"{index.html,script.js,style.css,icons} "$OUT/demo/todo-app/"

echo "→ Jammo (mockup a file unico)"
mkdir -p "$OUT/demo/jammo"
cp "$PROGETTI/pizzerie/mockup/index.html" "$OUT/demo/jammo/index.html"

echo "→ EuroStats (build Vite, senza chiave API: usa i dati di riserva)"
( cd "$PROGETTI/eurostats" && env -u VITE_API_FOOTBALL_KEY npx vite build --base=./ --outDir "$OUT/demo/eurostats" --emptyOutDir >/dev/null )

echo "→ Pip il Pinguino (build Vite + TypeScript)"
( cd "$PROGETTI/pip-il-pinguino" && npx tsc && npx vite build --outDir "$OUT/demo/pip" --emptyOutDir >/dev/null )
python3 "$PORTFOLIO/scripts/ottimizza_pip.py" "$OUT/demo/pip"

echo "→ BasketPass (demo già compilata: il codice resta nel repository privato)"
# Il codice di BasketPass non è pubblico. Se il progetto è su questo computer,
# la demo viene ricompilata e la copia in vendor/basketpass aggiornata (da
# salvare in un commit); altrimenti, come su GitHub, si usa quella copia.
if [ -d "$PROGETTI/humus-card/frontend" ]; then
  ( cd "$PROGETTI/humus-card/frontend" && npm run build:demo >/dev/null )
  rm -rf "$PORTFOLIO/vendor/basketpass"
  mkdir -p "$PORTFOLIO/vendor/basketpass"
  cp -r "$PROGETTI/humus-card/frontend/build/." "$PORTFOLIO/vendor/basketpass/"
  rm -rf "$PORTFOLIO/vendor/basketpass/previews"   # pagine di prova interne, non servono alla demo
fi
mkdir -p "$OUT/demo/basketpass"
cp -r "$PORTFOLIO/vendor/basketpass/." "$OUT/demo/basketpass/"

echo "→ Humus Basket (copia + adattamento a concept dimostrativo)"
mkdir -p "$OUT/demo/humus-basket"
( cd "$PROGETTI/humus-basket-sito" && cp -r *.html assets robots.txt "$OUT/demo/humus-basket/" )
python3 -I "$PORTFOLIO/scripts/concept_humus.py" "$OUT/demo/humus-basket"

touch "$OUT/.nojekyll"
echo "✓ Portfolio pronto in $OUT"
