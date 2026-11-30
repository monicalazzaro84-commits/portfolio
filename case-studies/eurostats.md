# EuroStats — dashboard statistica per i cinque principali campionati europei

Applicazione web che affianca le classifiche ufficiali a un archivio partite personale, con confronti grafici e stima dei risultati.

## Problema

Chi analizza le partite dei cinque campionati lavora su fonti separate: la classifica su un sito, le medie di campionato su un altro, le partite osservate di persona su un foglio di calcolo. Manca uno strumento che confronti i dati raccolti dall'utente con i valori di riferimento del campionato.

## Soluzione

Un'unica pagina con quattro sezioni: cruscotto di sintesi, archivio delle partite inserite dall'utente, previsione di un incontro e tabella squadre. Scelto il campionato si vede la classifica aggiornata; le partite registrate restano disponibili al riavvio, senza account né installazione. I grafici confrontano le percentuali dell'archivio personale con le medie del campionato; la previsione stima gol attesi e probabilità di vittoria, pareggio e sconfitta per una coppia di squadre.

## Stack tecnico

React 18, Vite 5, Recharts, JavaScript ES modules. Classifiche da API-Football (endpoint `standings`, chiave in variabile d'ambiente). Persistenza dell'archivio in `localStorage`. Nessun backend.

## Sfida tecnica

Sostituire i dati di squadra scritti nel codice con la classifica live senza rompere l'applicazione funzionante. Soluzione: moduli separati per la chiamata e per la normalizzazione della risposta, caricamento su richiesta per campionato con i risultati in cache nello stato, fallback automatico al dataset locale in caso di errore e annullamento della richiesta al cambio campionato. Integrazione svolta in quattro commit incrementali, ciascuno verificabile da solo.
