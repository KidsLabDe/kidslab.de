---
title: "ZeFix! 2026: Drei Tage, zehn Projekte, null Abstürze"
date: 2026-11-19
draft: false
description: "Rückblick auf ZeFix!, den Code & Culture Jugend-Hackathon im Amerikahaus München: 46 Jugendliche, 10 Projekte, 18 Mentis und eine KI, die lokal auf einer einzigen Grafikkarte lief."
image: zefix-hackathon-2026-alle-teilnehmenden-buehne-amerikahaus-muenchen.jpg
tags: ["Zefix", "Hackathon", "Jugend", "KI"]
slug: zefix-2026-rueckblick-jugend-hackathon-muenchen
---

**Die Welt hat Bugs. Wir fixen sie.** Mit diesem Satz sind wir am Freitag, 13. November, im Amerikahaus München gestartet. Am Sonntagnachmittag standen dann 46 Jugendliche auf der Bühne und haben zehn Projekte gezeigt, die es am Freitag noch gar nicht gab.

![Alle Teilnehmenden von ZeFix! 2026 auf der Bühne im Amerikahaus München](zefix-hackathon-2026-alle-teilnehmenden-buehne-amerikahaus-muenchen.jpg)

ZeFix! ist ein Hackathon für Jugendliche aus Bayern zwischen 12 und 18 Jahren. Vorkenntnisse braucht's keine. Man bringt eine Idee mit, oder etwas, das einen nervt, und baut daraus an einem Wochenende ein eigenes Projekt. Ob programmiert, gelötet, 3D-gedruckt oder gestaltet wird, entscheidet jedes Team selbst.

{{< zahlen >}}
46 | Teilnehmende
10 | Projekte
18 | Mentis
10 | Orgas
3 | Tage Hackathon
{{< /zahlen >}}

## So lief das Wochenende

**Freitag** ging's mit Schnupper-Workshops los: über die Werte, die KI-Chatbots vermitteln, 3D-Scans vom Smartphone bis zum Drucker, einen Mini-Gamejam mit Scratch, Graffiti in VR und Kunst mit KI. Danach kam der offizielle Auftakt, und am Abend wurden Ideen gesammelt und Teams gebildet.

**Samstag** war Hackathon-Tag. Brainstormen, verwerfen, neu anfangen, bauen, testen. Offiziell gab es ab 20 Uhr einen „gleitenden Schluss“. Die KI-Statistik weiter unten zeigt, wie gleitend der war.

**Sonntag** wurde fertig gemacht und präsentiert: erst auf der großen Bühne, danach an den Ständen, wo man die Projekte selbst ausprobieren und mit den Teams reden konnte.

{{< gallery cols="3" >}}
![Abschlusspräsentation im Saal des Amerikahaus München](zefix-hackathon-abschlusspraesentation-saal-amerikahaus.jpg)
![Live-Demo des Projekts Sidequest auf der Bühne](zefix-hackathon-projekt-sidequest-live-demo-praesentation.jpg)
![Präsentation der Zefixl App auf der Bühne](zefix-hackathon-projekt-zefixl-app-praesentation-buehne.jpg)
{{< /gallery >}}

## Die zehn Projekte

**AGB-Radar:** AGBs liest kein Mensch. Ehrlich, niemand. Darum hat das Team ein Browser-Plugin gebaut, das sie für dich liest. Eine KI wertet den Text aus, und du bekommst eine Ampel mit Hinweisen, wo du aufpassen solltest.

**Mora:** Kennst du das, wenn aus „nur kurz“ eine Stunde Scrollen wird? Mora ist eine Browser-Extension gegen Doomscrolling. Nach einer bestimmten Zahl von Posts blendet sie ein, mit welchen Tricks die Plattformen dich süchtig machen, und du musst erst ein paar Fragen beantworten, bevor es weitergeht. Lehrreich und praktisch.

**Weg-Weck Bus:** Ein Wecker, der davonfährt. Wer ihn ausschalten will, muss aufstehen und hinterher. Damit hat sich die Snooze-Taste erledigt.

**Fahrende Ente:** Quietscheenten können eigentlich nix. Diese hier wurde aufgepimpt. Ein reines Spaßprojekt, und das darf auch so sein.

**Projekt Osterei:** Ebenfalls aus der Spaß-Abteilung. Es geht um den Transport von Waren, allerdings werden die Sachen einfach verschossen. Logistik mal anders gedacht.

**Nearo:** Ein Freunde- und Aktivitätsfinder für Teenager. Du findest Leute mit den gleichen Interessen und Sachen, die ihr zusammen unternehmen könnt.

**Sidequest:** Finde Events in deiner Nähe oder veranstalte selbst eins.

**Vibe:** Social Media für Musik, aber für die Künstler:innen, die noch keiner kennt.

**Zefixl App:** Eine App, die ZeFix! selbst organisiert. Es wurde also direkt am eigenen Hackathon gehackt.

**Maje:** Ein Chatbot als Home-Assistant.

Alle Projekte landen demnächst auch auf [zefix.org](https://zefix.org/).

{{< gallery cols="3" >}}
![Team AGB-Radar mit ihrem Browser-Plugin am Stand](zefix-hackathon-projekt-agb-radar-browser-plugin-team.jpg)
![Das Weg-Weck-Bus-Team mit seinem fahrenden Wecker](zefix-hackathon-projekt-weg-weck-bus-wecker-faehrt-weg.jpg)
![Team Nearo zeigt seine App bei der Standpräsentation](zefix-hackathon-projekt-nearo-freunde-finder-app.jpg)
![Ein Team mit seinem selbstgebauten Fahrzeug am Stand](zefix-hackathon-team-roboter-fahrzeug-standpraesentation.jpg)
![Ein Team bei der Standpräsentation mit Laptop](zefix-hackathon-team-standpraesentation-laptop.jpg)
![Jugendliche zeigen ihr Projekt bei der Standpräsentation](zefix-hackathon-jugendliche-standpraesentation-projekt.jpg)
{{< /gallery >}}

## Die KI lief im Raum, nicht in der Cloud

Viele Teams haben mit KI-Agenten programmiert. Die KI dahinter lief allerdings nicht bei einem großen Anbieter irgendwo in der Cloud. Sie lief lokal auf einem einzigen Rechner bei uns im Raum: **Qwen 3.8 mit 27 Milliarden Parametern** auf einer einzigen Grafikkarte.

Was der Rechner bis Sonntagvormittag geschafft hat:

{{< zahlen >}}
3.579 | KI-Anfragen
253 Mio. | Tokens gelesen | etwa 250 Buchseiten Kontext pro Anfrage
3,6 Mio. | Tokens geschrieben | rund 25 dicke Romane
0,4 s | bis zum ersten Wort | Median
0 | Abstürze | 0 Fehler, 0 GPU-Fehler
~3 € | Strom | fürs ganze Wochenende
{{< /zahlen >}}

Viele Millionen Tokens für 46 Jugendliche und ein ganzes Wochenende, und das für rund 3 Euro Strom. Für richtig gute KI muss nicht alles in die Cloud. Alles, was die Teams der KI geschickt haben, ist im Raum geblieben.

Ein paar Details für Nerds:

- Die Agenten haben **3.912 Tools aufgerufen**, also Dateien gelesen, Code ausgeführt und Fehler gesucht.
- Bis zu acht Anfragen liefen gleichzeitig. So wurden aus 10 Stunden Rechenzeit auf der Grafikkarte **22 Stunden KI-Arbeit**.
- Die Spitzenstunde war Samstag zwischen 22 und 23 Uhr mit 277 Anfragen. So viel zum Thema gleitender Schluss. In den Stoßzeiten am Samstag musste jede zehnte Anfrage kurz warten, ansonsten ging's flott.
- Hardware: eine RTX 5090 (32 GB), ein AMD Ryzen 9 9950X3D und 60 GB RAM.

Die Stromkosten sind eine Hochrechnung: Wir haben 90 Sekunden lang gemessen, das auf die Laufzeit hochgerechnet und mit 0,35 €/kWh angesetzt. Die Zahlen sind Stand Sonntag, 11:22 Uhr. Danach lief der Server noch weiter, am Ende waren es also noch ein paar mehr.

## Das sagen Eltern

Nach dem Wochenende haben uns diese Mails erreicht. Wir haben uns riesig gefreut:

{{< kundenstimmen tag="zefix" >}}

Manche von euch haben übrigens beim Festival im Deutschen Museum zum ersten Mal von ZeFix! gehört. Dort waren wir im Sommer mit [Schrott-Robotern und Flyern](/blog/zefix-hackathon-schrott-roboter-2026/) unterwegs.

## Danke!

An die Mentis, die das ganze Wochenende erklärt, debuggt, gelötet und Mut gemacht haben: Arda, Arne, Chris, Hans, Jakob, Jan, Kathi, Lauri, Lea, Lilli, Lu, Marcel, Marco, Marlene, Matze, Timo und Ying. Ohne euch wär's nix geworden.

{{< gallery cols="2" >}}
![Danke an die Mentis bei der Abschlusspräsentation](zefix-hackathon-danke-mentis-abschluss-buehne.jpg)
![Jugendliche verfolgen die Abschlusspräsentation](zefix-hackathon-jugendliche-publikum-abschlusspraesentation.jpg)
{{< /gallery >}}

ZeFix! wurde veranstaltet von der **KidsLab gGmbH** und **Q3. Quartier für Medien.Bildung.Abenteuer** aus Traunstein.

Gefördert vom **Bayerischen Staatsministerium für Wissenschaft und Kunst**.

Danke auch an unsere Partner: den **Bezirksjugendring Oberbayern**, das **Amerikahaus München**, die **Bayerische Landeszentrale für politische Bildungsarbeit** und das **Museumspädagogische Zentrum**.

## Und jetzt?

Wie es mit ZeFix! weitergeht, erfährst du auf [zefix.org](https://zefix.org/). Dort kannst du dich auch für den Newsletter eintragen.

Die Welt hat noch genug Bugs.
