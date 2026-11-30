# Jammo — prenotazioni tavoli e ordini asporto per pizzerie

Specifica di prodotto e mockup navigabile di un sistema che sostituisce il notes cartaceo delle prenotazioni. Generico e configurabile per qualunque pizzeria.

## Problema

Durante il servizio lo staff al banco interrompe il lavoro per rispondere al telefono e trascrivere prenotazioni e ordini d'asporto su un blocco cartaceo, poi appeso in cucina: copia unica, difficile da correggere. Il pizzaiolo ha le mani nell'impasto, quindi non può essere obbligato a usare uno schermo.

## Soluzione

Tre viste sullo stesso archivio. Al banco, uno schermo touch per inserire, modificare e cancellare prenotazioni e ordini mentre si è al telefono. In cucina, la stampa automatica delle comande. Per il cliente, una web app da link o QR code, senza installazione, con un assistente a passaggi guidati che mostra tavoli liberi o attesa stimata e conferma subito.

## Stack tecnico

Mockup ad alta fedeltà in un unico file HTML con CSS e JavaScript inline, zero dipendenze e nessun backend: si apre nel browser e mostra le tre viste. Specifica in Markdown. Stack di implementazione: [DA COMPLETARE].

## Sfida tecnica

Stimare l'attesa dell'asporto quando due code insistono sullo stesso forno. La regola incrocia le prenotazioni tavolo per fascia oraria con gli ordini già accettati, in ordine di arrivo, e la converte in minuti sui parametri del locale (3-4 pizze in parallelo, circa 150-180 secondi a pizza). La stima appare prima della conferma; un'attesa oltre l'orario di chiusura viene segnalata. Capienza reale della sala: [DA COMPLETARE].
