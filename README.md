# ECOINFISSI · sito www.ecoinfissisrl.it

Sito vetrina statico (solo HTML, CSS e un piccolo script), senza WordPress e senza programmi da installare.

## Cosa c'è dentro
- `index.html` e una cartella per ogni pagina (`infissi-pvc/`, `infissi-alluminio/`, `infissi-minimali/`, `porte-blindate/`, `porte-interne/`, `oscuranti/`, `zanzariere/`, `posa-in-opera/`, `realizzazioni/`, `efficienza-energetica/`, `consigli/` con i sei articoli, `contatti/`)
- `media/` foto e video dei lavori (già ritagliati e alleggeriti); di ogni foto usata nelle pagine ci sono anche le copie `-480`, `-800` e `-1280` in WebP, così il telefono scarica solo quella che gli serve
- `fonts/` font Inter e Manrope ospitati qui (nessun collegamento a Google Fonts)
- `assets/site.css` e `assets/site.js` menu del telefono e modulo contatti
- `404.html`, `robots.txt`, `sitemap.xml`, `llms.txt` (scheda per le IA), `_headers` (cache)

## Pubblicazione (Cloudflare Pages)
- Framework: nessuno
- Comando di build: vuoto
- Cartella di output: `/`

Ogni modifica che entra nel ramo `main` viene pubblicata da sola.

## Da completare
- Indirizzi definitivi dei preventivatori sotto il dominio nuovo (oggi *.pages.dev)
- Zone servite: le pagine dei paesi sono pronte nella bozza, si mettono quando i paesi sono confermati

## Modulo contatti
Prepara il messaggio e apre WhatsApp oppure l'app email: sul sito non resta salvato niente.
