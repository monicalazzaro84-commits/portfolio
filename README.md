# Portfolio — Monica Lazzaro

Sito portfolio statico, pensato per il telefono, con le demo dei progetti da provare nel browser.

- `site/` — la pagina del portfolio (HTML + CSS, nessuna dipendenza) e le anteprime in `site/img/`
- `scripts/build.sh` — assembla in `dist/` il sito e le demo (`/demo/pip`, `/demo/jammo`, `/demo/eurostats`, `/demo/humus-basket`, `/demo/todo-app`) prendendo i progetti dalle cartelle sorelle
- `scripts/concept_humus.py` — adatta la copia di Humus Basket a concept non ufficiale (banner, noindex, niente sezioni vuote)
- `scripts/screenshots.cjs` — rifà le anteprime a larghezza telefono e segnala errori in console
- `case-studies/` — testi dei casi studio

## Pubblicazione

`.github/workflows/pubblica.yml` ricostruisce e pubblica su GitHub Pages:

- a ogni push su `main` di questo repo;
- ogni notte alle 3 (UTC), così entrano anche i push fatti sui repo dei singoli progetti;
- a mano: scheda **Actions → Pubblica portfolio → Run workflow**, oppure `gh workflow run pubblica.yml -R monicalazzaro84-commits/portfolio`.

La build online usa l'ultimo commit di ogni progetto: le modifiche non salvate in commit restano solo in locale.

## In locale

```bash
bash scripts/build.sh
python3 -m http.server 8123 -d dist
```
