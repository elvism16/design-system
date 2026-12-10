---
name: "TECE – Guardrails Design System und UX"
area: design-ux
version: "0.5.2"
status: draft               # draft | review | binding (siehe README, Abschnitt 4)
owner: "{{NAME}}, UX/CX"
last_reviewed: "{{JJJJ-MM-TT}}"
sources:
  figma_library: "{{FIGMA-URL DER BIBLIOTHEK}}"
  tokens: "tokens/source/tece.resolver.json"   # Export der Figma-Variablen, DTCG 2025.10, Stand 2026-12-10
  contrast_matrix: "docs/guardrails/design-ux/contrast-matrix.md"
  component_specs: "docs/guardrails/design-ux/components/"
---

# TECE – Guardrails Design System und UX

<!--
ANLEITUNG
- Platzhalter in {{DOPPELTEN KLAMMERN}} ersetzen.
- Regeln mit (Vorschlag) sind fachliche Empfehlungen zur Prüfung. Nach Freigabe den Marker entfernen.
- Format, Schlüsselwörter (MUSS, SOLL, KANN), Vorrangregeln und Glossar stehen in der README.md im Wurzelverzeichnis.
- Tokens werden mit ihrem Pfad aus der Token-Datei referenziert, z. B. `text.primary` oder `button.background.primary-hover`.
-->

## 1. Zweck und Geltungsbereich

Diese Datei legt die Guardrails für das Designsystem und die User Experience von TECE fest. Sie richtet sich an alle Projektbeteiligten und an Agenten, die Gestaltung, Verhalten oder Inhalte der Website umsetzen oder prüfen.

Die Regeln beschreiben, **was** Nutzer:innen erleben und **welches Ergebnis** erreicht werden muss. Sie legen nicht fest, **wie** das technisch umgesetzt wird. Technische Vorgaben stehen in `frontend/` und `backend/`.

Detailregeln einzelner Komponenten stehen in `design-ux/components/<komponente>.md`. Bei einem Widerspruch gilt die Komponentenspezifikation. Der Widerspruch MUSS als offener Punkt (Abschnitt 20) erfasst werden.

## 2. Quellen der Wahrheit

| Information | Quelle |
|---|---|
| Visuelle Werte (Farbe, Typografie, Abstände, Raster, Radien, Konturen, Elevation) | Figma Variables, exportiert nach `tokens/source/` (Repository-Wurzel) |
| Freigegebene Farbkombinationen | `design-ux/contrast-matrix.md` (aus den Tokens erzeugt) |
| Aussehen und Anatomie einer Komponente | Figma-Komponente |
| Regeln für Gestaltung, Verhalten, Inhalte, Barrierefreiheit | Diese Datei + `design-ux/components/*.md` |

- **SRC-01** Token-Werte DÜRFEN NICHT in dieser Datei oder in Komponentenspezifikationen wiederholt werden. Es wird ausschließlich auf Token-Namen verwiesen.
- **SRC-02** Token-Datei und Kontrastmatrix DÜRFEN NICHT von Hand geändert werden. Änderungen erfolgen in Figma und werden danach erneut exportiert.
- **SRC-03** Weicht eine Umsetzung von Figma ab, gilt Figma als Soll. Die Abweichung MUSS gemeldet werden und DARF NICHT stillschweigend übernommen werden.

## 3. UX- und CX-Grundsätze

**Zielgruppen:** {{z. B. Kund:innen, Bewerber:innen, Investor:innen, Presse}}

**Kernaufgaben auf der Website:** {{z. B. Leistungen verstehen, Kontakt aufnehmen, Stellen finden, Unternehmensinformationen abrufen}}

**Tonalität der Marke:** {{z. B. kompetent, klar, nahbar}}

- **UX-01** Jede Seite MUSS einen erkennbaren Hauptzweck haben. Pro Ansicht SOLL es höchstens eine Primäraktion geben.
- **UX-02** Gleiche Funktionen MÜSSEN überall gleich aussehen, gleich heißen und sich gleich verhalten.
- **UX-03** Manipulative Muster (Dark Patterns) sind verboten, u. a. vorausgewählte Zustimmungen, versteckte Bedingungen, künstliche Verknappung und beschämende Ablehnungstexte. (Vorschlag)
- **UX-04** Nutzer:innen MÜSSEN die Kontrolle behalten: Folgenreiche Aktionen sind rückgängig zu machen oder werden vorher bestätigt. (Vorschlag)
- **UX-05** Eingaben von Nutzer:innen DÜRFEN NICHT verloren gehen, auch nicht bei Fehlern oder beim Zurücknavigieren. (Vorschlag)
- **UX-06** Inhalte haben Vorrang vor Dekoration. Gestaltungselemente, die keine Funktion und keine Markenwirkung haben, SOLLEN entfallen. (Vorschlag)

## 4. Tokens

Quelle: `tokens/source/` im Wurzelverzeichnis des Repositorys (Export der Figma-Variablen im Format DTCG 2025.10, Einstieg über `tece.resolver.json`).

### 4.1 Token-Ebenen

| Ebene | Datei | Gruppen | Verwendung in Komponenten |
|---|---|---|---|
| Primitive | `primitives.tokens.json` | `color.*` (Paletten `neutral`, `brand`, `accent`, `traffic`, `alpha`, `base`, `file`), `fonts.*`, `size.*`, `radii.*`, `border.*` (Breiten), `elevation.*` | `color.*` und `fonts.*`: nicht freigegeben. `size.*`, `radii.*`, `border.*`, `elevation.*`: freigegeben, solange es keinen Komponenten-Token gibt (TOK-01) |
| Basisfarben | `base-color.tokens.json` | `bg.*`, `text.*`, `icon.*`, `border.*` (Farben) | freigegeben (Standard) |
| Abstände und Raster | `breakpoint/{sm,md,lg,xl}.tokens.json` | `spacing.*`, `grid.*`, `breakpoint.*` | freigegeben, Werte je Breakpoint |
| Textstile | `typography/{sm,md,lg,xl}.tokens.json` | `heading.*`, `paragraph.*`, `paragraph-small.*`, `utility.*`, `navigation.*`, `data-table.*` | freigegeben, Werte je Breakpoint |
| Komponentenfarben | `color/{default,on-color}.tokens.json` | je Komponente, z. B. `button.*`, `field.*`, `text-link.*` | freigegeben, nur für die eigene Komponente |
| Komponentenmaße | `specs-elements.tokens.json` | `button.*`, `field.*`, `focus.*` | freigegeben, nur für die eigene Komponente. `focus.*` für alle (A11Y-02) |

### 4.2 Modi

| Modus | Werte | Bedeutung |
|---|---|---|
| `color-mode` | `default`, `on-color` | `default` für helle Flächen, `on-color` für dunkle Flächen (COL-06). Betrifft nur Komponentenfarben. |
| `breakpoint` | `sm`, `md`, `lg`, `xl` | Abstände, Raster und Textstile je Bildschirmbreite (LAY-04) |

### 4.3 Regeln

- **TOK-01** Komponenten MÜSSEN mit ihren eigenen Komponenten-Tokens gestaltet werden. Gibt es keinen, gelten in dieser Reihenfolge: Basisfarben, Abstände, Textstile, dann die Primitive `size.*`, `radii.*`, `border.*` und `elevation.*`. Farb- und Schrift-Primitive (`color.*`, `fonts.*`) DÜRFEN NICHT direkt verwendet werden.
- **TOK-02** Jede Gestaltungsentscheidung MUSS auf einen Token zurückführbar sein. Werte ohne Token gelten als nicht freigegeben.
- **TOK-03** Fehlt ein benötigter Token, DARF KEIN Ersatzwert erfunden werden. Es wird ein offener Punkt angelegt.
- **TOK-04** Komponenten-Tokens DÜRFEN NICHT für andere Komponenten verwendet werden, auch wenn der Wert passt. Beispiel: `button.background.primary-default` gehört dem Button, nicht einem Banner.
- **TOK-05** Token-Namen folgen den bestehenden Schemata: Basisfarben `<kategorie>.<rolle>` (z. B. `text.support`), Komponentenfarben `<komponente>.<eigenschaft>.<variante>-<zustand>` (z. B. `button.background.primary-hover`).
- **TOK-06** Token-Namen MÜSSEN in Figma und in der Token-Datei identisch sein. Wie Tokens technisch benannt und ausgegeben werden, legt der Bereich Frontend fest.
- **TOK-07** Neue oder geänderte Tokens gelten erst als freigegeben, wenn die Kontrastmatrix neu erzeugt ist und alle betroffenen Kombinationen die Anforderungen erfüllen.
- **TOK-08** Eine Komponente verwendet ihre Farben immer vollständig aus einem Farbmodus. Modi DÜRFEN innerhalb einer Komponente NICHT gemischt werden.
- **TOK-09** Werte, die sich je Breakpoint ändern, kommen ausschließlich aus den Breakpoint-Modi. Eigene Werte je Bildschirmbreite DÜRFEN NICHT festgelegt werden.
- **TOK-10** Bei Alpha-Farben (`color.alpha.*`) ist die Zahl im Namen die Transparenz, nicht die Deckkraft: `alpha.dark.20` ist zu 80 % deckend.

## 5. Farbe

Alle Tokens in diesem Abschnitt stammen aus den Basisfarben. Die Verwendungshinweise sind teils Vorschläge, weil im Export Beschreibungen fehlen oder falsch sind (OP-15).

| Gruppe | Tokens | Verwendung |
|---|---|---|
| Flächen hell | `bg.white`, `bg.default` | Inhaltsflächen bzw. Seitenhintergrund |
| | `bg.pale`, `bg.faint`, `bg.subtle`, `bg.muted` | Abgestufte, zurückgenommene Flächen, z. B. Infobereiche (Vorschlag) |
| | `bg.disabled` | Fläche inaktiver Elemente |
| Flächen dunkel | `bg.deep`, `bg.strong`, `bg.contrast` | Neutrale dunkle Flächen |
| | `bg.brand-default`, `bg.brand-deep`, `bg.brand-muted`, `bg.brand-soft` | Markenflächen, z. B. Header, Footer, Hero |
| Flächen Marke hell | `bg.brand-faint`, `bg.brand-pale` | Helle Markenakzente (Vorschlag) |
| Flächen Akzent | `bg.accent-*` | Akzentrot, der Primäraktion vorbehalten (COL-03) |
| Flächen Status | `bg.success`, `bg.error`, `bg.warning` | Hinterlegung von Rückmeldungen |
| Flächen transparent | `bg.overlay`, `bg.alpha-*`, `bg.transparent` | Abdunkelung, Überlagerungen (COL-07) |
| Text | `text.primary` | Standardtext, Überschriften |
| | `text.secondary` | Einleitungen und Hilfetexte mit etwas weniger Gewicht |
| | `text.support`, `text.placeholder` | Metadaten bzw. Platzhalter |
| | `text.disabled`, `text.read-only` | Text inaktiver bzw. schreibgeschützter Elemente |
| | `text.link`, `text.link-hover` | Links (COL-05) |
| | `text.brand-*`, `text.accent-*` | Markenakzente im Text. `-faint` und `-subtle` nicht auf hellen Flächen (COL-04) |
| | `text.on-color`, `text.on-color-secondary` | Text auf dunklen Flächen |
| | `text.error` | Fehlermeldungen |
| Icons | `icon.*` | analog zu `text.*`, zusätzlich `icon.success` |
| Konturen | `border.faint`, `border.subtle` | Dekorative Trennlinien, nicht zur Erkennung von Bedienelementen (COL-08) |
| | `border.default`, `border.strong`, `border.contrast` | Konturen in steigender Stärke |
| | `border.brand-*`, `border.accent-*` | Markenkonturen |
| | `border.on-color.*` | Konturen auf dunklen Flächen |
| | `border.error`, `border.success`, `border.success-*` | Statuskonturen |
| | `border.focus` | Fokusfarbe (A11Y-02) |

- **COL-01** Farben DÜRFEN NUR in den Kombinationen verwendet werden, die in `design-ux/contrast-matrix.md` als erfüllt aufgeführt sind.
- **COL-02** Statusfarben DÜRFEN NICHT das einzige Unterscheidungsmerkmal sein. Sie MÜSSEN mit Icon oder Text kombiniert werden. Das gilt besonders für Fehler, weil sich `text.error` und das Akzentrot im Farbton ähneln.
- **COL-03** Akzentrot als Fläche (`bg.accent-*`) ist der Primäraktion vorbehalten.
- **COL-04** `text.brand-faint`, `text.accent-subtle` und `text.accent-faint` DÜRFEN NICHT für Text auf hellen Flächen verwendet werden. `text.accent-default` DARF NICHT auf `bg.pale` verwendet werden.
- **COL-05** Links im Fließtext MÜSSEN unterstrichen sein. `text.link` hat dieselbe Farbe wie `text.secondary`, die Unterstreichung ist daher das einzige Erkennungsmerkmal.
- **COL-06** Auf dunklen Flächen MÜSSEN Komponenten den Farbmodus `on-color` und Text die Tokens `text.on-color*` verwenden. Welche Flächen als dunkel gelten, ist in OP-22 festzulegen. Bis dahin gelten `bg.deep`, `bg.strong`, `bg.contrast` und `bg.brand-default` bis `bg.brand-soft` als dunkel.
- **COL-07** Halbtransparente Farben (`bg.alpha-*`, `border.alpha-*`, `bg.overlay`) wirken je nach Untergrund unterschiedlich. Sie DÜRFEN NUR auf Flächen verwendet werden, für die die Kontrastmatrix eine Prüfung enthält.
- **COL-08** Konturen, an denen ein Bedienelement erkannt wird (z. B. ein leeres Formularfeld), MÜSSEN mindestens 3:1 zur umgebenden Fläche erreichen. `border.default` erfüllt das derzeit nicht (OP-18).

## 6. Typografie

Textstile bestehen aus `font-family`, `font-size`, `font-weight` und `font-style` und passen sich je Breakpoint an. Zeilenhöhe und Laufweite sind nicht als Tokens exportiert (OP-21).

| Textstil | Rolle | Typische Gliederungsebene |
|---|---|---|
| `heading.display-1`, `heading.display-2` | Hero-Headline | Ebene 1 |
| `heading.h1` | Seitentitel | Ebene 1 |
| `heading.h2` bis `heading.h6` | Abschnitts- und Unterüberschriften | Ebene 2 bis 6, nach Inhaltsstruktur |
| `heading.h4-light`, `heading.h5-light` | Leichtere Überschriftenvariante | wie `h4` bzw. `h5` |
| `paragraph.lead`, `paragraph.lead-strong` | Einleitungstext | — |
| `paragraph.body`, `paragraph.body-strong` | Fließtext | — |
| `paragraph-small.body`, `paragraph-small.body-strong` | Sekundärtext, Teaser-Text | — |
| `utility.*` | Elementtexte, z. B. `utility.button`, `utility.label`, `utility.caption`, `utility.footnote`, `utility.support-text` | — |
| `navigation.*`, `data-table.*`, `heading.accordion-title` | nur in der jeweiligen Komponente | — |

- **TYP-01** Schrift: `fonts.font-family.sans` (TT Interfaces). Systemschriften sind als `fonts.font-family.system-*` hinterlegt. Weblizenz: {{klären, OP-09}}.
- **TYP-02** Text MUSS immer mit einem vollständigen Textstil gestaltet werden. Eigenschaften verschiedener Stile DÜRFEN NICHT kombiniert werden.
- **TYP-03** Die Gliederungsebene einer Überschrift ergibt sich aus der Inhaltsstruktur, nicht aus ihrer Größe. Komponenten mit Überschriften MÜSSEN je Einsatzort eine passende Ebene zulassen.
- **TYP-04** Pro Seite gibt es genau eine Überschrift der Ebene 1. Ebenen DÜRFEN NICHT übersprungen werden.
- **TYP-05** Fließtext verwendet `paragraph.body`. Mehrzeiliger Text DARF NICHT kleiner als `paragraph-small.body` sein. Stile, die auf einem Breakpoint unter 14px liegen (z. B. `utility.support-text`, `utility.footnote`, `utility.tag-small`), sind nur für kurze, einzeilige Texte zulässig. (Vorschlag)
- **TYP-06** Text MUSS sich mit Browser-Zoom und der Schriftgröße der Nutzer:innen vergrößern lassen, ohne dass Inhalte abgeschnitten werden oder sich überlagern.
- **TYP-07** Schriftgrößen je Bildschirmbreite kommen ausschließlich aus den Breakpoint-Modi (TOK-09). Auffälligkeiten in der Abstufung sind in OP-21 erfasst.
- **TYP-08** Fließtext SOLL höchstens {{ca. 70}} Zeichen pro Zeile haben. (Vorschlag)
- **TYP-09** Fließtext DARF NICHT im Blocksatz und NICHT durchgehend in Großbuchstaben gesetzt werden. (Vorschlag)

## 7. Layout und Abstände

| Gruppe | Tokens | Verwendung |
|---|---|---|
| Abstände | `spacing.6xs` bis `spacing.10xl` | Alle Abstände. Werte ändern sich je Breakpoint. |
| Raster | `grid.columns`, `grid.gutter`, `grid.offset` | Spaltenzahl, Spaltenabstand, Seitenrand je Breakpoint |
| Breakpoints | `breakpoint.min-width` | Ab welcher Breite ein Breakpoint gilt: `sm`, `md`, `lg`, `xl` |
| Referenzgrößen | `grid.device-width`, `grid.first-view-height` | Nur für Entwürfe in Figma, nicht für die Umsetzung |

- **LAY-01** Abstände MÜSSEN aus `spacing.*` kommen. Innenabstände von Komponenten kommen aus deren Komponenten-Tokens, falls vorhanden.
- **LAY-02** Der Abstand zwischen Komponenten wird vom umgebenden Layout bestimmt, nicht von der Komponente selbst. Eine Komponente sieht an jedem Einsatzort gleich aus.
- **LAY-03** Abstände zwischen Seitenabschnitten SOLLEN aus dem oberen Bereich der Skala kommen ({{z. B. `spacing.5xl` bis `spacing.10xl`}}). Die Zuordnung je Abschnittstyp ist festzulegen. (Vorschlag)
- **LAY-04** Seitenlayouts MÜSSEN das Raster des jeweiligen Breakpoints verwenden. Die maximale Inhaltsbreite ist noch nicht festgelegt (OP-24).
- **LAY-05** Komponenten MÜSSEN sich dem verfügbaren Platz anpassen, nicht der Bildschirmgröße, wenn sie in unterschiedlich breiten Bereichen vorkommen.
- **LAY-06** Die Lesereihenfolge MUSS der visuellen Reihenfolge entsprechen, auch wenn sich das Layout auf kleinen Bildschirmen umstellt.

## 8. Form, Konturen, Elevation und Bewegung

| Gruppe | Tokens | Verwendung |
|---|---|---|
| Radius | Komponenten-Tokens, z. B. `button.radii.default`, `focus.radius` | Eckenradius der jeweiligen Komponente |
| | `radii.*` | nur, wenn kein Komponenten-Token existiert. Derzeit verwenden alle Komponenten `radii.000` oder `radii.012`. |
| Konturbreite | Komponenten-Tokens, z. B. `button.border.default`, `field.border.*` | Konturbreite der jeweiligen Komponente |
| | `border.xs`, `border.md`, `border.lg`, `border.xl` | nur, wenn kein Komponenten-Token existiert |
| Elevation | `elevation.light`, `elevation.soft`, `elevation.strong` (je `x-axis`, `y-axis`, `blur`) mit `elevation.color.default` | Schatten in drei Stufen |

- **SHP-01** Eckenradien und Konturbreiten kommen aus Komponenten-Tokens, sonst aus `radii.*` bzw. `border.*` (TOK-01).
- **SHP-02** Für den Fokusring gilt A11Y-02.
- **ELV-01** Schatten DÜRFEN NUR über die drei Elevation-Stufen gestaltet werden. Welche Stufe wofür gilt, ist noch festzulegen (OP-26). Bis dahin verwenden Komponenten keine Schatten, die nicht in Figma gestaltet sind.
- **ELV-02** Überlagernde Elemente folgen dieser Reihenfolge (unten nach oben): Inhalt, fixierter Header, Ausklappmenü, Abdunkelung, Dialog, Statusmeldung (Toast). (Vorschlag)
- **MOT-01** Bewegung DARF NUR eingesetzt werden, wenn sie das Verständnis unterstützt (z. B. woher ein Element kommt). Sie DARF Nutzer:innen nicht warten lassen.
- **MOT-02** Für Dauer und Verlauf von Bewegungen gibt es noch keine Tokens (OP-04). Bis dahin sind nur Übergänge von Farbe und Deckkraft zulässig.
- **MOT-03** Wenn Nutzer:innen in ihrem System reduzierte Bewegung eingestellt haben, MÜSSEN Bewegungen entfallen oder durch Überblendungen ersetzt werden.
- **MOT-04** Inhalte, die sich automatisch bewegen oder wechseln (z. B. Slider), MÜSSEN sich anhalten lassen. Nichts DARF öfter als dreimal pro Sekunde blinken.

## 9. Icons und Bilder

- **ICO-01** Icons stammen ausschließlich aus {{Icon-Set}}. Farben über Komponenten-Tokens oder `icon.*`. Größen über Komponenten-Tokens oder `size.*` (z. B. `size.icon.sm`).
- **ICO-02** Dekorative Icons DÜRFEN von Screenreadern nicht vorgelesen werden. Aktionen, die nur aus einem Icon bestehen, MÜSSEN eine Textalternative haben.
- **ICO-03** Icons ohne sichtbaren Text SOLLEN nur für allgemein bekannte Funktionen verwendet werden (z. B. Schließen, Suche, Menü). (Vorschlag)
- **IMG-01** Inhaltsbilder MÜSSEN eine Textalternative haben, die von {{Redaktion}} gepflegt wird. Dekorative Bilder erhalten keine.
- **IMG-02** Bilder MÜSSEN ein festes Seitenverhältnis haben, damit sich die Seite beim Laden nicht verschiebt. Erlaubte Verhältnisse: {{festlegen, OP-04}}.
- **IMG-03** Bilder DÜRFEN keinen Text enthalten, der Informationen trägt. (Vorschlag)
- **IMG-04** Bildsprache: {{Motive, Bildausschnitt, Bearbeitung, Verbote}}.

## 10. Interaktion und Zustände

| Zustand | Bezeichner (wie in Figma) | Pflicht für | Anforderung | Tokens (Beispiel Button `primary`) |
|---|---|---|---|---|
| Ruhezustand | `default` | alle | — | `button.background.primary-default`, `button.border.…`, `button.text.…`, `button.icon.…` |
| Hover | `hover` | Bedienelemente bei Maus/Trackpad | Zusatzinformation, nie Voraussetzung | `button.*.primary-hover` |
| Fokus | `focus` | alle Bedienelemente | siehe A11Y-02 | `focus.*` |
| Gedrückt | `active` | Aktionen, Links, Tabs, Umschalter | sichtbare Rückmeldung beim Auslösen | `button.*.primary-active` |
| Inaktiv | `disabled` | wo in Figma gestaltet, nicht für Links (INT-08) | als inaktiv erkennbar | `button.*.primary-disabled` |
| Lädt | `loading` | Aktionen mit Wartezeit | Größe und Position bleiben stabil | je Komponente; Ladeanzeige: `loader.*` |
| Fehler | `error` | Formularelemente | Fehlertext und Icon (COL-02) | `text.error`, `icon.error`, `border.error`, `bg.error` |
| Ausgewählt | `selected` | Navigation, Tabs, Filter | aktuelle Auswahl erkennbar | je Komponente, z. B. `radio.border.selected` |

- **STA-01** Ist ein Zustand in Figma nicht gestaltet, DARF er NICHT erfunden werden. Er wird als offener Punkt gemeldet. Ausnahme: Der Fokus wird immer nach A11Y-02 umgesetzt.
- **STA-02** Inaktive Zustände verwenden die eigenen `…-disabled`-Farbtokens der Komponente bzw. `bg.disabled`, `text.disabled`, `icon.disabled`, `border.disabled`. Inaktive Elemente DÜRFEN NICHT über reduzierte Deckkraft gestaltet werden.
- **STA-03** Inaktive Aktionen SOLLEN vermieden werden. Besser ist, die Aktion zuzulassen und zu erklären, was fehlt. (Vorschlag)
- **INT-01** Ob ein Element ein Link oder eine Aktion ist, entscheidet seine Funktion, nicht sein Aussehen: Was zu einer anderen Seite, Stelle oder Datei führt, ist ein Link. Was etwas auslöst (absenden, öffnen, umschalten), ist eine Aktion. Das gilt auch, wenn ein Link wie ein Button gestaltet ist.
- **INT-06** Links DÜRFEN im Button-Stil gestaltet werden, wenn sie eine Handlungsaufforderung sind, z. B. im Hero oder am Ende eines Teasers. Im Fließtext bleiben Links Textlinks (COL-05).
- **INT-07** Links im Button-Stil MÜSSEN sich wie Links verhalten: Sie lassen sich in einem neuen Tab öffnen, Screenreader sagen sie als Link an, und ihr Label beschreibt das Ziel, z. B. „Leistungen ansehen“.
- **INT-08** Links im Button-Stil haben keinen Zustand `disabled`. Ist ein Ziel nicht verfügbar, wird der Link nicht angezeigt.
- **INT-02** Bedienbare Elemente MÜSSEN ohne Hover als bedienbar erkennbar sein.
- **INT-03** Klickflächen MÜSSEN mindestens 24×24px groß sein und SOLLEN 44×44px erreichen.
- **INT-04** Links, die eine externe Website oder ein neues Fenster öffnen, MÜSSEN das vorher erkennbar machen.
- **INT-05** Links auf Dateien MÜSSEN Format und Größe angeben, z. B. „Geschäftsbericht 2026 (PDF, 4 MB)“.

## 11. Navigation

- **NAV-01** Die aktuelle Position MUSS in der Hauptnavigation erkennbar sein.
- **NAV-02** Ab Navigationstiefe {{3}} MUSS eine Brotkrumennavigation angezeigt werden. (Vorschlag)
- **NAV-03** Reihenfolge und Bezeichnungen der Navigation MÜSSEN auf allen Seiten gleich sein.
- **NAV-04** Nutzer:innen MÜSSEN wiederkehrende Bereiche (z. B. Navigation) überspringen und direkt zum Hauptinhalt springen können.
- **NAV-05** Die Navigation auf kleinen Bildschirmen MUSS dieselben Ziele enthalten wie auf großen.
- **NAV-06** Suche: {{vorhanden / nicht vorhanden, Platzierung}}.

## 12. Formulare

- **FRM-01** Jedes Feld MUSS ein dauerhaft sichtbares Label haben. Platzhaltertext DARF das Label nicht ersetzen.
- **FRM-02** Pflicht- und optionale Felder MÜSSEN einheitlich gekennzeichnet sein. Regel: {{nur Pflichtfelder markieren / nur optionale Felder markieren}}.
- **FRM-03** Es DÜRFEN NUR Daten abgefragt werden, die für den Zweck nötig sind. Der Zweck MUSS erkennbar sein. (Vorschlag)
- **FRM-04** Eingaben werden geprüft, wenn ein Feld verlassen oder das Formular abgeschickt wird, nicht während der Eingabe. (Vorschlag)
- **FRM-05** Fehler MÜSSEN direkt am Feld angezeigt werden. Beim Absenden SOLL zusätzlich eine Zusammenfassung mit Sprung zum ersten Fehler erscheinen.
- **FRM-06** Formate SOLLEN tolerant angenommen werden (z. B. Telefonnummern mit Leerzeichen). Wo ein Format nötig ist, MUSS ein Beispiel angegeben sein.
- **FRM-07** Formulare SOLLEN einspaltig aufgebaut sein. (Vorschlag)
- **FRM-08** Nach dem Absenden MUSS eine Bestätigung erscheinen, die sagt, was als Nächstes passiert.
- **FRM-09** Persönliche Daten (Name, E-Mail, Adresse) MÜSSEN sich vom Browser automatisch ausfüllen lassen.

## 13. Rückmeldungen und Systemzustände

- **FBK-01** Jede Aktion MUSS eine sichtbare Rückmeldung erzeugen.
- **FBK-02** Dauert eine Aktion länger als {{1 Sekunde}}, MUSS ein Ladezustand angezeigt werden.
- **FBK-03** Leere Zustände (z. B. keine Suchergebnisse) MÜSSEN erklären, warum nichts angezeigt wird, und einen nächsten Schritt anbieten.
- **FBK-04** Fehlerseiten (z. B. Seite nicht gefunden) MÜSSEN erklären, was passiert ist, und Wege zurück anbieten: Startseite, Suche, Kontakt.
- **FBK-05** Statusmeldungen MÜSSEN von Screenreadern angesagt werden, ohne die aktuelle Position der Nutzer:innen zu verändern.
- **FBK-06** Fehler und wichtige Informationen DÜRFEN NICHT nur in Meldungen erscheinen, die von selbst verschwinden.

## 14. Sprache und Microcopy

- **TXT-01** Anrede: {{Sie / Du}}.
- **TXT-02** Geschlechtergerechte Sprache: {{Regel, z. B. Doppelpunkt, neutrale Formen}}.
- **TXT-03** Beschriftungen von Aktionen beschreiben, was passiert, mit Verb, z. B. „Angebot anfordern“ statt „OK“ oder „Absenden“.
- **TXT-04** Linktexte MÜSSEN auch ohne Umgebung verständlich sein. „Hier klicken“ und „Mehr“ allein sind verboten.
- **TXT-05** Fehlermeldungen sagen, was passiert ist und wie es sich beheben lässt. Sie geben Nutzer:innen keine Schuld und enthalten keine technischen Codes.
- **TXT-06** Texte SOLLEN in einfacher Sprache formuliert sein: kurze Sätze, aktive Formulierungen, Fachbegriffe nur mit Erklärung. (Vorschlag)
- **TXT-07** Formate: Datum {{TT.MM.JJJJ}}, Uhrzeit {{HH:MM Uhr}}, Zahlen und Währungen in deutscher Schreibweise.
- **TXT-08** Begriffe MÜSSEN durchgängig gleich verwendet werden. Verbindliche Begriffe stehen im Glossar der README.
- **TXT-09** Agenten DÜRFEN KEINE endgültigen Texte erfinden. Fehlende Texte werden als `[TEXT: Beschreibung]` gekennzeichnet und an {{Redaktion}} gemeldet.

## 15. Barrierefreiheit

Zielstandard: **WCAG 2.2, Stufe AA** {{+ ggf. BITV 2.0 / EN 301 549}}.

Dieser Abschnitt regelt, was Nutzer:innen wahrnehmen und bedienen können müssen. Die technische Umsetzung regelt der Bereich Frontend.

- **A11Y-01** Text MUSS mindestens 4,5:1 Kontrast haben, große Schrift (ab 24px bzw. ab 18,66px fett) und Bedienelemente mindestens 3:1. Maßgeblich ist die Kontrastmatrix (COL-01).
- **A11Y-02** Bei Bedienung per Tastatur MUSS jedes Bedienelement einen sichtbaren Fokusring haben. Farbe: `focus.color` auf hellen Flächen, `focus.on-color` auf dunklen Flächen (COL-06). `focus.color` DARF auf dunklen Flächen NICHT verwendet werden (bis 1,56:1). Breite `focus.width`, Radius `focus.radius`, Abstand `focus.offset` (siehe OP-20). Der Ring MUSS mindestens 3:1 zur umgebenden Fläche erreichen und für alle Varianten einer Komponente gleich aussehen.
- **A11Y-03** Alle Funktionen MÜSSEN per Tastatur erreichbar und bedienbar sein. Die Reihenfolge folgt der Lesereihenfolge.
- **A11Y-04** Bei 200 % Zoom und bei 320px Breite MÜSSEN alle Inhalte und Funktionen ohne horizontales Scrollen nutzbar bleiben.
- **A11Y-05** Informationen DÜRFEN NICHT nur über Farbe, Form oder Position vermittelt werden.
- **A11Y-06** Der zugängliche Name eines Bedienelements MUSS seine sichtbare Beschriftung enthalten.
- **A11Y-07** Zeitlimits SOLLEN vermieden werden. Wo sie nötig sind, MÜSSEN sie sich verlängern lassen.
- **A11Y-08** Jede Komponentenspezifikation MUSS beschreiben, wie die Komponente per Tastatur bedient wird und was ein Screenreader ansagen soll.

## 16. Komponentenspezifikation und Dokumentation

- **SPEC-01** Eine Komponente DARF NUR umgesetzt werden, wenn es eine Figma-Komponente und eine Spezifikation unter `design-ux/components/` gibt.
- **SPEC-02** Jede Spezifikation MUSS auf der Vorlage `design-ux/components/_template.md` beruhen und enthalten: Zweck, wann verwenden und wann nicht, Anatomie, Varianten, Zustände, verwendete Tokens, Verhalten bei wenig und viel Platz, Tastatur- und Screenreader-Verhalten (A11Y-08), Textregeln (z. B. maximale Länge), Do und Don't, Link zur Figma-Komponente.
- **SPEC-03** Namen von Komponenten, Varianten und Zuständen MÜSSEN in Figma, Spezifikation und Glossar identisch sein. Maßgeblich ist die Benennung in Figma, z. B. für den Button die Varianten `primary`, `secondary`, `tertiary` und `ghost` und die Zustände `default`, `hover`, `active`.
- **SPEC-04** Die Komponentendokumentation MUSS alle Varianten und Zustände zeigen, auf einer hellen Fläche (`bg.default`) und, wo die Komponente vorkommt, im Farbmodus `on-color` auf einer dunklen Fläche.
- **SPEC-05** Beispiele in der Dokumentation MÜSSEN realistische Inhalte verwenden: echte Textlängen, Sonderzeichen, lange Wörter wie „Datenschutzerklärung“. Kein Lorem ipsum.
- **SPEC-06** Die Dokumentation der Grundlagen (Farben, Typografie, Abstände, Radien) MUSS aus den Tokens erzeugt werden und DARF keine abgetippten Werte enthalten (SRC-01).

## 17. Hinweise für Agenten

Zusätzlich zu den allgemeinen Agentenregeln in der README gilt:

- **AI-01** Vor jeder Aufgabe mit Gestaltung, Verhalten oder Inhalten MÜSSEN diese Datei und die betroffene Komponentenspezifikation gelesen werden.
- **AI-02** Tokens, Varianten, Zustände und Texte DÜRFEN NICHT erfunden werden (TOK-03, STA-01, TXT-09). Fehlt etwas, wird nachgefragt oder ein offener Punkt gemeldet.
- **AI-03** Farbkombinationen MÜSSEN vor der Verwendung gegen die Kontrastmatrix geprüft werden (COL-01).
- **AI-04** Jede Zusammenfassung eines Auftrags MUSS nennen: verwendete Tokens, umgesetzte Varianten und Zustände, Abweichungen von Figma, angewendete Ausnahmen, neue offene Punkte, jeweils mit Regel-ID.
- **AI-05** Dateien in `design-ux/` DÜRFEN NUR mit ausdrücklichem Auftrag geändert werden.

## 18. Abnahmekriterien Design und UX (pro Komponente)

- [ ] Entspricht Figma in allen Varianten und Zuständen
- [ ] Nur freigegebene Tokens, alle Farbkombinationen in der Kontrastmatrix freigegeben
- [ ] Namen von Komponente, Varianten und Zuständen wie in Figma und Glossar
- [ ] Fokusring auf hellen und dunklen Flächen sichtbar, mit der jeweils richtigen Fokusfarbe
- [ ] Auf dunklen Flächen Farbmodus `on-color` verwendet
- [ ] Per Tastatur vollständig bedienbar, Reihenfolge stimmt
- [ ] Bei 200 % Zoom und 320px Breite nutzbar
- [ ] Texte nach Abschnitt 14, keine Platzhalter mehr offen
- [ ] Dokumentation nach SPEC-04 bis SPEC-06 vollständig
- [ ] Abweichungen, Ausnahmen und offene Punkte erfasst

## 19. Ausnahmen

| ID | Regel | Ort | Begründung | Genehmigt von | Gültig bis |
|---|---|---|---|---|---|
| EXC-01 | TOK-02 | Textstile, zuerst `utility.button` im Button | Zeilenhöhe und Schrift-Features sind nur im Figma-Textstil hinterlegt, nicht als Token (OP-21). Sie werden aus dem Figma-Textstil übernommen. | {{Name}}, UX/CX | Klärung OP-21 |

Die früheren Ausnahmen gleichen Namens zum alten Export sind am 2026-12-10 entfallen.

## 20. Offene Punkte

OP-01 bis OP-15 stammen aus der Prüfung des alten Exports und wurden am 2026-12-10 gegen den neuen Export geprüft. OP-17 bis OP-26 sind neue Befunde.

| ID | Thema | Beschreibung | Verantwortlich | Status |
|---|---|---|---|---|
| OP-01 | Konturen | `border.subtle` und `border.default` unterscheiden sich jetzt. Neuer Befund zum Kontrast siehe OP-18. | {{…}} | erledigt |
| OP-02 | Fokus | Tokens vorhanden: `focus.color`, `focus.on-color`, `focus.width`, `focus.radius`, `focus.offset`. Neuer Befund siehe OP-20. | {{…}} | erledigt |
| OP-03 | Abstände | Skala bis `spacing.10xl` vorhanden. Zuordnung zu Abschnittstypen siehe LAY-03. | {{…}} | erledigt |
| OP-04 | Fehlende Token-Gruppen | Elevation, Breakpoints, Raster und Icon-Größe sind vorhanden. Es fehlen noch: Bewegung (Dauer, Verlauf), Stapelreihenfolge, Bildformate. | {{…}} | teilweise offen |
| OP-05 | Typografie responsiv | Textstile haben Werte je Breakpoint. Auffälligkeiten siehe OP-21. | {{…}} | erledigt |
| OP-06 | Button-Tokens | Vollständig vorhanden. | {{…}} | erledigt |
| OP-07 | Inaktiv-Zustand | Es gibt keinen Deckkraft-Token mehr. Inaktive Zustände nutzen ausschließlich eigene Farbtokens (STA-02). | {{…}} | erledigt |
| OP-08 | Fehlerfarbe | `text.error` hat einen eigenen Farbton und ist nicht mehr mit der Aktionsfarbe identisch. COL-02 bleibt bestehen. | {{…}} | erledigt |
| OP-09 | Schrift | Systemschriften als Ersatz sind hinterlegt. Weblizenz von TT Interfaces ist noch zu klären. | {{…}} | offen |
| OP-10 | Flächen | Bezog sich auf Tokens, die es nicht mehr gibt. | — | gestrichen |
| OP-11 | Ungenutzte Primitive | 65 von 162 Primitiven werden nicht referenziert, u. a. alle `elevation.*`, fast alle `radii.*`, 15 Alpha-Farben, 10 `color.file.*`. Reserviert oder entfernen? | {{…}} | offen |
| OP-12 | Weitere Textstile | Einleitung (`paragraph.lead`) und Display-Stile sind vorhanden. | {{…}} | erledigt |
| OP-13 | Sekundäraktion | Über die Button-Varianten gelöst. | {{…}} | erledigt |
| OP-14 | Weitere Themes | Statt eines Themes gibt es den Farbmodus `on-color` für dunkle Flächen. Ein Dark Mode ist nicht vorgesehen. | {{…}} | erledigt |
| OP-15 | Beschreibungen | Nur wenige Tokens haben eine Beschreibung. 20 Tokens (u. a. `bg.accent-*`, `border.accent-*`, `icon.accent-*`) tragen fälschlich die Beschreibung „Used as the accent text color throughout the UI.“ | {{…}} | offen |
| OP-16 | Token-Export | Neuer Export vom 2026-12-10 eingespielt. | — | erledigt |
| OP-17 | Exportskript | Das Exportskript hat die Alpha-Farben falsch berechnet (Transparenz als Deckkraft gelesen). Die 32 Werte wurden in der Token-Datei korrigiert und gegen Figma geprüft (siehe `tokens/MIGRATION.md`). Das Skript muss vor dem nächsten Export angepasst werden. **Blockiert den nächsten Export.** | {{Design / Frontend}} | offen |
| OP-18 | Formularfelder | `field.border.default` verweist auf `border.default` und erreicht nur 2,47:1 auf `bg.white` bzw. 2,25:1 auf `bg.default`. Leere Formularfelder sind damit nicht ausreichend erkennbar (WCAG 1.4.11). **Blockiert alle Formularkomponenten.** | {{Design}} | offen |
| OP-19 | Kontraste | Weitere verfehlte Kombinationen, siehe Kontrastmatrix: `text.error` auf `bg.error` (3,32:1), `text.accent-default` auf `bg.pale` (4,22:1), Button `secondary` im Modus `on-color` bei Hover und Active (3,09 bis 4,39:1). | {{Design}} | offen |
| OP-20 | Fokusring | `focus.offset` ist 0. Der Ring liegt direkt an der Komponente und verschmilzt optisch mit farbigen Flächen, z. B. 1,11:1 am Primär-Button. Empfehlung: Abstand von {{2px}}. Außerdem: `focus.color` ist auf dunklen Flächen nicht ausreichend (bis 1,56:1), dort ist `focus.on-color` Pflicht (A11Y-02). | {{Design}} | offen |
| OP-21 | Textstile | Zeilenhöhe und Laufweite fehlen im Export (nur in Figma-Textstilen). Abstufung je Breakpoint teils widersprüchlich: `paragraph.body` ist bei `md` kleiner als bei `sm`, ebenso `paragraph-small.body`, `utility.button`, `utility.caption`. `heading.h4` springt (28, 24, 28, 24). `utility.badge` und `utility.tag-number` haben bei `xl` ein anderes Gewicht als sonst. | {{Design}} | offen |
| OP-22 | Farbmodus `on-color` | Auf welchen Flächen gilt `on-color` (COL-06)? Die Kontrastmatrix nimmt derzeit `bg.brand-default` und `bg.brand-soft` an. | {{Design}} | offen |
| OP-23 | Abstände je Breakpoint | Die Skala ist je Breakpoint nicht durchgehend aufsteigend, z. B. bei `sm`: `spacing.4xl` 40px, `spacing.5xl` 32px. Bei `md`: `spacing.4xl` bis `spacing.6xl` gleich, `spacing.9xl` kleiner als `spacing.8xl`. Bei `lg` ist `spacing.sm` kleiner als bei `md`. Gewollt oder Fehler? | {{Design}} | offen |
| OP-24 | Raster | Maximale Inhaltsbreite fehlt. `grid.device-width` bei `sm` ist 440px, die Beschreibung nennt 390px. | {{Design}} | offen |
| OP-25 | Benennung | `size.6700` (112px) passt nicht ins Schema (vermutlich `size.700`). Komponentenfarben verweisen teils auf fachfremde Basisfarben, z. B. Button-Text auf `bg.alpha-light-20` oder `border.alpha-dark-10`. Das erschwert Änderungen an einer Stelle. Der Export empfiehlt außerdem eigene Namensräume je Ebene. | {{Design}} | offen |
| OP-26 | Elevation | Die drei Stufen haben keinen Versatz (x und y = 0) und keine Ausdehnung (spread). Verwendung je Stufe festlegen. Derzeit nutzt keine Komponente einen Elevation-Token. | {{Design}} | offen |

## 21. Änderungsprotokoll

| Version | Datum | Änderung | Autor:in |
|---|---|---|---|
| 0.5.2 | 2026-12-10 | Ausnahme EXC-01 für Zeilenhöhe und Schrift-Features ohne Token (bis OP-21). | {{…}} |
| 0.5.1 | 2026-12-10 | Ablage im Projekt-Repository: Tokens unter `tokens/source/`, Guardrails unter `docs/guardrails/`. Pfade angepasst. | {{…}} |
| 0.5.0 | 2026-12-10 | Neuer Token-Export eingearbeitet (DTCG 2025.10, Farbmodi `default`/`on-color`, Breakpoints `sm` bis `xl`). Abschnitte 4 bis 9 auf neue Token-Namen umgestellt, TOK-08 bis TOK-10 und COL-07, COL-08 ergänzt, A11Y-02 auf die Fokus-Tokens umgestellt. Alpha-Farben korrigiert. Kontrastmatrix neu erzeugt. EXC-01 und EXC-02 entfallen. OP-01 bis OP-16 geprüft, OP-17 bis OP-26 neu. | {{…}} |
| 0.4.0 | 2026-12-10 | Token-Datei als veraltet markiert, Figma-Variablen bis zum neuen Export maßgeblich (OP-16). Benennung von Varianten und Zuständen nach Figma (`active` statt `pressed`). Links im Button-Stil zugelassen: INT-01 neu gefasst, INT-06 bis INT-08 ergänzt. OP-06 und OP-13 erledigt. | {{…}} |
| 0.3.0 | {{JJJJ-MM-TT}} | Auf Design- und UX-Guardrails reduziert: technische Vorgaben entfernt und als Ergebnisanforderungen formuliert. Neu: UX/CX-Grundsätze, Navigation, Formulare, Rückmeldungen, Sprache und Microcopy, Abnahmekriterien. | {{…}} |
| 0.2.0 | {{JJJJ-MM-TT}} | Tokens aus `design-tokens_light.json` eingearbeitet, Kontrastmatrix ergänzt, offene Punkte erfasst | {{…}} |
| 0.1.0 | {{JJJJ-MM-TT}} | Erste Fassung | {{…}} |