# Portfolio — Monica Lazzaro

Sito portfolio statico, pensato per il telefono, con le demo dei progetti da provare nel browser.

- `site/` — la pagina del portfolio (HTML, CSS e un piccolo script per il carosello)
- `vendor/<nome>/` — le demo già pronte da pubblicare. Il codice delle app è in repository **privati**: qui c'è solo il risultato compilato e compresso
- `scripts/build.sh` — ricostruisce le demo dai progetti nelle cartelle sorelle (se ci sono) aggiornando `vendor/`, poi assembla tutto in `dist/`
- `scripts/comprimi.cjs` — comprime JavaScript e CSS delle demo statiche (To-Do, Jammo, Humus Basket), così non si pubblica il sorgente leggibile
- `scripts/ottimizza_pip.py` — converte in WebP gli sfondi di Pip
- `scripts/concept_humus.py` — adatta la copia di Humus Basket a concept non ufficiale (banner, noindex, niente sezioni vuote)
- `case-studies/` — testi dei casi studio

## Aggiornare il sito

1. Su questo computer: `npm install` (una volta sola, installa lo strumento di compressione), poi `bash scripts/build.sh`.
   Ricostruisce le demo dagli ultimi file dei progetti e aggiorna `vendor/`.
2. Commit e push di `site/` e `vendor/`.
3. `.github/workflows/pubblica.yml` pubblica su GitHub Pages a ogni push su `main` (o a mano: **Actions → Pubblica portfolio → Run workflow**).

Su GitHub la build non legge i progetti: assembla solo `site/` e `vendor/`.

## In locale

```bash
bash scripts/build.sh
python3 -m http.server 8123 -d dist
```
