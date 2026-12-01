---
title: "Prompt Battle — KI-Bilder-Wettbewerb"
linkTitle: Prompt Battle
---

> Ein Live-Spiel für Gruppen: Auf dem Bildschirm erscheint ein Zielbild – alle haben 60 Sekunden, um mit einem Textprompt ein möglichst ähnliches KI-Bild zu erzeugen. Wer näher dran ist, gewinnt die Runde.

Ein Bühnenwettbewerb rund um KI-Bilder – mit Countdown, Spannung und oft überraschend lustigen Ergebnissen. Mitgespielt wird per QR-Code im Browser, keine App nötig.

{{% steps %}}

### Zielbild erscheint

Auf dem großen Bildschirm wird ein zufälliges Foto angezeigt.

### 60 Sekunden Prompt schreiben

QR-Code scannen und das Bild auf dem Smartphone so präzise wie möglich beschreiben.

### KI generiert die Bilder

Aus jedem Prompt entsteht ein Bild, alle Ergebnisse erscheinen nebeneinander.

### Ähnlichkeit entscheidet

Die KI berechnet, wie ähnlich jedes Bild dem Ziel ist. Wer näher dran ist, gewinnt!

{{% /steps %}}

**Geeignet für:** Schulklassen ab ca. 12 Jahren, Workshops, Messen und Events, Jugendtreffs, Firmenevents, Aktionstage.

{{< button href="mailto:gregor@kidslab.de" text="Prompt Battle buchen" />}} inklusive Technik, Moderation und Zielbildern zu Ihrem Thema

{{< gallery cols=3 >}}
  ![Spielrunde mit Zielbild und Prompts der Spieler](prompt-battle-runde-zielbild-prompts.png)
  ![KI-generierte Bilder werden verglichen](prompt-battle-ergebnisse-vergleich.png)
  ![Spieler gewinnt mit Ähnlichkeitsbewertung](prompt-battle-spieler-gewinnt-bewertung.png)
  ![Neue Runde mit neuem Zielbild](prompt-battle-neue-runde-zielbild.png)
  ![Startbildschirm mit QR-Code zum Mitspielen](prompt-battle-startbildschirm-qr-code.png)
  ![KI-Bilder werden generiert](prompt-battle-ki-bilder-generieren.png)
  ![Lobby mit verbundenem Spieler](prompt-battle-lobby-spieler-verbunden.png)
{{< /gallery >}}

{{< mehr-wissen title="Mehr wissen" >}}

{{< bereich title="Was man dabei lernt" emoji="🧠" farbe="orange" >}}
- **KI-Modelle verstehen** – Wie funktioniert Text-zu-Bild? Wie arbeiten Prompts, und warum scheitern sie manchmal?
- **Einfluss der Sprache** – kleine Änderungen im Prompt führen zu völlig anderen Bildern. Präzise Formulierung wird zum Vorteil.
- **Kritisches Denken** – Was kann KI gut, was nicht – und was bedeutet das für uns?
{{< /bereich >}}

{{< bereich title="Einsatzorte" emoji="📍" farbe="teal" >}}
- **Schulklassen** – ab ca. 12 Jahren, ideal für Projekttage zu KI und Medienkompetenz
- **Workshops** – spielerischer Einstieg in Künstliche Intelligenz
- **Messen und Events** – Publikumsmagnet mit Bühnen-Charakter
- **Jugendtreffs** – niedrigschwellig, nur Smartphone nötig
- **Firmenevents** – Team-Building mit Tech-Faktor
- **Aktionstage** – schnell aufgebaut, sofort spielbar
{{< /bereich >}}

{{< bereich title="Technik und Open Source" emoji="⚙️" farbe="lila" >}}
Die App ist komplett **Open Source** und selbst gehostet – keine Accounts, keine Daten in der Cloud.

- **Backend:** Python (FastAPI) – generiert Bilder über die Google Gemini API, bewertet die Ähnlichkeit
- **Frontend:** SvelteKit (TypeScript) – Echtzeit-Oberfläche mit Retro-Pixel-Ästhetik
- **Mitspielen:** per QR-Code im Browser – keine App nötig
- **Aufbau:** Laptop plus Beamer oder großer Bildschirm, das war's

{{< github-repo repo="KidsLabDe/PromptBattle" text="Der komplette Quellcode ist Open Source auf GitHub – zum Selbst-Hosten, Anpassen und Weiterentwickeln." >}}
{{< /bereich >}}

{{< bereich title="Buchen und Plakat" emoji="📦" farbe="blau" >}}
Prompt Battle gibt es als fertiges Paket für Events – inklusive Technik, Moderation und Anpassung der Zielbilder an Ihr Thema.

[Plakat herunterladen (PDF)](prompt_battle_plakat.pdf)

{{< button href="/ueber-kidslab/kontakt/" >}}Anfragen & Buchung{{< /button >}}
{{< /bereich >}}

{{< /mehr-wissen >}}

*Inspiriert von [Prompt Battle](https://promptbattle.com/) – einem Live-Event-Format von Florian A. Schmidt, Sebastian Schmieg und Studierenden der HTW Dresden. KidsLab-Version als eigenständige Open-Source-App.*
