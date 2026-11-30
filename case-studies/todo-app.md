# To-Do App — dalla lista locale all'app con account e sincronizzazione

Gestore di attività in due tappe: una versione senza dipendenze che si apre da file, e una full-stack con account, dati sul server e scomposizione assistita.

## Problema

Le liste di attività da browser conservano tutto sul singolo dispositivo: cambiando computer o telefono i dati non seguono l'utente, mancano promemoria e andamento nel tempo. Un obiettivo generico ("organizzare una festa") resta poi fermo finché non viene spezzato in passi concreti.

## Soluzione

La prima versione è una pagina che si apre con un doppio clic: attività con scadenza, priorità e categoria, ricerca, filtri, riordino, esportazione CSV, dati nel browser. La seconda aggiunge account personali, dati sul server visibili solo al proprietario, sincronizzazione tra dispositivi, uso offline, promemoria email e una dashboard sull'andamento. Un riquadro facoltativo trasforma un obiettivo descritto a parole in 3-8 sottoattività proposte, che l'utente sceglie prima del salvataggio.

## Stack tecnico

Versione base: HTML, CSS, JavaScript ES6, `localStorage`, zero dipendenze. Full-stack: React 19 con Vite, React Router, Recharts, Socket.IO; Node.js con Express 5, Mongoose e MongoDB in Docker; JWT e bcrypt; node-cron e Nodemailer; vite-plugin-pwa per l'offline; SDK Anthropic per la scomposizione.

## Sfida tecnica

Impedire che due richieste contemporanee sforassero la quota mensile di scomposizioni. Il credito è prenotato prima della chiamata al modello, con un aggiornamento atomico che incrementa il contatore solo se è sotto il limite, e restituito se non esce nulla di utilizzabile: un errore del servizio non costa credito all'utente.
