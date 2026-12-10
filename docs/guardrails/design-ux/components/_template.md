---
component: "<Komponentenname>"        # PascalCase, identisch mit Figma und Glossar (design-ux:SPEC-03)
status: draft                          # draft | approved | implemented | deprecated
version: "0.1.0"
owner_design: "<Name>, Design und UX"
owner_frontend: "<Name>, Frontend"
figma:
  file: "<Link zur Figma-Datei>"
  nodes:                               # Direkte Links auf die Komponente und ihre Varianten
    - "<Link zum Frame / zur Komponente>"
storybook: ""                          # Nach Umsetzung ergänzen
code_path: ""                          # Nach Umsetzung ergänzen
depends_on: []                         # Verwendete Komponenten, z. B. ["Button", "Icon"]
approved_at: ""
implemented_at: ""
---

# <Komponentenname>

<!--
ANLEITUNG
- Kopie dieser Datei anlegen: design-ux/components/<komponente>.md (kebab-case, z. B. text-input.md).
- Platzhalter in <spitzen Klammern> ersetzen. Kommentare nach dem Ausfüllen löschen.
- Nicht zutreffende Abschnitte NICHT löschen, sondern mit „Nicht zutreffend“ und kurzer Begründung kennzeichnen.
- Keine Token-Werte eintragen, nur Token-Namen (design-ux:SRC-01).
- Jeder Abschnitt nennt, wer ihn verantwortet. Abschnitte anderer Bereiche werden von diesen ausgefüllt.
-->

## Status

| Status | Bedeutung | Wer setzt ihn |
|---|---|---|
| `draft` | Anforderung wird erstellt und abgestimmt. Darf NICHT umgesetzt werden. | Design und UX |
| `approved` | Abschnitt 1 ist freigegeben, es gibt keine blockierenden offenen Fragen. Umsetzung kann beginnen. | Design und UX, nach Abstimmung mit Frontend |
| `implemented` | Komponente ist umgesetzt, Abschnitt 3 ist ausgefüllt, Abweichungen sind abgestimmt, Design-Abnahme ist erfolgt. | Frontend, nach Abnahme durch Design und UX |
| `deprecated` | Komponente wird nicht mehr für neue Seiten verwendet. Nachfolger: <Name>. | Design und UX |

---

## 1. Anforderung

**Verantwortet von:** Design und UX

> Nach der Freigabe (`approved`) wird dieser Abschnitt nicht stillschweigend geändert. Jede Änderung wird im Änderungsprotokoll (Abschnitt 5) festgehalten und erneut abgestimmt.

### 1.1 Ziel und Nutzerproblem

- **Welches Problem löst die Komponente für Nutzer:innen?** <Beschreibung>
- **Wer verwendet sie?** <Zielgruppen aus design-ux:DESIGN.md, Abschnitt 3>
- **In welchem Kontext?** <Seitentypen, Situationen>
- **Welches Ergebnis sollen Nutzer:innen erreichen?** <Beschreibung>

### 1.2 Wann verwenden, wann nicht

| Verwenden, wenn … | Nicht verwenden, wenn … | Stattdessen |
|---|---|---|
| <Situation> | <Situation> | <andere Komponente> |

### 1.3 Umfang

**Enthalten:**
- <Funktion oder Anwendungsfall>

**Nicht enthalten:**
- <Abgrenzung oder Nicht-Ziel>

### 1.4 Designreferenz

- **Figma:** siehe Kopfbereich (`figma.file`, `figma.nodes`)
- **Seite / Frames:** <Namen>

<!-- Offene Designentscheidungen gehören nicht hierher, sondern in Abschnitt 4. -->

### 1.5 Anatomie

| Teil | Pflicht / optional | Beschreibung | Tokens |
|---|---|---|---|
| <z. B. Container> | Pflicht | <Beschreibung> | <z. B. `button.radii.default`> |
| <z. B. Label> | Pflicht | <Beschreibung> | <z. B. `utility.button`> |
| <z. B. Icon> | optional | <Beschreibung> | <z. B. `button.icon.primary-default`> |

### 1.6 Varianten

| Bezeichner | Zweck | Verwenden, wenn … | Figma |
|---|---|---|---|
| <z. B. `primary`> | <Beschreibung> | <Situation> | <Link> |

<!-- Bezeichner identisch mit Figma, Tokens und Glossar (README, Abschnitt 10). -->

### 1.7 Zustände

Bezeichner nach Glossar. Jeder Zustand wird ausgefüllt oder mit Begründung als nicht zutreffend markiert (design-ux:STA-01).

| Zustand | Gilt | Erwartetes Verhalten / Aussehen | Tokens |
|---|---|---|---|
| `default` | ja | <Beschreibung> | <Token-Namen> |
| `hover` | <ja / nein, weil …> | <Beschreibung> | <Token-Namen> |
| `focus` | <ja / nein, weil …> | Fokusring nach design-ux:A11Y-02 | `focus.*` |
| `active` | <ja / nein, weil …> | <Beschreibung> | <Token-Namen> |
| `disabled` | <ja / nein, weil …> | <Beschreibung> | <Token-Namen> |
| `loading` | <ja / nein, weil …> | <Beschreibung> | <Token-Namen> |
| `error` | <ja / nein, weil …> | <Beschreibung> | <Token-Namen> |
| `selected` | <ja / nein, weil …> | <Beschreibung> | <Token-Namen> |
| leer (keine Inhalte) | <ja / nein, weil …> | <Beschreibung> | <Token-Namen> |

### 1.8 Verhalten bei Interaktion

| Aktion der Nutzer:innen | Ergebnis |
|---|---|
| <z. B. Klick / Tippen> | <Beschreibung> |
| <z. B. Escape-Taste> | <Beschreibung> |

### 1.9 Verhalten bei wenig und viel Platz

<!-- Breakpoints sind noch nicht festgelegt (design-ux:OP-04). Verhalten bis dahin über den verfügbaren Platz beschreiben (design-ux:LAY-05). -->

- **Wenig Platz:** <Was ändert sich an Layout, Inhalt oder Interaktion?>
- **Viel Platz:** <Was ändert sich?>
- **Mindest- und Höchstbreite:** <Beschreibung oder nicht zutreffend>

### 1.10 Barrierefreiheit

- **Was ist das Element für Nutzer:innen?** <z. B. eine Aktion, ein Link, eine Navigation, ein Eingabefeld>
- **Kontrast:** Verwendete Farbkombinationen sind in `design-ux/contrast-matrix.md` freigegeben: <ja / Liste der Kombinationen>

**Tastaturbedienung** (design-ux:A11Y-03, A11Y-08):

| Taste | Wirkung |
|---|---|
| Tab | <Beschreibung> |
| <z. B. Enter / Leertaste> | <Beschreibung> |

**Fokus:** <Wohin geht der Fokus beim Öffnen, Schließen, nach einer Aktion?>

**Screenreader** (design-ux:A11Y-06, A11Y-08):

| Situation | Erwartete Ansage |
|---|---|
| Element erreicht | <Name und Art, z. B. „Angebot anfordern, Schaltfläche“> |
| Zustand ändert sich | <z. B. „ausgeklappt“, „Fehler: …“> |

### 1.11 Inhalte und Texte

| Textelement | Pflicht | Max. Länge | Regel / Beispiel | Quelle |
|---|---|---|---|---|
| <z. B. Label> | ja | <Zeichen> | <z. B. Verb + Objekt, design-ux:TXT-03> | <Redaktion / CMS / fest> |

- **Lange Texte:** <Umbruch, Kürzung oder Mehrzeiligkeit>
- **Dynamische Inhalte:** <Verhalten>
- **Sprachen und Formate:** <z. B. nur Deutsch; Datums- und Zahlenformate nach design-ux:TXT-07>

### 1.12 Do und Don't

| Do | Don't |
|---|---|
| <Beispiel, ggf. mit Figma-Link> | <Beispiel> |

### 1.13 Guardrails und Ausnahmen

- **Besonders relevante Regeln:** <z. B. design-ux:COL-03, design-ux:INT-01>
- **Ausnahmen:** <Keine / EXC-ID aus design-ux:DESIGN.md, Abschnitt 19>

### 1.14 Akzeptanzkriterien

Die allgemeinen Abnahmekriterien aus design-ux:DESIGN.md, Abschnitt 18, gelten immer. Hier nur komponentenspezifische Kriterien eintragen. Jedes Kriterium muss beobachtbar und prüfbar sein.

- [ ] <Verhalten: z. B. „Beim Absenden mit leeren Pflichtfeldern erscheint am ersten Feld eine Fehlermeldung, der Fokus springt dorthin.“>
- [ ] <Zustand>
- [ ] <Barrierefreiheit>
- [ ] <wenig / viel Platz>

---

## 2. Technische Schnittstelle

**Verantwortet von:** Frontend

> Inhalt und Form nach den Guardrails in `frontend/`. Design und UX geben hier nichts vor. Namen von Varianten und Zuständen MÜSSEN Abschnitt 1.6 und 1.7 entsprechen (README:IF-01).

- **Eingaben:** <nach frontend-Guardrails>
- **Ausgaben / Ereignisse:** <nach frontend-Guardrails>
- **Abhängigkeiten:** <nach frontend-Guardrails>
- **Technische Einschränkungen mit Auswirkung auf Nutzer:innen:** <Beschreibung. Jede Einschränkung, die Abschnitt 1 berührt, wird als offene Frage in Abschnitt 4 erfasst.>

---

## 3. Umsetzungsergebnis

**Verantwortet von:** Frontend. Abweichungen werden mit Design und UX abgestimmt.

> Vor dem Statuswechsel zu `implemented` ausfüllen.

### 3.1 Geliefertes Ergebnis

- **Kurzbeschreibung:** <Was wurde umgesetzt?>
- **Storybook:** siehe Kopfbereich
- **Code:** siehe Kopfbereich
- **Umgesetzte Varianten und Zustände:** <Liste>
- **Verwendete Tokens:** <Liste der Token-Namen>
- **Angewendete Ausnahmen:** <Keine / EXC-IDs>

### 3.2 Abweichungen

| Abweichung von Abschnitt 1 | Begründung | Auswirkung auf Akzeptanzkriterien | Abgestimmt mit / am |
|---|---|---|---|
| <Keine / Beschreibung> | | | |

### 3.3 Prüfung

- [ ] Allgemeine Abnahmekriterien (design-ux:DESIGN.md, Abschnitt 18) erfüllt
- [ ] Komponentenspezifische Akzeptanzkriterien (1.14) erfüllt oder Abweichung dokumentiert
- [ ] Alle Varianten und Zustände in der Dokumentation sichtbar (design-ux:SPEC-04)
- [ ] Dokumentation enthält einen Rückverweis auf diese Datei
- [ ] Design-Abnahme durch <Name> am <Datum>

---

## 4. Offene Fragen

Eine Komponente darf erst `approved` werden, wenn keine blockierende Frage mehr offen ist.

| ID | Frage | Blockierend | Verantwortlich | Klären bis | Status |
|---|---|---|---|---|---|
| <KOMPONENTE>-OP-01 | <Frage> | <ja / nein> | <Name> | <JJJJ-MM-TT> | offen |

---

## 5. Änderungsprotokoll

| Version | Datum | Änderung oder Entscheidung | Grund | Abgestimmt mit |
|---|---|---|---|---|
| 0.1.0 | <JJJJ-MM-TT> | Erste Fassung | — | — |
