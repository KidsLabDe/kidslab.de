# CLAUDE.md

## Project Overview

KidsLab.de Website – gebaut mit **Hugo** und dem **Hextra** Theme.

## Preferences

- **Bilder immer mit SEO-freundlichen Dateinamen** benennen: Kleinbuchstaben, Bindestriche, beschreibende Keywords. Beispiel: `lego-spike-prime-kinder-roboter-bauen-kurs.jpg` statt `DSC_5530.jpg`
- HEIC/AVIF Bilder vor dem Einbinden nach JPG konvertieren
- Content auf Deutsch schreiben

## Development

```bash
# Install dependencies
npm install
git submodule update --init themes/hextra

# Start dev server
hugo server -D -F

# Build
hugo --minify
```

### Deployment

- Hugo-Version ist in `.github/workflows/deploy.yml` fest gepinnt (aktuell 0.171.0, Hextra-Theme Stand Nov. 2026). Vor einem Update lokal mit der neuen Version bauen; Theme-Overrides (`layouts/_partials/sidebar.html`, `layouts/_partials/shortcodes/card.html`, `layouts/docs/single.html`) bei Theme-Updates mit der neuen Theme-Datei abgleichen.

- **Production:** https://kidslab.de (auto-deploy via GitHub Action bei Push auf `main`)
- GitHub Action: `.github/workflows/deploy.yml`
- Docker: Multi-stage Build (hugomods/hugo → nginx:alpine), Image auf GHCR
- Server: Deploy-User `deploy-kidslabde`, Ziel `/opt/kidslab`, Traefik-Reverse-Proxy

### Custom Shortcodes (layouts/shortcodes/)

- `gallery` – Bildergalerie mit Hugo Image Processing (Resize auf 800px WebP, 1600px für Lightbox). Params: `cols` (default 3), `maxwidth` (default 800). Setzt `hasImageZoom` für Hextra medium-zoom.
- `slider` – Auto-rotierender Bildslider (1200px WebP). Params: `height` (default 500px), `interval` (default 5000ms).
- `github-repo` – GitHub Repository als Card. Params: `repo` (z.B. "KidsLabDe/RepoName"), `text`.
- `workshop-termine` – Termine, Preis und Anmelde-Button eines MentiPlanner-Workshops (liest Front Matter, wird vom Sync eingefügt). Param `workshop="<ordner>"` bindet die Termine eines Workshops aus `kurse/workshops` auf einer anderen Seite ein (z.B. HackerWerkstatt, MinniMaker).
- `workshop-liste` – Cards aller Workshops aus `kurse/workshops`. Params: `archiv="true"` für vergangene, `cols`.
- `newsletter` – rocketEM-Anmeldeformular (iframe von news.kidslab.de). Params: `title`, `text`, `kategorie` (setzt das unsichtbare rocketEM-Feld `kategorie`, z.B. `minecraft`; neue Werte vorher im rocketEM-Formular-Builder erlauben).
- `button`, `cta`, `video`, `scratch-embed`, `download` – weitere Shortcodes
- `mehr-wissen` + `bereich` – Aufklapp-Chips: Hauptinfos (für wen, wann, Preis, Anmeldung) bleiben sichtbar, Vertiefendes (Ablauf, Finanzierung, FAQ, Technik) kommt in Bereiche. `{{</* mehr-wissen title="Mehr wissen" */>}}{{</* bereich title="FAQ" emoji="❓" farbe="blau" */>}}Markdown{{</* /bereich */>}}{{</* /mehr-wissen */>}}`. Farben: orange, teal, lila, coral, blau, gelb, rot. Skript: `assets/js/mehr-wissen.js` (über `layouts/partials/custom/head-end.html`), Styles in `assets/css/custom.css`.
- `button` mit `text=`-Parameter muss self-closing sein: `{{< button href="..." text="..." />}}`
- `posts-by-tag "Tag"` / `recent-posts` – Blog-Artikel als Kartenraster mit Tag-Chips (Partial `layouts/partials/kl-post-cards.html`). `count` (Standard 6); bei `posts-by-tag` erscheint bei mehr Artikeln ein Link zur Tag-Seite, bei `recent-posts` nur mit `more="true"`.
- Shortcodes innerhalb von `bereich` müssen ihr HTML einzeilig ausgeben – mehrzeiliges HTML wird dort als Markdown gelesen und zerfällt.

### Workshop-Sync aus MentiPlanner

- `content/kurse/workshops/` wird automatisch aus https://plan.kidslab.de/api/widget/export erzeugt (`.github/scripts/sync-workshops.mjs`, Workflow `sync-workshops.yml`: stündlich + `repository_dispatch` aus MentiPlanner).
- Texte/Termine in MentiPlanner ändern, nicht in Hugo. Eigene Inhalte (Fotos, Galerie) nur **unterhalb** des `mentiplanner:end`-Markers in der `index.md`.
- Workshops ohne kommende Termine werden archiviert (`archiviert: true`), nie gelöscht. Letzter Stand: `data/mentiplanner/<id>.json`.

### Hextra Theme Features

- Callouts: `{{</* callout type="info|warning|error|important" */>}}`
- Cards: `{{</* cards */>}}{{</* card link="..." title="..." subtitle="..." */>}}{{</* /cards */>}}`
- Details, Steps, Tabs, Badge, Icon, PDF – siehe `themes/hextra/layouts/_shortcodes/`
- Image Zoom (medium-zoom): aktiviert in `hugo.yaml` unter `params.imageZoom.enable: true`

### Content-Struktur (content/)

- `kurse/` – MinniMaker, HackerWerkstatt (mit Staffeln als Unterseiten); Lego Robotics pausiert → `kurse/archiv/`. Tickets/Anmeldung ausschließlich über MentiPlanner (plan.kidslab.de), Pretix ist abgeschaltet.
- `schulen/` – Workshop-Angebote für Schulen, Koffer leihen, Selber machen, Workshops buchen
- `gameslab/` – GamesLab, GamesPreis, Studio, Mentoring
- `minecraft/` – Minecraft-Inhalte
- `neuigkeiten/` – Blog-Posts (ehemals `/blog/`)
- `demokratie-in-minecraft/` – Demokratie-Projekt
- `ueber-kidslab/` – Über KidsLab

### Bilder als Page Resources

Bilder für eine Seite direkt in deren Ordner legen. Bei normalen `.md`-Dateien (nicht `_index.md`) muss ein Page Bundle erstellt werden (eigener Ordner mit `index.md`), damit Hugo die Bilder als Resources erkennt.
