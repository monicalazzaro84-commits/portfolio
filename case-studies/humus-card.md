# Humus Card — tessera fedeltà digitale per i tifosi

App che trasforma la presenza alle partite in punti, ingressi gratuiti e premi degli sponsor.

## Problema

Un club vuole premiare chi segue la squadra dal vivo, ma la presenza al palazzetto non lascia traccia utilizzabile: senza un registro degli ingressi non si riconoscono ingressi gratuiti né vantaggi dagli sponsor, e il locale convenzionato non sa chi ha diritto allo sconto. Prassi precedente: [DA COMPLETARE]

## Soluzione

Il tifoso si registra e riceve un QR personale che lo staff scansiona all'ingresso: l'app conta le presenze, al quinto sblocca un ingresso gratuito e alimenta due contatori, collegati ad altrettanti cataloghi premi riservati ai tesserati. Il premio riscattato diventa un codice monouso che il referente dello sponsor verifica e conferma dalla propria area. Completano l'app calendario partite e promemoria con notifica push.

## Stack tecnico

React 18 con React Router, axios, Tailwind, jsQR e qrcode.react; Node.js con Express 4, Sequelize e SQLite; JWT e bcryptjs; node-cron, Nodemailer, web-push; PWA; Docker Compose. Test automatici su autenticazione, utenti e partite.

## Sfida tecnica

I punti nascono da una scansione fatta in loco, ma i controlli stavano solo nell'interfaccia: le rotte di scansione e generazione del QR erano pubbliche, così chi conosceva l'id numerico di un tifoso, progressivo, poteva assegnargli punti da casa. Soluzione: token obbligatorio su entrambe, ruolo staff/admin verificato lato server, QR generabile solo dal proprietario o da un admin, rotta duplicata rimossa e avvio bloccato se manca la chiave JWT.
