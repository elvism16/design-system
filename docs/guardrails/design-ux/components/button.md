---
component: "Button"
status: draft
version: "0.3.0"
owner_design: "{{NAME}}, Design und UX"
owner_frontend: "{{NAME}}, Frontend"
figma:
  file: "https://www.figma.com/design/5UJoWRZJ7iqmfixMGp3F9Z/TECE-Design-System"
  nodes:
    - "https://www.figma.com/design/5UJoWRZJ7iqmfixMGp3F9Z/TECE-Design-System?node-id=6044-2015"
storybook: ""
code_path: ""
depends_on: ["Icon", "Loader"]
approved_at: ""
implemented_at: ""
---

# Button

<!--
Beispiel für eine ausgefüllte Komponentenanforderung.
Grundlage: Figma-Komponentenset „Button“ (Node 6044:2015) und Token-Export vom 2026-12-10.
Inhalte mit (Vorschlag) sind fachliche Annahmen und müssen von Design und UX bestätigt werden.
-->

## Status

| Status | Bedeutung | Wer setzt ihn |
|---|---|---|
| `draft` | Anforderung wird erstellt und abgestimmt. Darf NICHT umgesetzt werden. | Design und UX |
| `approved` | Abschnitt 1 ist freigegeben, es gibt keine blockierenden offenen Fragen. Umsetzung kann beginnen. | Design und UX, nach Abstimmung mit Frontend |
| `implemented` | Komponente ist umgesetzt, Abschnitt 3 ist ausgefüllt, Abweichungen sind abgestimmt, Design-Abnahme ist erfolgt. | Frontend, nach Abnahme durch Design und UX |
| `deprecated` | Komponente wird nicht mehr für neue Seiten verwendet. | Design und UX |

**Aktuell:** `draft`. Blockiert durch BUTTON-OP-02 und BUTTON-OP-10.

---

## 1. Anforderung

**Verantwortet von:** Design und UX

### 1.1 Ziel und Nutzerproblem

- **Welches Problem löst die Komponente für Nutzer:innen?** Nutzer:innen erkennen auf einen Blick, welche Handlungen auf einer Seite möglich sind und welche davon die wichtigste ist.
- **Wer verwendet sie?** Alle Besucher:innen der Website.
- **In welchem Kontext?** Handlungsaufforderungen in Hero-Bereichen, Teasern und Inhaltsabschnitten, Aktionen in Formularen und Dialogen, auf hellen und dunklen Flächen. (Vorschlag)
- **Welches Ergebnis sollen Nutzer:innen erreichen?** Eine Handlung sicher auslösen oder gezielt zu einem nächsten Inhalt wechseln.

### 1.2 Wann verwenden, wann nicht

| Verwenden, wenn … | Nicht verwenden, wenn … | Stattdessen |
|---|---|---|
| Nutzer:innen eine Handlung auslösen (absenden, öffnen, starten) | ein Ziel im Fließtext verlinkt wird | Textlink (`text-link`, design-ux:COL-05) |
| ein Link eine Handlungsaufforderung ist, z. B. „Leistungen ansehen“ im Hero (design-ux:INT-06) | viele gleichrangige Ziele nebeneinander stehen, z. B. eine Linkliste | Liste oder Navigation |
| eine Handlung über ein bekanntes Icon verständlich ist (`icon-only`) | das Icon nicht allgemein bekannt ist (design-ux:ICO-03) | Variante mit Text |
| — | eine zurückhaltende Textaktion mit Unterstreichung gebraucht wird | Komponente `button-link` (eigene Spezifikation, BUTTON-OP-09) |
| — | eine kompakte Aktion in dichten Bereichen gebraucht wird | Komponente `button-small` (eigene Spezifikation, BUTTON-OP-09) |

### 1.3 Umfang

**Enthalten:**
- 4 Varianten in Farbe: `primary`, `secondary`, `tertiary`, `ghost`
- 3 Varianten in der monochromen Ausprägung (`mono=true`): `primary`, `tertiary`, `ghost`
- 3 Inhaltsformen: `text`, `icon-left`, `icon-only`
- Zustände `default`, `hover`, `active`, `disabled` (in Figma) sowie `focus` und `loading` (exemplarisch ergänzt, Abschnitt 1.7)
- Zwei Farbmodi: `default` für helle Flächen, `on-color` für dunkle Flächen (design-ux:COL-06)
- Zwei Arten: **Aktion** und **Link im Button-Stil** (Abschnitt 1.8)

**Nicht enthalten:**
- Variante `success`: zurückgestellt, wird separat geklärt (BUTTON-OP-03). Darf bis dahin nicht verwendet werden.
- Größenvarianten. Für kompakte Aktionen gibt es die eigene Komponente `button-small`.
- Icon rechts vom Text
- Button-Gruppen und geteilte Buttons

### 1.4 Designreferenz

- **Figma:** siehe Kopfbereich
- **Seite / Frames:** Komponentenset „Button“, ohne `success` 84 Kombinationen je Farbmodus

**Eigenschaften in Figma:**

| Eigenschaft | Werte | Bedeutung |
|---|---|---|
| `mono` | `false`, `true` | Farbige oder monochrome Ausprägung |
| `content` | `text`, `icon-left`, `icon-only` | Inhaltsform |
| `variant` | `primary`, `secondary`, `tertiary`, `ghost` (`success` zurückgestellt) | Gestalterische Variante |
| `state` | `default`, `hover`, `active` | Interaktionszustand. `focus` und `loading` fehlen in Figma (BUTTON-OP-02). |
| `disabled` | `false`, `true` | Inaktiv (nur mit `state=default` kombiniert) |
| Farbmodus (Variablen-Modus) | `default`, `on-color` | Helle oder dunkle Fläche |

Ob ein Button eine Aktion oder ein Link ist, ist keine Figma-Eigenschaft. Beide sehen gleich aus und unterscheiden sich im Verhalten (Abschnitt 1.8).

### 1.5 Anatomie

| Teil | Pflicht / optional | Beschreibung | Tokens |
|---|---|---|---|
| Container | Pflicht | Fläche mit Kontur, feste Höhe, Breite passt sich dem Inhalt an | `button.background.*`, `button.border.*` (Farben), `button.radii.default`, `button.border.default` (Breite) |
| Label | Pflicht bei `text` und `icon-left` | Einzeilige Beschriftung | `utility.button`, `button.text.*` |
| Icon | Pflicht bei `icon-left` und `icon-only` | Icon links vom Label bzw. allein | `button.icon.*`, `size.100`, `size.150` |
| Innenabstände | Pflicht | Abstand zwischen Kontur, Icon und Label | `spacing.*` (Zuordnung laut Figma: `spacing.4xs`, `spacing.2xs`, `spacing.sm`, `spacing.md`) |
| Fokusring | Pflicht bei `focus` | Ring um den Container | `focus.*` (Abschnitt 1.7) |
| Ladeanzeige | Pflicht bei `loading` | Drehender Kreis an Stelle des Icons | `button.icon.*` (Abschnitt 1.7) |

Für `mono=true` gelten die gleichnamigen Tokens unter `button-mono.*`.

### 1.6 Varianten

Muster der Farb-Tokens: `button.{background|border|text|icon}.<variante>-<zustand>`, für `mono=true` `button-mono.…`. Die Werte hängen vom Farbmodus ab.

| Bezeichner | Zweck | Verwenden, wenn … | Figma |
|---|---|---|---|
| `primary` | Wichtigste Handlung einer Ansicht | es die eine Hauptaktion ist, höchstens einmal pro Ansicht (design-ux:UX-01) | [6044:2016](https://www.figma.com/design/5UJoWRZJ7iqmfixMGp3F9Z/TECE-Design-System?node-id=6044-2016) |
| `secondary` | Alternative mit weniger Gewicht (Vorschlag) | neben `primary` eine zweite Handlung angeboten wird | [6044:2032](https://www.figma.com/design/5UJoWRZJ7iqmfixMGp3F9Z/TECE-Design-System?node-id=6044-2032) |
| `tertiary` | Kontur ohne Füllung, weniger betont (Vorschlag) | eine Handlung sichtbar, aber nicht dominant sein soll | [6044:2048](https://www.figma.com/design/5UJoWRZJ7iqmfixMGp3F9Z/TECE-Design-System?node-id=6044-2048) |
| `ghost` | Nur Text bzw. Icon ohne Fläche (Vorschlag) | in dichten Bereichen, z. B. Kartenfuß, Werkzeugleisten | [12228:30045](https://www.figma.com/design/5UJoWRZJ7iqmfixMGp3F9Z/TECE-Design-System?node-id=12228-30045) |
| `mono=true` | Neutrale Ausprägung ohne Markenfarbe (Vorschlag) | {{Einsatzfall klären, BUTTON-OP-04}} | [12230:30404](https://www.figma.com/design/5UJoWRZJ7iqmfixMGp3F9Z/TECE-Design-System?node-id=12230-30404) |

### 1.7 Zustände

| Zustand | Gilt | Erwartetes Verhalten / Aussehen | Tokens |
|---|---|---|---|
| `default` | ja | Ruhezustand | `…-default` |
| `hover` | ja | Fläche dunkler (`primary`, `secondary`), Wechsel zur gefüllten Fläche (`tertiary`), leichte Hinterlegung (`ghost`). Nur Zusatzinformation (design-ux:INT-02). | `…-hover` |
| `focus` | ja | **Exemplarisch ergänzt**, siehe unten | `focus.*` |
| `active` | ja | Fläche dunkler als bei `hover`, solange der Button gedrückt wird | `…-active` |
| `disabled` | ja, nur für Aktionen | Zurückgenommene Fläche, Text und Icon. Links im Button-Stil haben keinen inaktiven Zustand (design-ux:INT-08). Inaktive Aktionen möglichst vermeiden (design-ux:STA-03). | `…-disabled` |
| `loading` | ja, nur für Aktionen | **Exemplarisch ergänzt**, siehe unten | siehe unten |
| `error` | nein, weil ein Button keinen Fehlerzustand hat. Fehler werden am Formular angezeigt. | — | — |
| `selected` | nein, weil der Button kein Umschalter ist | — | — |
| leer | nein, weil Label oder Icon Pflicht sind | — | — |

#### `focus` (exemplarisch, Vorschlag)

> In Figma als Zustand noch nicht gestaltet, die Tokens sind aber vorhanden. Diese Beschreibung ist die Vorgabe für die Gestaltung in Figma (BUTTON-OP-02).

- **Wann:** nur bei Bedienung per Tastatur, nicht bei Klick oder Tippen.
- **Aussehen:** Ein Ring umschließt den Container (design-ux:A11Y-02). Der Container selbst ändert sich nicht, er behält Farbe und Größe seines aktuellen Zustands.
- **Tokens:** Farbe `focus.color` im Farbmodus `default`, `focus.on-color` im Farbmodus `on-color`. Breite `focus.width`, Radius `focus.radius`, Abstand `focus.offset`.
- **Für alle Varianten gleich:** Der Fokusring ist unabhängig von `variant` und `mono`.
- **Kombination mit anderen Zuständen:** Fokus und Hover können gleichzeitig auftreten. Dann gilt die Hover-Fläche plus Fokusring.
- **Platz:** Der Ring verschiebt keine benachbarten Elemente und darf von umgebenden Containern nicht abgeschnitten werden.
- **Kontrast:** Zur Fläche um den Button erfüllt der Ring 3:1 (`focus.color` 5,20:1 auf `bg.default`, `focus.on-color` 16,98:1 auf `bg.brand-default`). Weil `focus.offset` 0 ist, liegt der Ring direkt an der Button-Fläche und hebt sich davon kaum ab (1,11:1 an `primary`). Empfehlung: Abstand einführen (design-ux:OP-20).

#### `loading` (exemplarisch, Vorschlag)

> In Figma noch nicht gestaltet. Gilt nur für Aktionen, die eine Wartezeit auslösen, z. B. das Absenden eines Formulars.

- **Wann:** wenn eine ausgelöste Aktion länger dauert als die Schwelle aus design-ux:FBK-02. Kürzere Wartezeiten zeigen keinen Ladezustand, damit die Anzeige nicht flackert.
- **Aussehen:**
  - `icon-left`: Die Ladeanzeige ersetzt das Icon, das Label bleibt.
  - `text`: Die Ladeanzeige steht links vom Label, wie bei `icon-left`. Der Button behält seine Breite aus dem Ruhezustand. (Vorschlag, alternativ Ladeanzeige mittig ohne Label)
  - `icon-only`: Die Ladeanzeige ersetzt das Icon.
- **Farben:** wie `default` der jeweiligen Variante, nicht wie `disabled`. Die Ladeanzeige hat die Icon-Farbe der Variante (`button.icon.<variante>-default`). Die Tokens `loader.*` gehören der eigenständigen Ladeanzeige und sind auf farbigen Buttons nicht geeignet (TOK-04).
- **Größe:** Breite und Höhe ändern sich nicht (design-ux:FBK-02, Layout bleibt stabil).
- **Verhalten:** Der Button lässt sich nicht erneut auslösen, behält aber den Fokus. Hover und Active werden nicht angezeigt.
- **Bewegung:** Die Ladeanzeige dreht sich. Bei reduzierter Bewegung pulsiert sie stattdessen langsam (design-ux:MOT-03).
- **Ende:** Nach Abschluss kehrt der Button in `default` zurück, und das Ergebnis wird angezeigt (design-ux:FBK-01). Bei einem Fehler erscheint die Fehlermeldung am Formular.
- **Screenreader:** Beim Start wird „Wird geladen“ angesagt, beim Ende das Ergebnis.

### 1.8 Aktion und Link im Button-Stil

Beide sehen gleich aus. Ob ein Button eine Aktion oder ein Link ist, entscheidet seine Funktion (design-ux:INT-01).

| | Aktion | Link im Button-Stil |
|---|---|---|
| Funktion | löst etwas aus: absenden, öffnen, starten | führt zu einer anderen Seite, Stelle oder Datei |
| Beispiel-Label | „Angebot anfordern“, „Absenden“ | „Leistungen ansehen“, „Zur Karriereseite“ |
| Label beschreibt | die Handlung (design-ux:TXT-03) | das Ziel (design-ux:INT-07, TXT-04) |
| Icon `icon-left` | passend zur Handlung | Pfeil für interne Ziele. Externe Ziele und Dateien werden gekennzeichnet (design-ux:INT-04, INT-05, BUTTON-OP-08) |
| Zustände | alle aus 1.7 | ohne `disabled` und `loading` |
| In neuem Tab öffnen | nicht möglich | möglich (Kontextmenü, Mittelklick) |
| Screenreader | „…, Schaltfläche“ | „…, Link“ |
| Tastatur | Enter und Leertaste | Enter |

### 1.9 Verhalten bei Interaktion

| Aktion der Nutzer:innen | Ergebnis |
|---|---|
| Klick, Tippen oder Enter | Aktion wird ausgelöst bzw. Link wird geöffnet |
| Leertaste | Löst nur Aktionen aus. Bei Links scrollt die Seite (Browser-Standard). |
| Mehrfaches schnelles Auslösen einer Aktion | Aktion wird nur einmal ausgeführt, ggf. mit `loading` |
| Zeiger verlässt den Button vor dem Loslassen | nichts wird ausgelöst |
| Auslösen eines inaktiven Buttons | nichts passiert |

### 1.10 Verhalten bei wenig und viel Platz

- **Breakpoints:** Textstil `utility.button` und Abstände `spacing.*` passen sich je Breakpoint an (design-ux:TOK-09). Der Button braucht dafür keine eigenen Regeln.
- **Wenig Platz:** Die Breite richtet sich nach dem Inhalt. Reicht der Platz nicht, steht der Button in voller Breite des Containers. Das Label bricht nicht um. (Vorschlag)
- **Viel Platz:** Breite richtet sich nach dem Inhalt, der Button wird nicht gestreckt.
- **Mindest- und Höchstbreite:** Höhe einheitlich in allen Inhaltsformen, `icon-only` quadratisch. Höchstbreite: {{festlegen}}.

### 1.11 Barrierefreiheit

- **Was ist das Element für Nutzer:innen?** Eine Schaltfläche (Aktion) oder ein Link (Link im Button-Stil), siehe 1.8.
- **Klickfläche:** In Figma ist `icon-only` 48×48px groß, alle anderen sind mindestens 48px hoch. Erfüllt design-ux:INT-03. Bei kleineren Breakpoints muss das erhalten bleiben.

**Kontrast** (Text zur Fläche des Buttons, aus der Kontrastmatrix). Halbtransparente Flächen sind auf den Untergrund verrechnet.

Farbmodus `default` auf `bg.default`:

| Variante | `default` | `hover` | `active` | Bewertung |
|---|---|---|---|---|
| `primary` | 4,70:1 | 6,36:1 | 8,82:1 | erfüllt, `default` knapp |
| `secondary` | 6,78:1 | 9,31:1 | 12,67:1 | erfüllt |
| `tertiary` | 4,70:1 | 6,36:1 | 8,82:1 | erfüllt, `default` knapp |
| `ghost` | 4,70:1 | 5,21:1 | 5,84:1 | erfüllt, `default` knapp |
| `mono` `primary` | 8,68:1 | 7,91:1 | 6,78:1 | erfüllt |
| `mono` `tertiary` | 8,43:1 | 8,13:1 | 7,21:1 | erfüllt |
| `mono` `ghost` | 8,43:1 | 9,93:1 | 10,26:1 | erfüllt |

Farbmodus `on-color` auf `bg.brand-default` (in Klammern: auf `bg.brand-soft`):

| Variante | `default` | `hover` | `active` | Bewertung |
|---|---|---|---|---|
| `primary` | 4,70:1 | 6,36:1 | 8,82:1 | erfüllt, `default` knapp |
| `secondary` | 8,50:1 (4,96:1) | 6,07:1 (**3,89:1**) | **4,39:1** (**3,09:1**) | **verfehlt** bei Hover und Active (BUTTON-OP-10) |
| `tertiary` | 8,07:1 (4,88:1) | 10,19:1 | 15,41:1 | erfüllt |
| `ghost` | 8,07:1 (4,88:1) | 8,13:1 (4,73:1) | 8,50:1 (4,96:1) | erfüllt, auf `bg.brand-soft` knapp |
| `mono` `primary` | 8,43:1 | 9,92:1 | 10,24:1 | erfüllt |
| `mono` `tertiary` | 10,19:1 (5,85:1) | 7,40:1 | 8,25:1 | erfüllt |
| `mono` `ghost` | 10,19:1 (5,85:1) | 9,85:1 (5,51:1) | 8,50:1 (4,96:1) | erfüllt |

`disabled` liegt bei 1,86–2,44:1 und ist nach WCAG ausgenommen. Auf welchen dunklen Flächen `on-color` gilt, ist offen (design-ux:OP-22).

**Tastaturbedienung:**

| Taste | Aktion | Link im Button-Stil |
|---|---|---|
| Tab / Umschalt+Tab | Fokus setzen bzw. weitergeben. Inaktive Buttons werden übersprungen. | Fokus setzen bzw. weitergeben |
| Enter | löst aus | öffnet das Ziel |
| Leertaste | löst aus | keine Wirkung auf den Link |

**Fokus:** Der Fokus bleibt nach dem Auslösen einer Aktion auf dem Button, auch während `loading`. Öffnet die Aktion einen Dialog, regelt dessen Spezifikation den Fokus.

**Screenreader:**

| Situation | Erwartete Ansage |
|---|---|
| Aktion mit Text erreicht | Label und Art, z. B. „Angebot anfordern, Schaltfläche“ |
| Link im Button-Stil erreicht | Label und Art, z. B. „Leistungen ansehen, Link“ |
| `icon-only` erreicht | Textalternative und Art, z. B. „Weiter, Schaltfläche“ (design-ux:ICO-02) |
| `icon-left` | nur das Label, das Icon wird nicht vorgelesen |
| inaktive Aktion | Label, Art und „nicht verfügbar“ |
| `loading` beginnt / endet | „Wird geladen“ / Ergebnis der Aktion |

### 1.12 Inhalte und Texte

| Textelement | Pflicht | Max. Länge | Regel / Beispiel | Quelle |
|---|---|---|---|---|
| Label (Aktion) | ja, außer `icon-only` | {{ca. 25}} Zeichen (Vorschlag) | Verb und Objekt: „Angebot anfordern“ (design-ux:TXT-03) | Redaktion / CMS |
| Label (Link) | ja, außer `icon-only` | {{ca. 25}} Zeichen (Vorschlag) | beschreibt das Ziel: „Leistungen ansehen“ (design-ux:INT-07) | Redaktion / CMS |
| Textalternative | ja bei `icon-only` | {{ca. 25}} Zeichen | beschreibt Handlung oder Ziel, nicht das Icon: „Weiter“, nicht „Pfeil“ | Redaktion / CMS |

- **Lange Texte:** Label bricht nicht um. Zu lange Labels werden in der Redaktion gekürzt, nicht automatisch abgeschnitten. (Vorschlag)
- **Dynamische Inhalte:** Das Label ändert sich während der Interaktion nicht, auch nicht bei `loading`.
- **Sprachen und Formate:** Deutsch, normale Groß- und Kleinschreibung, keine Versalien.

### 1.13 Do und Don't

| Do | Don't |
|---|---|
| Eine `primary`-Aktion pro Ansicht | Mehrere `primary`-Buttons nebeneinander |
| Label mit Verb: „Kontakt aufnehmen“ | „OK“, „Hier klicken“, „Mehr“ |
| Auf dunklen Flächen Farbmodus `on-color` verwenden | Buttons aus dem Modus `default` auf dunkle Flächen setzen |
| Link im Button-Stil für eine Handlungsaufforderung im Hero | Link im Button-Stil mitten im Fließtext |
| Link im Button-Stil mit Ziel im Label: „Stellenangebote ansehen“ | Aktion als Link umsetzen, weil sie „nur weiterführt“, obwohl sie etwas auslöst |
| `icon-only` nur mit bekannten Icons und Textalternative | `icon-only` mit erklärungsbedürftigem Icon |
| `primary` neben `secondary` | `primary` und `tertiary` nebeneinander, solange beide bei Hover gleich aussehen (BUTTON-OP-05) |

### 1.14 Guardrails und Ausnahmen

- **Besonders relevante Regeln:** design-ux:UX-01, TOK-04, TOK-08, COL-03, COL-06, INT-01 bis INT-08, STA-01, STA-03, FBK-02, MOT-03, A11Y-02, TXT-03, TXT-04, ICO-02, ICO-03
- **Ausnahmen:** keine
- **Konflikt mit Guardrails:** `tertiary` füllt sich im Modus `default` bei Hover rot. Das widerspricht design-ux:COL-03 (rote Fläche nur für die Primäraktion), siehe BUTTON-OP-05.

### 1.15 Akzeptanzkriterien

- [ ] Alle 84 Kombinationen aus Figma (ohne `success`) sind in beiden Farbmodi in der Dokumentation sichtbar und entsprechen Figma
- [ ] Auf dunklen Flächen wird der Farbmodus `on-color` verwendet, nie gemischt mit `default`
- [ ] `focus` und `loading` entsprechen Abschnitt 1.7 bzw. der Gestaltung in Figma, sobald vorhanden
- [ ] Jeder Button zeigt bei Tastaturfokus den Fokusring, auf hellen Flächen in `focus.color`, auf dunklen in `focus.on-color`
- [ ] Der Fokusring erscheint nicht bei Klick oder Tippen
- [ ] Aktionen: Enter und Leertaste lösen genau einmal aus
- [ ] Links im Button-Stil: Enter öffnet das Ziel, der Link lässt sich in einem neuen Tab öffnen, der Screenreader sagt „Link“
- [ ] Links im Button-Stil haben weder `disabled` noch `loading`
- [ ] Während `loading` ändern sich Breite und Höhe nicht, und ein erneutes Auslösen ist nicht möglich
- [ ] Bei reduzierter Bewegung dreht sich die Ladeanzeige nicht
- [ ] Inaktive Aktionen lassen sich nicht auslösen und werden per Tab übersprungen
- [ ] `icon-only` hat eine Textalternative, bei `icon-left` wird nur das Label vorgelesen
- [ ] Bei allen Breakpoints, 200 % Zoom und 320px Breite bleibt der Button vollständig nutzbar und mindestens 44px hoch

---

## 2. Technische Schnittstelle

**Verantwortet von:** Frontend

> Inhalt und Form nach den Guardrails in `frontend/`. Namen von Varianten und Zuständen MÜSSEN Abschnitt 1.6 und 1.7 entsprechen (README:IF-01). Abbildbar sein müssen: die Unterscheidung Aktion / Link im Button-Stil (1.8) und der Farbmodus (1.4).

- **Eingaben:** {{Frontend}}
- **Ausgaben / Ereignisse:** {{Frontend}}
- **Abhängigkeiten:** Icon-Komponente, Ladeanzeige
- **Technische Einschränkungen mit Auswirkung auf Nutzer:innen:** {{Frontend}}

---

## 3. Umsetzungsergebnis

**Verantwortet von:** Frontend

> Wird vor dem Statuswechsel zu `implemented` ausgefüllt.

### 3.1 Geliefertes Ergebnis

- **Kurzbeschreibung:**
- **Umgesetzte Varianten und Zustände:**
- **Verwendete Tokens:**
- **Angewendete Ausnahmen:**

### 3.2 Abweichungen

| Abweichung von Abschnitt 1 | Begründung | Auswirkung auf Akzeptanzkriterien | Abgestimmt mit / am |
|---|---|---|---|
| | | | |

### 3.3 Prüfung

- [ ] Allgemeine Abnahmekriterien (design-ux:DESIGN.md, Abschnitt 18) erfüllt
- [ ] Komponentenspezifische Akzeptanzkriterien (1.15) erfüllt oder Abweichung dokumentiert
- [ ] Alle Varianten und Zustände in der Dokumentation sichtbar (design-ux:SPEC-04)
- [ ] Dokumentation enthält einen Rückverweis auf diese Datei
- [ ] Design-Abnahme durch {{Name}} am {{Datum}}

---

## 4. Offene Fragen

| ID | Frage | Blockierend | Verantwortlich | Klären bis | Status |
|---|---|---|---|---|---|
| BUTTON-OP-01 | Token-Datei veraltet. Neuer Export eingespielt, alle 128 Button-Farben stimmen nach Korrektur der Alpha-Werte mit Figma überein. | — | — | — | erledigt |
| BUTTON-OP-02 | `focus` und `loading` sind hier exemplarisch beschrieben. Bestätigen und in Figma gestalten, inklusive Ladeanzeige. | ja | {{Design}} | {{Datum}} | offen |
| BUTTON-OP-03 | Variante `success`: Zweck und Einsatz werden separat geklärt. Bis dahin nicht Teil dieser Spezifikation. | nein | {{Design}} | {{Datum}} | zurückgestellt |
| BUTTON-OP-04 | Wofür ist `mono=true` gedacht? Die Frage nach Buttons für dunkle Flächen ist durch den Farbmodus `on-color` gelöst. | nein | {{Design}} | {{Datum}} | offen |
| BUTTON-OP-05 | `tertiary` sieht im Modus `default` bei Hover und Active genauso aus wie `primary`. Nutzer:innen verlieren die Unterscheidung, und die rote Fläche widerspricht design-ux:COL-03. Gewollt? | nein | {{Design}} | {{Datum}} | offen |
| BUTTON-OP-06 | `ghost` hat im Modus `default` im Ruhezustand keine Fläche, im inaktiven Zustand aber eine graue Fläche. Der inaktive Button wirkt damit auffälliger als der aktive. Gewollt? | nein | {{Design}} | {{Datum}} | offen |
| BUTTON-OP-07 | Text auf `primary`, `tertiary` und `ghost` erreicht im Ruhezustand 4,70:1 und erfüllt AA damit knapp. Jede Änderung am Rotton oder an Flächen (bei `tertiary` und `ghost` scheint der Untergrund durch) muss neu geprüft werden. | nein | {{Design}} | {{Datum}} | offen |
| BUTTON-OP-08 | Mit welchem Icon werden Links im Button-Stil auf externe Websites und Dateien gekennzeichnet (design-ux:INT-04, INT-05)? Braucht es dafür Icon rechts vom Text? | nein | {{Design}} | {{Datum}} | offen |
| BUTTON-OP-09 | Der Export enthält die eigenständigen Komponenten `button-link`, `button-small` und `button-control`. Für jede ist eine eigene Spezifikation nötig, und die Abgrenzung zum Button ist zu beschreiben. | nein | {{Design}} | {{Datum}} | offen |
| BUTTON-OP-10 | `secondary` im Modus `on-color` verfehlt bei Hover und Active 4,5:1 (bis 3,09:1 auf `bg.brand-soft`), weil die Fläche heller und der weiße Text schwächer wird. Farben anpassen oder Einsatz auf bestimmte dunkle Flächen beschränken (design-ux:OP-22). | ja | {{Design}} | {{Datum}} | offen |
| BUTTON-OP-11 | Der Export enthält `button.border.active` mit größerer Breite als `button.border.default`. In Figma ist bei `state=active` keine breitere Kontur sichtbar. Wird der Token verwendet? | nein | {{Design}} | {{Datum}} | offen |

---

## 5. Änderungsprotokoll

| Version | Datum | Änderung oder Entscheidung | Grund | Abgestimmt mit |
|---|---|---|---|---|
| 0.3.0 | 2026-12-10 | Auf neuen Token-Export umgestellt: Token-Namen aus der Token-Datei statt Figma-CSS-Variablen. Farbmodus `on-color` für dunkle Flächen aufgenommen, Kontraste für beide Modi neu berechnet. Fokus auf vorhandene `focus.*`-Tokens umgestellt (einfacher Ring statt zwei Ringe). BUTTON-OP-01 erledigt, OP-09 bis OP-11 neu. | Neuer Token-Export | — |
| 0.2.0 | 2026-12-10 | Variantennamen nach Figma. `focus` und `loading` exemplarisch ergänzt. Links im Button-Stil zugelassen (Abschnitt 1.8). `success` zurückgestellt. | Entscheidungen zu den offenen Fragen der Version 0.1.0 | {{Name}}, UX/CX |
| 0.1.0 | 2026-12-10 | Erste Fassung, aus Figma-Komponente „Button“ abgeleitet | Beispiel für die Vorlage | — |
