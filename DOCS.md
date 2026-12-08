# Guida a Vineria Notturna

Guida completa per modificare, personalizzare e pubblicare il sito.
Se stai solo cercando il comando per avviarlo: `bundle exec jekyll serve`.

> Questo documento non viene pubblicato sul sito: serve a chi mette mano al progetto su GitHub.
> I link con `#ancora` funzionano aprendo la guida su GitHub (o nel preview Markdown dell'editor).

---

## Panoramica

Il sito è costruito con **Jekyll** (generatore di siti statici, Ruby) e pubblicato su **GitHub Pages** tramite una **GitHub Action**. Non c'è database, non c'è backend: ogni modifica è un file di testo nel repository, e il sito viene ricostruito a ogni push.

Punti chiave:

- **Menu** e **contatti/orari** vivono in file **YAML** dentro `_data/`: si modificano senza toccare HTML.
- Gli **eventi** sono file Markdown dentro `_events/`, con una pagina dedicata generata automaticamente.
- La **mappa** usa Leaflet con tile OpenStreetMap (nessuna chiave API).
- Le **foto** sono WebP già ridimensionate in più misure, servite con `srcset`.
- L'**URL** e la `baseurl` vengono iniettati dalla CI: funziona sia come sito di progetto (`/vineria-demo/`) sia su un dominio personalizzato.

---

## Struttura del progetto

```text
.
├── _config.yml              # configurazione di Jekyll (titolo, plugin, collezioni, exclude)
├── Gemfile / Gemfile.lock   # dipendenze Ruby
├── index.html               # Home
├── menu.html                # Pagina Menu
├── eventi.html              # Elenco eventi (prossimi / passati)
├── contatti.html            # Contatti + mappa
├── privacy.md               # Informativa privacy (demo)
├── 404.html                 # Pagina di errore
├── robots.txt               # Direttive per i motori di ricerca
│
├── _data/
│   ├── site.yml             # contatti, indirizzo, coordinate, orari, social
│   ├── navigation.yml       # voci del menu di navigazione
│   └── menu/
│       ├── cocktails.yml    # menu cocktail
│       └── vini.yml         # menu vini
│
├── _events/                 # un file .md per evento
├── _includes/               # pezzi riutilizzabili (head, header, footer, card, mappa, immagini, schema)
│   └── icons/               # icone social in SVG (Instagram, WhatsApp)
├── _layouts/                # default.html e event.html
├── assets/
│   ├── css/main.css         # tutti gli stili (palette in :root)
│   ├── js/map.js            # inizializzazione della mappa
│   ├── lib/leaflet/         # Leaflet self-hosted
│   └── img/
│       ├── favicon.svg
│       └── photos/          # immagini WebP (+ varianti -480, -800, -1200, ...)
│
└── .github/workflows/pages.yml   # build + deploy su GitHub Pages
```

---

## Avvio locale

Requisiti: **Ruby 3.4+** e **Bundler**.

```bash
bundle install
bundle exec jekyll serve
```

Poi apri <http://localhost:4000>.

- Il server rigenera il sito a ogni salvataggio.
- Per una build "da produzione" (senza server): `bundle exec jekyll build`. L'output finisce in `_site/`.
- Non serve passare `--baseurl`: in locale l'URL è la radice.
- Su Windows i warning `LF will be replaced by CRLF` sono innocui.

> **Importante — UTF-8 senza BOM.** Tutti i file di testo devono essere salvati in **UTF-8 senza BOM**. Un BOM all'inizio di un file in `_events/` fa sì che Jekyll lo tratti come file statico: l'evento sparisce dal sito. Se usi un editor, imposta "UTF-8" (non "UTF-8 with BOM").

---

## Menu

I due file da modificare sono:

- `_data/menu/cocktails.yml` — cocktail
- `_data/menu/vini.yml` — vini

L'ordine in cui scrivi le voci è l'ordine in cui compaiono sul sito.

### Cocktail

```yaml
- category: "Signature"        # titolo della sezione
  note: "I nostri cocktail d'autore"   # opzionale, sottotitolo
  items:
    - name: "Negroni Sbagliato"
      description: "Campari, vermouth rosso, prosecco"
      price: 12                # numero, senza €
      tags: ["signature"]      # opzionale: pillole accanto al nome
    - name: "Americano"
      description: "Campari, vermouth rosso, soda"
      price: 9
```

Campi: `name` e `price` sono obbligatori; `description`, `tags` e `note` sono opzionali. Il simbolo `€` viene aggiunto dal template.

### Vini

```yaml
- section: "Rossi"
  items:
    - name: "Barolo"
      producer: "Cascina Notte"
      region: "Piemonte"
      grape: "Nebbiolo"
      vintage: 2018
      glass: 12                # prezzo al calice (opzionale)
      bottle: 58               # prezzo bottiglia (opzionale)
```

`producer`, `region`, `grape`, `vintage`, `glass` e `bottle` sono tutti opzionali: se mancano, la riga viene semplicemente omessa. Se togli sia `glass` sia `bottle`, la voce resta senza prezzi.

> I nomi di produttori e cantine attuali sono **fittizi**, scelti per la demo.

---

## Eventi

Ogni evento è un file `.md` dentro `_events/`. Il nome del file diventa l'URL: `_events/vinili-e-vino.md` → `/eventi/vinili-e-vino/`.

```yaml
---
layout: event
title: "Vinili & Vino"
date: 2026-12-18 19:30:00 +0100
price: "15 €"
summary: "Selezione musicale dal vivo e tre calici guidati."
image: /assets/img/photos/wine-shelves-1200.webp
sold_out: true
---

Qui va la descrizione lunga dell'evento, in Markdown.
```

| Campo | Obbligatorio | Note |
| --- | --- | --- |
| `layout` | sì | Sempre `event`. |
| `title` | sì | Titolo mostrato. |
| `date` | sì | Data e ora con fuso (`+0100` inverno, `+0200` estate). |
| `summary` | no | Breve riga mostrata nelle card. |
| `price` | no | Testo libero, es. `"15 €"` o `"Ingresso libero"`. |
| `image` | no | Percorso alla versione **`-1200.webp`** (vedi sotto). |
| `sold_out` | no | Se `true`, mostra "Sold out" e nasconde il pulsante di prenotazione. |

Regole utili:

- **`future: true`** è già attivo in `_config.yml`: senza di esso Jekyll non pubblicherebbe gli eventi con data futura.
- La pagina **Eventi** divide automaticamente **Prossimi** e **Passati** in base alla data di build.
- La **Home** mostra i prossimi 3 eventi.
- Per eliminare un evento, cancella il file. Per aggiungerne uno, copia un file esistente e cambia nome e front matter.
- L'immagine indicata in `image` deve esistere come `nome-1200.webp` in `assets/img/photos/`: da quel nome il template ricava le varianti più piccole.

---

## Contatti, orari e mappa

Tutto quello che riguarda l'attività sta in **`_data/site.yml`**. Non serve toccare le pagine.

```yaml
brand:
  short: "VN"                    # sigla nel logo

contact:
  phone: "+39 02 1234 5678"      # come viene mostrato
  phone_link: "+390212345678"    # per il link tel:
  whatsapp: "393331234567"       # solo cifre, con prefisso, senza +
  whatsapp_message: "Ciao! Vorrei informazioni o prenotare un tavolo."
  email: "ciao@vineria-notturna.it"
  address:
    street: "Via Fittizia 12"
    zip: "20121"
    city: "Milano"
    province: "MI"
    country: "Italia"
    maps_query: "Via Fittizia 12, 20121 Milano"   # usato per il link a Google Maps
  geo:
    lat: 45.4722
    lng: 9.1881

hours:
  - day: "Lunedì"
    time: "Chiuso"
  - day: "Martedì – Giovedì"
    time: "18:00 – 01:00"
    schema_days: ["Tuesday", "Wednesday", "Thursday"]
    opens: "18:00"
    closes: "01:00"
```

- **WhatsApp**: solo cifre, prefisso internazionale, **senza `+`**. Il messaggio precompilato è `whatsapp_message` e viene usato sia dall'icona nell'header sia dalla pagina Contatti.
- **Icone header**: Instagram e WhatsApp nell'header leggono `socials.instagram` e `contact.whatsapp`; se un valore manca, l'icona corrispondente non viene mostrata. Gli SVG stanno in `_includes/icons/` (`instagram.svg`, `whatsapp.svg`) e vengono inclusi da `_includes/header.html` con `{% raw %}{% include icons/instagram.svg %}{% endraw %}`. Provengono da [Simple Icons](https://simpleicons.org/) (licenza CC0); i loghi restano marchi dei rispettivi proprietari.
- **Telefono**: `phone` è il testo visibile, `phone_link` è il valore tecnico per `tel:`.
- **Orari**: `day` e `time` sono il testo mostrato. `schema_days` (in inglese), `opens` e `closes` servono solo ai dati strutturati SEO: se cambi gli orari, aggiorna **entrambi**.
- **Mappa**: le coordinate `geo.lat` / `geo.lng` sono usate da Leaflet e dal link "Apri la mappa su OpenStreetMap".

La mappa viene caricata **solo** nelle pagine con `map: true` nel front matter (oggi `contatti.html`). Leaflet è self-hosted in `assets/lib/leaflet/`; le tile sono OpenStreetMap, schiarite/scurite via CSS in `main.css` (`.map .leaflet-tile-pane`).

> Le tile gratuite di OpenStreetMap vanno bene per una demo a basso traffico. Per un sito reale e trafficato usa un provider di tile dedicato (MapTiler, Stadia, Thunderforest…) e aggiorna l'URL del layer in `assets/js/map.js`.

---

## Foto

Le immagini stanno in `assets/img/photos/` e sono **WebP** in più misure, per esempio:

```text
cocktail-negroni-240.webp
cocktail-negroni-480.webp
cocktail-negroni-800.webp
cocktail-negroni-1200.webp
```

Il template `_includes/picture.html` costruisce `srcset` e `sizes` a partire dal nome base:

```liquid
{% include picture.html
   src="/assets/img/photos/cocktail-negroni"
   alt="Negroni con ghiaccio e scorza d'arancia"
   sizes="(max-width: 40rem) 100vw, 30vw"
   loading="lazy" %}
```

Parametri: `src` (percorso **senza** `-480` né estensione), `alt` (testo alternativo), `widths` (default `480,800,1200`), `sizes`, `loading`, `priority`, `class`. Le proporzioni predefinite sono 16:9 (`width`/`height` = 1376/768): se carichi un'immagine con rapporto diverso, passa `width` e `height` corretti.

Per sostituire una foto:

1. Prepara l'immagine (consigliato ~1600px di lato massimo).
2. Esportala in WebP a 480, 800 e 1200 px di larghezza, con lo stesso nome base.
3. Metti i file in `assets/img/photos/` e aggiorna `alt` dove serve.

Puoi usare [Squoosh](https://squoosh.app/) (gratuito, nel browser): carichi la foto, scegli WebP, ridimensioni ed esporti per ogni larghezza. La Home usa anche `hero-interior` nelle misure 640/960/1280/1376.

---

## Colori, font e layout

Tutta la palette è in cima a `assets/css/main.css`, nel blocco `:root`:

```css
:root {
  --bg: #15100f;        /* sfondo */
  --surface: #1e1715;   /* card */
  --ink: #f4ece0;       /* testo */
  --muted: #b7a996;     /* testo secondario */
  --accent: #c9a15a;    /* oro */
  --accent-soft: #dcb877;
  --oxblood: #7a2531;
  --line: #302622;      /* bordi */
}
```

Cambiando questi valori cambia l'intero sito. Per tornare a un tema chiaro basta sostituire i token e `color-scheme: dark` con `color-scheme: light`.

Altri parametri utili nello stesso file: `--container` (larghezza massima), `--gutter` (margini laterali), `--radius`, `--measure` (larghezza di lettura dei testi).

Font: il CSS usa stack con fallback di sistema (`Fraunces` → serif, `Inter` → sans). **Non** viene caricato alcun font web: il sito resta veloce. Se vuoi usare davvero Fraunces/Inter, aggiungi un `<link>` a Google Fonts in `_includes/head.html` oppure ospita i file in `assets/fonts/`.

---

## Pagine e testi

Le pagine sono file nella radice:

- `index.html` — Home (hero, filosofia, galleria, info, eventi, CTA)
- `menu.html` — Menu (include i due renderer da `_includes/menu/`)
- `eventi.html` — elenco eventi
- `contatti.html` — contatti + mappa
- `privacy.md` — informativa demo
- `404.html` — pagina di errore

Ogni pagina inizia con un front matter:

```yaml
---
layout: default
title: "Menu"
description: "Descrizione per i motori di ricerca."
---
```

`title` e `description` alimentano `<title>`, i meta tag e i dati strutturati.

Il menu di navigazione sta in `_data/navigation.yml`:

```yaml
- title: "Home"
  url: "/"
- title: "Menu"
  url: "/menu/"
```

Per aggiungere una pagina: crea `nomepagina.html` con il front matter qui sopra, poi aggiungi una voce in `_data/navigation.yml`.

---

## SEO e dati strutturati

- `_includes/head.html` contiene `{% seo %}` (plugin `jekyll-seo-tag`): genera titolo, description, canonical, Open Graph e Twitter Card.
- **Immagine social predefinita**: `_config.yml` → `defaults.values.image` (oggi `hero-interior-1280.webp`). Le pagine evento la sovrascrivono con la propria `image`.
- **Dati strutturati `BarOrPub`**: generati da `_includes/schema.html` a partire da `site.yml` (nome, indirizzo, telefono, email, coordinate, orari, social). Se cambi i dati dell'attività, si aggiornano da soli.
- **Sitemap**: `jekyll-sitemap` crea `/sitemap.xml`.
- **robots.txt**: punta alla sitemap.
- **404**: ha `noindex` e non entra nella sitemap.
- In locale il canonical/OG appare relativo (`/…`) perché `url` è vuoto: in produzione la CI lo rende assoluto.

Per controllare i risultati: [Rich Results Test](https://search.google.com/test/rich-results) e [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).

---

## Pubblicazione su GitHub Pages

Il deploy avviene con `.github/workflows/pages.yml` a ogni push su **`main`** (o manualmente da **Actions → Deploy Jekyll site → Run workflow**).

### Prima volta

1. Il repository deve essere **pubblico** (GitHub Pages gratuito).
2. Porta il branch su `main` e fai push:
   ```bash
   git branch -M main
   git push -u origin main
   ```
3. Su GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Attendi la fine dell'Action. Il sito sarà su `https://<utente>.github.io/vineria-demo/`.

La Action usa `actions/configure-pages` per ricavare `url` e `baseurl` corretti, quindi non devi scrivere a mano il tuo username da nessuna parte.

### Dominio personalizzato

1. **Settings → Pages → Custom domain**, inserisci il dominio e segui le istruzioni DNS.
2. La Action continua a iniettare l'origine corretta: link, immagini e sitemap si adattano da soli.

### Sito di progetto vs sito utente

- **Sito di progetto** (questo caso): `https://<utente>.github.io/vineria-demo/` — la `baseurl` è `/vineria-demo`.
- **Sito utente**: repository `https://github.com/<utente>/<utente>.github.io` — la `baseurl` è vuota.

---

## Errori comuni

**Un evento non compare / la pagina non viene generata**
- Data futura? `future: true` deve essere presente in `_config.yml`.
- Il file ha un **BOM** all'inizio? Salvalo in UTF-8 senza BOM.
- Il front matter è delimitato da `---` in apertura e chiusura?

**Le modifiche non si vedono**
- Il server locale rigenera da solo: controlla il terminale per errori.
- Sul sito pubblicato: aspetta la fine dell'Action e fai un hard refresh (Ctrl+F5).

**Immagini rotte**
- Il nome in `src` deve corrispondere al file **senza** suffisso (`nome`, non `nome-800.webp`).
- Le varianti (`-480`, `-800`, `-1200`) devono esistere tutte.
- Per gli eventi, `image:` deve puntare al file **`-1200.webp`**.

**La mappa non carica**
- Serve connessione: le tile arrivano da OpenStreetMap.
- Se il provider limita le richieste, passa a un servizio di tile dedicato.

**Il menu non si aggiorna**
- Controlla l'indentazione YAML (due spazi, niente tab).
- Le virgolette servono se il testo contiene `:` o `#`.

---

## Checklist prima di mostrare al cliente

- [ ] Sostituire nome e sigla (`brand.short`) in `_data/site.yml` e il titolo in `_config.yml`
- [ ] Aggiornare telefono, WhatsApp, email, indirizzo e `maps_query`
- [ ] Aggiornare `geo.lat` / `geo.lng` (prova la mappa)
- [ ] Aggiornare gli orari (testo **e** `schema_days`/`opens`/`closes`)
- [ ] Sostituire menu, eventi e foto demo con contenuti reali
- [ ] Aggiornare Instagram/Facebook in `site.yml`
- [ ] Rileggere la pagina Privacy (e rimuovere il disclaimer "demo" se il sito diventa reale)
- [ ] Controllare i link WhatsApp / telefono / email
- [ ] Provare il sito su telefono (menu, mappa, pulsanti)
- [ ] Pubblicare e verificare l'URL finale

---

## Licenza

Il codice è distribuito con licenza **MIT** (vedi [`LICENSE`](LICENSE)).

Nome, contatti, indirizzo e immagini sono **contenuti dimostrativi**: la licenza riguarda il codice, non un'identità di marca reale. Sostituiscili prima di utilizzare il sito per un'attività vera.

Le icone social in `_includes/icons/` provengono da **Simple Icons** e sono distribuite con licenza **CC0 1.0**; i marchi Instagram e WhatsApp appartengono ai rispettivi proprietari.
