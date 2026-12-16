# ECOINFISSI · sito ecoinfissitalia.it

Sito vetrina statico (solo HTML, CSS e un piccolo script), senza WordPress e senza programmi da installare.

## Cosa c'è dentro
- `index.html` e una cartella per ogni pagina (`infissi-pvc/`, `infissi-alluminio/`, `infissi-minimali/`, `porte-blindate/`, `porte-interne/`, `oscuranti/`, `zanzariere/`, `posa-in-opera/`, `realizzazioni/`, `efficienza-energetica/`, `contatti/`)
- `media/` foto e video dei lavori (già ritagliati e alleggeriti)
- `fonts/` font Inter e Manrope ospitati qui (nessun collegamento a Google Fonts)
- `assets/site.css` e `assets/site.js` menu del telefono e modulo contatti
- `404.html`, `robots.txt`, `sitemap.xml`, `llms.txt` (scheda per le IA), `_headers` (cache)

## Pubblicazione (Cloudflare Pages)
- Framework: nessuno
- Comando di build: vuoto
- Cartella di output: `/`

Ogni modifica che entra nel ramo `main` viene pubblicata da sola.

## Da completare prima del lancio
- Privacy e cookie policy
- Indirizzi definitivi dei preventivatori quando il dominio passa a Cloudflare (oggi *.pages.dev)
- Reindirizzamenti dai vecchi indirizzi del sito (`_redirects`)
- Modulo contatti: oggi apre l'app email con la richiesta già scritta; si può collegare a un invio automatico
