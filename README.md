# Vineria Notturna

Sito dimostrativo (**demo**) per un wine bar di Milano, realizzato con **Jekyll** e pubblicato su **GitHub Pages**.

> ⚠️ **Demo:** nome, contatti, indirizzo, social e foto sono fittizi. Sostituiscili prima di usarlo per un'attività reale.

**Anteprima:** `https://<utente>.github.io/vineria-demo/`

## Cosa include

- **Menu** gestito da file YAML (cocktail e vini), senza toccare l'HTML
- **Eventi** con pagina dedicata e divisione automatica prossimi/passati
- **Contatti** con WhatsApp, telefono, email, orari e mappa OpenStreetMap
- **Mobile-first**, immagini WebP responsive e lazy loading
- **SEO** pronto: meta tag, Open Graph, dati strutturati `BarOrPub`, sitemap

## Avvio locale

Requisiti: Ruby 3.4+, Bundler.

```bash
bundle install
bundle exec jekyll serve
```

Apri <http://localhost:4000>.

## Dove modificare cosa

| Cosa vuoi cambiare | File |
| --- | --- |
| Cocktail | [`_data/menu/cocktails.yml`](_data/menu/cocktails.yml) |
| Vini | [`_data/menu/vini.yml`](_data/menu/vini.yml) |
| Eventi | [`_events/`](_events) |
| Contatti, orari, mappa, social | [`_data/site.yml`](_data/site.yml) |
| Voci del menu di navigazione | [`_data/navigation.yml`](_data/navigation.yml) |
| Foto | [`assets/img/photos/`](assets/img/photos) |
| Colori e font | [`assets/css/main.css`](assets/css/main.css) (`:root`) |
| Testi delle pagine | [`index.html`](index.html), [`menu.html`](menu.html), [`eventi.html`](eventi.html), [`contatti.html`](contatti.html) |

La guida completa, passo per passo, è in **[GUIDA.md](GUIDA.md)**:

- [Modificare il menu](GUIDA.md#menu) · [Eventi](GUIDA.md#eventi) · [Contatti e mappa](GUIDA.md#contatti-orari-e-mappa) · [Foto](GUIDA.md#foto)
- [Colori e font](GUIDA.md#colori-font-e-layout) · [Pagine e testi](GUIDA.md#pagine-e-testi) · [SEO](GUIDA.md#seo-e-dati-strutturati)
- [Pubblicare su GitHub Pages](GUIDA.md#pubblicazione-su-github-pages) · [Errori comuni](GUIDA.md#errori-comuni) · [Checklist pre-cliente](GUIDA.md#checklist-prima-di-mostrare-al-cliente)

## Pubblicazione (in breve)

1. Il repository deve essere **pubblico**.
2. Rinomina il branch in `main` e fai push: la GitHub Action compila e pubblica da sola.
3. Su GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Dettagli e dominio personalizzato in [GUIDA.md → Pubblicazione](GUIDA.md#pubblicazione-su-github-pages).

## Licenza

Codice distribuito con licenza **MIT** — vedi [`LICENSE`](LICENSE).

Nome, dati di contatto e immagini sono **contenuti dimostrativi**: la licenza copre il codice, non un'identità di marca reale.
