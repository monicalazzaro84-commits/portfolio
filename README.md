# Portfolio — Monica Lazzaro

Sito portfolio statico, pensato per il telefono, con le demo dei progetti da provare nel browser.

- `site/` — la pagina del portfolio (HTML, CSS e un piccolo script per il carosello)
- `vendor/basketpass/` — la demo di BasketPass già compilata: il codice dell'app è in un repository privato, qui c'è solo il risultato da pubblicare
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
Eccezione: **BasketPass**. Il suo codice è privato, quindi online si usa la copia in `vendor/basketpass`. Per aggiornarla: lancia `bash scripts/build.sh` su questo computer (ricompila la demo e aggiorna la copia), poi fai commit e push di `vendor/`.

## In locale

```bash
bash scripts/build.sh
python3 -m http.server 8123 -d dist
```
