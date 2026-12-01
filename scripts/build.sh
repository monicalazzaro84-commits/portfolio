#!/usr/bin/env bash
# Assembla il portfolio pubblicabile in portfolio/dist:
#   /            -> sito portfolio (portfolio/site)
#   /demo/<nome> -> demo dei progetti, già pronte in portfolio/vendor/<nome>
#
# Il codice delle app è in repository privati: online si pubblicano solo le
# demo già compilate (e compresse) salvate in vendor/. Su questo computer, se
# le cartelle dei progetti ci sono, le demo vengono prima ricostruite e la
# copia in vendor/ aggiornata: poi va salvata con un commit.
#
# Uso: bash scripts/build.sh   (dalla cartella portfolio)
set -euo pipefail

PORTFOLIO="$(cd "$(dirname "$0")/.." && pwd)"
PROGETTI="$(cd "$PORTFOLIO/.." && pwd)"
VENDOR="$PORTFOLIO/vendor"
OUT="$PORTFOLIO/dist"

# Svuota vendor/<nome> e lo restituisce
nuova() { rm -rf "$VENDOR/$1"; mkdir -p "$VENDOR/$1"; echo "$VENDOR/$1"; }
comprimi() { node "$PORTFOLIO/scripts/comprimi.cjs" "$1"; }

# --- 1. Ricostruzione delle demo (solo dove i progetti sono presenti) ---
if [ -d "$PROGETTI/todo-app" ]; then
  echo "→ To-Do App (statica, compressa)"
  D=$(nuova todo-app)
  cp -r "$PROGETTI/todo-app/"{index.html,script.js,style.css,icons} "$D/"
  comprimi "$D"
fi

if [ -d "$PROGETTI/pizzerie" ]; then
  echo "→ Jammo (mockup a file unico, compresso)"
  D=$(nuova jammo)
  cp "$PROGETTI/pizzerie/mockup/index.html" "$D/index.html"
  comprimi "$D"
fi

if [ -d "$PROGETTI/eurostats" ]; then
  echo "→ EuroStats (build Vite, senza chiave API: usa i dati di riserva)"
  D=$(nuova eurostats)
  ( cd "$PROGETTI/eurostats" && env -u VITE_API_FOOTBALL_KEY npx vite build --base=./ --outDir "$D" --emptyOutDir >/dev/null )
fi

if [ -d "$PROGETTI/pip-il-pinguino" ]; then
  echo "→ Pip il Pinguino (build Vite + TypeScript)"
  D=$(nuova pip)
  ( cd "$PROGETTI/pip-il-pinguino" && npx tsc && npx vite build --outDir "$D" --emptyOutDir >/dev/null )
  python3 "$PORTFOLIO/scripts/ottimizza_pip.py" "$D"
fi

if [ -d "$PROGETTI/humus-card/frontend" ]; then
  echo "→ BasketPass (build React in modalità demo)"
  ( cd "$PROGETTI/humus-card/frontend" && npm run build:demo >/dev/null )
  D=$(nuova basketpass)
  cp -r "$PROGETTI/humus-card/frontend/build/." "$D/"
  rm -rf "$D/previews"   # pagine di prova interne, non servono alla demo
fi

if [ -d "$PROGETTI/ecommerce/client" ]; then
  echo "→ Bottega Nova (build Vite in modalità demo, senza server)"
  D=$(nuova bottega-nova)
  ( cd "$PROGETTI/ecommerce/client" && npm run build:demo >/dev/null )
  cp -r "$PROGETTI/ecommerce/client/dist-demo/." "$D/"
fi

if [ -d "$PROGETTI/humus-basket-sito" ]; then
  echo "→ Humus Basket (concept dimostrativo, compresso)"
  D=$(nuova humus-basket)
  ( cd "$PROGETTI/humus-basket-sito" && cp -r *.html assets robots.txt "$D/" )
  python3 -I "$PORTFOLIO/scripts/concept_humus.py" "$D"
  comprimi "$D"
fi

# Nessuna demo deve portarsi dietro le mappe del sorgente
find "$VENDOR" -name "*.map" -delete

# --- 2. Assemblaggio ---
rm -rf "$OUT"
mkdir -p "$OUT/demo"
cp -r "$PORTFOLIO/site/." "$OUT/"
for d in "$VENDOR"/*/; do
  nome=$(basename "$d")
  mkdir -p "$OUT/demo/$nome"
  cp -r "$d." "$OUT/demo/$nome/"
done
touch "$OUT/.nojekyll"
echo "✓ Portfolio pronto in $OUT ($(ls "$VENDOR" | wc -l) demo)"
