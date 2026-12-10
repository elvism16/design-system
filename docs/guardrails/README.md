---
name: "TECE – Projekt-Guardrails"
area: shared
version: "0.4.0"
status: draft               # draft | review | binding
owners:
  design-ux: "DESIGN"
  frontend: "FRONTEND"
  backend: "BACKEND"
last_reviewed: "{{2026-12-10}}"
---

# TECE – Projekt-Guardrails

## 1. Zweck

Dieses Repository enthält die verbindlichen Leitplanken (Guardrails) für das Projekt {{PROJEKTNAME}}. Jeder Projektbereich schreibt und pflegt seine eigenen Guardrails. Menschen, Agenten und Skills nutzen sie, um Aufträge korrekt umzusetzen.

Diese Datei regelt, was für alle Bereiche gemeinsam gilt: Aufbau, Verantwortung, Regelformat, Schnittstellen, Vorrang bei Konflikten, Änderungsprozess und gemeinsame Begriffe.

## 2. Aufbau

Die Guardrails liegen im Projekt-Repository `design-system`, unter `docs/guardrails/`. Pfade in diesem Dokument sind relativ zu `docs/guardrails/`, außer sie beginnen mit `/` (Wurzel des Repositorys).

```
/
├── CLAUDE.md                      # Einstieg für Claude Code, verweist auf diese Datei
├── .github/CODEOWNERS             # Freigabepflicht je Ordner
├── docs/guardrails/
│   ├── README.md                  # Diese Datei: gemeinsame Regeln und Glossar
│   ├── design-ux/
│   │   ├── DESIGN.md              # Guardrails Design System und UX
│   │   ├── contrast-matrix.md     # Freigegebene Farbkombinationen (erzeugt)
│   │   └── components/            # Spezifikationen je Komponente
│   ├── frontend/                  # Guardrails Frontend-Entwicklung
│   └── backend/                   # Guardrails Backend-Entwicklung
├── tokens/
│   ├── source/                    # Export aus Figma (DTCG 2025.10, Einstieg tece.resolver.json). Verantwortlich: Design und UX
│   └── build/                     # Vom Token-Build erzeugt. Nicht von Hand ändern. Verantwortlich: Frontend
└── scripts/build-tokens.mjs       # Token-Build. Verantwortlich: Frontend
```

## 3. Bereiche und Verantwortung

| Bereich | Ordner | Verantwortlich | Regelt | Regelt nicht |
|---|---|---|---|---|
| Design und UX | `design-ux/` | {{NAME}}, UX/CX | Gestaltung, Design Tokens, Verhalten aus Nutzersicht, Inhalte und Microcopy, Barrierefreiheit aus Nutzersicht, Komponentenspezifikationen | technische Umsetzung |
| Frontend | `frontend/` | {{NAME}} | Technologien, Code-Struktur, Umsetzung von Tokens und Komponenten, technische Barrierefreiheit, Tests, Komponentendokumentation als Werkzeug | Gestaltung und Verhalten aus Nutzersicht |
| Backend | `backend/` | {{NAME}} | Schnittstellen, Daten, Sicherheit, Betrieb | Darstellung und Texte gegenüber Nutzer:innen |
| Gemeinsam | `README.md`, `/CLAUDE.md`, `/.github/CODEOWNERS` | alle Bereichsverantwortlichen | diese Datei, Glossar | Inhalte der Bereiche |

- **REP-01** Jeder Bereich regelt nur seinen eigenen Zuständigkeitsbereich. Berührt eine Regel einen anderen Bereich, MUSS sie als Anforderung an das Ergebnis formuliert sein, nicht als Vorgabe zur Umsetzung.
  Beispiel: Design und UX legen fest „Text muss mit dem Browser-Zoom wachsen“. Wie das technisch erreicht wird, legt Frontend fest.

## 4. Gemeinsames Regelformat

**Schlüsselwörter** nach RFC 2119:

| Wort | Bedeutung |
|---|---|
| **MUSS** / **DARF NICHT** | Absolute Anforderung. Abweichung nur mit dokumentierter Ausnahme im jeweiligen Bereich. |
| **SOLL** / **SOLL NICHT** | Starke Empfehlung. Abweichung ist zu begründen. |
| **KANN** | Optional. |

- **FMT-01** Jede Regel hat eine ID, die innerhalb ihres Bereichs eindeutig ist (z. B. `COL-01`). Bereichsübergreifend wird sie mit Bereich angegeben: `design-ux:COL-01`, `frontend:…`, `backend:…`.
- **FMT-02** Jede Regel MUSS prüfbar sein. Lässt sich nicht entscheiden, ob ein Ergebnis eine Regel erfüllt, ist sie zu ungenau.
- **FMT-03** Jedes Guardrail-Dokument hat einen Kopfbereich mit `name`, `area`, `version`, `status`, `owner` und `last_reviewed` sowie ein Änderungsprotokoll.
- **FMT-04** Jedes Guardrail-Dokument führt eigene Abschnitte für Ausnahmen und offene Punkte.
- **FMT-05** Status: `draft` = in Arbeit, `review` = zur Abstimmung, `binding` = freigegeben. Regeln gelten in jedem Status. Der Status zeigt nur, wie gefestigt sie sind.
- **FMT-06** Versionen folgen dem Schema MAJOR.MINOR.PATCH: MAJOR = Regel entfernt oder verschärft, MINOR = Regel ergänzt, PATCH = Klarstellung ohne inhaltliche Änderung.

## 5. Schnittstellen zwischen den Bereichen

An diesen Stellen arbeiten mehrere Bereiche zusammen. Die Tabelle legt fest, wer was verantwortet.

| Thema | Inhaltlich (Was) | Technisch (Wie) | Weitere Beteiligte |
|---|---|---|---|
| Design Tokens | Design und UX: Namen, Rollen, Werte, freigegebene Kombinationen | Frontend: Export, Umwandlung, Ausgabe im Code | — |
| Komponenten | Design und UX: Aussehen, Varianten, Zustände, Verhalten, Texte | Frontend: Umsetzung, Schnittstelle der Komponente, Tests | — |
| Barrierefreiheit | Design und UX: Wahrnehmbarkeit, Kontraste, Fokus, Bedienbarkeit, Textalternativen | Frontend: Semantik, Unterstützung von Hilfstechnologien | Backend: zugängliche Fehlerinformationen, keine unnötigen Zeitlimits |
| Fehlerbehandlung | Design und UX: wie Fehler dargestellt und formuliert werden | Frontend: Zuordnung von Fehlern zur Darstellung | Backend: Fehler so liefern, dass sie Feldern und Ursachen zugeordnet werden können |
| Texte gegenüber Nutzer:innen | Design und UX: Sprachregeln (`design-ux` Abschnitt 14) | Frontend und Backend: keine eigenen Formulierungen | {{Redaktion}}: endgültige Inhalte |
| Wartezeiten | Design und UX: wann und wie Nutzer:innen Rückmeldung bekommen | Frontend und Backend: Leistungsziele | — |
| Datenschutz und Einwilligung | {{offen, R-OP-02}} | {{offen}} | {{Datenschutz / Recht}} |

- **IF-01** Namen von Komponenten, Varianten und Zuständen MÜSSEN in allen Bereichen dem Glossar (Abschnitt 10) entsprechen.
- **IF-02** Benötigt ein Bereich etwas von einem anderen, das dort nicht geregelt ist, wird es als offener Punkt im zuständigen Bereich erfasst, nicht selbst festgelegt.

## 6. Vorrang und Konflikte

Bei Widersprüchen gilt diese Reihenfolge:

1. Gesetzliche und vertragliche Anforderungen (z. B. Barrierefreiheit, Datenschutz)
2. Diese README
3. Die Guardrails des Bereichs, in dessen Zuständigkeit die Frage fällt (Abschnitt 3 und 5)
4. Detailspezifikationen innerhalb eines Bereichs, soweit dessen Guardrails das vorsehen

- **CON-01** Widersprechen sich Guardrails zweier Bereiche, gilt KEINE automatisch. Die Arbeit an der betroffenen Stelle wird angehalten und der Konflikt an beide Verantwortlichen gemeldet.
- **CON-02** Die Lösung eines Konflikts wird in beiden betroffenen Dokumenten nachgezogen und im Änderungsprotokoll vermerkt.

## 7. Änderungsprozess

- **CHG-01** Änderungen erfolgen ausschließlich über Merge Requests bzw. Pull Requests.
- **CHG-02** Änderungen in einem Bereichsordner brauchen die Freigabe der dort Verantwortlichen (`CODEOWNERS`). Änderungen an dieser README brauchen die Freigabe aller Bereichsverantwortlichen.
- **CHG-03** MAJOR-Änderungen MÜSSEN den anderen Bereichen vor dem Zusammenführen über {{Kanal}} angekündigt werden.
- **CHG-04** Freigegebene Stände des Repositorys werden mit einer Versionsmarke versehen. {{Rhythmus, z. B. pro Sprint}}

## 8. Einbindung in Projekte

- **USE-01** Die Guardrails liegen im selben Repository wie der Code. Eine Änderung an einer Regel und die dazugehörige Änderung am Code SOLLEN im selben Pull Request erfolgen.
- **USE-02** Werden die Guardrails später von mehreren Projekten genutzt, werden sie in ein eigenes Repository ausgelagert. Projekte binden dann einen festen, freigegebenen Stand ein.
- **USE-03** Claude Code findet die Guardrails über `/CLAUDE.md`. Diese Datei verweist nur auf diese README und wiederholt keine Regeln.

## 9. Hinweise für Agenten

Agenten MÜSSEN vor jedem Auftrag diese README lesen und danach die Guardrails, die für den Auftrag nötig sind:

| Auftrag | Zu lesen |
|---|---|
| Komponente gestalten oder spezifizieren | `design-ux/DESIGN.md`, betroffene Spezifikation |
| Komponente umsetzen | `design-ux/DESIGN.md`, betroffene Spezifikation, `frontend/` |
| Seite oder Template umsetzen | `design-ux/DESIGN.md`, `frontend/` |
| Texte, Fehlermeldungen, Microcopy | `design-ux/DESIGN.md` (Abschnitt 14) |
| Schnittstelle mit Rückmeldungen an Nutzer:innen | `backend/`, `design-ux/DESIGN.md` (Abschnitte 13 und 14) |
| Schnittstelle ohne Nutzerbezug | `backend/` |
| Design Tokens ändern | `design-ux/DESIGN.md` (Abschnitt 4), danach `frontend/` für den Token-Build |

- **AGT-01** Agenten handeln nur im Rahmen der Guardrails, die für den Auftrag gelten. Was dort nicht geregelt ist, wird nicht selbst festgelegt, sondern erfragt.
- **AGT-02** Bei Widersprüchen gilt CON-01: anhalten und nachfragen.
- **AGT-03** Guardrail-Dateien DÜRFEN NUR mit ausdrücklichem Auftrag geändert werden.
- **AGT-04** Jede Zusammenfassung MUSS die angewendeten Regeln, Ausnahmen und neuen offenen Punkte mit Regel-ID nennen (Format nach FMT-01).
- **AGT-05** Bereichsspezifische Agentenregeln (z. B. `design-ux:AI-01`) gelten zusätzlich.

## 10. Glossar

Verbindliche Begriffe für alle Bereiche. Bezeichner werden in Figma, Tokens, Spezifikationen und Code identisch verwendet.

| Begriff | Bezeichner | Bedeutung |
|---|---|---|
| Guardrail | — | Verbindliche, prüfbare Regel eines Bereichs |
| Design Token | — | Benannter Gestaltungswert aus `/tokens/source/` |
| Primitive | `primitives.tokens.json` | Token-Ebene mit Grundwerten (z. B. `color.*`, `size.*`, `radii.*`) |
| Basisfarbe | `bg.*`, `text.*`, `icon.*`, `border.*` | Farbe mit Rolle, z. B. Textfarbe oder Fläche |
| Komponenten-Token | z. B. `button.*`, `field.*` | Token für eine bestimmte Komponente |
| Farbmodus | `default`, `on-color` | Farbwerte für helle (`default`) bzw. dunkle Flächen (`on-color`) |
| Breakpoint | `sm`, `md`, `lg`, `xl` | Bildschirmbreiten, für die Abstände, Raster und Textstile eigene Werte haben |
| Komponente | PascalCase, z. B. `Button` | Wiederverwendbares Element mit Spezifikation in `design-ux/components/` |
| Variante | kebab-case, wie in Figma, z. B. `primary`, `secondary`, `tertiary`, `ghost` | Gestalterische Ausprägung einer Komponente. Maßgeblich ist die Benennung in Figma. |
| Primäraktion | `primary` | Wichtigste Handlungsaufforderung einer Ansicht |
| Sekundäraktion | `secondary` | Alternative zur Primäraktion mit gefüllter, neutraler Fläche |
| Tertiäraktion | `tertiary` | Weniger betonte Aktion mit Kontur ohne Füllung |
| Ghost | `ghost` | Aktion ohne Fläche und ohne Kontur |
| Link im Button-Stil | — | Link, der wie ein Button aussieht, sich aber wie ein Link verhält (design-ux:INT-06, INT-07) |
| Zustand | `default`, `hover`, `focus`, `active`, `disabled`, `loading`, `error`, `selected` | Darstellung einer Komponente je nach Interaktion oder Systemlage |
| Markenfläche | `bg.brand-*` | Fläche in Markenfarbe, z. B. Header, Footer. Dunkle Markenflächen verwenden den Farbmodus `on-color`. |
| Ausnahme | `EXC-…` | Dokumentierte, befristete Abweichung von einer MUSS-Regel |
| Offener Punkt | `OP-…` | Ungeklärte Frage, die vor der Umsetzung entschieden werden muss |
| {{weitere Fachbegriffe des Unternehmens}} | | |

## 11. Offene Punkte (bereichsübergreifend)

| ID | Thema | Beschreibung | Verantwortlich | Status |
|---|---|---|---|---|
| R-OP-01 | Weitere Bereiche | Gibt es eigene Guardrails für Redaktion, QA, Datenschutz und Recht? Wer verantwortet sie? | {{…}} | offen |
| R-OP-02 | Datenschutz und Einwilligung | Zuständigkeit für Consent, Tracking und Formulardaten klären | {{…}} | offen |
| R-OP-03 | Kommunikation | Kanal für Ankündigungen nach CHG-03 festlegen | {{…}} | offen |
| R-OP-04 | Einbindung | Mit USE-01 bis USE-03 geregelt. | — | erledigt |

## 12. Änderungsprotokoll

| Version | Datum | Änderung | Autor:in |
|---|---|---|---|
| 0.4.0 | 2026-12-10 | Ablage im Projekt-Repository `design-system` statt eigenem Repository: Aufbau (Abschnitt 2), Einbindung (Abschnitt 8) und Pfade angepasst. R-OP-04 erledigt. | {{…}} |
| 0.3.0 | 2026-12-10 | Glossar an neue Token-Struktur angepasst: Basisfarbe, Farbmodus, Breakpoint, Markenfläche | {{…}} |
| 0.2.0 | 2026-12-10 | Glossar an Figma-Benennung angepasst: Varianten `secondary`, `tertiary`, `ghost`, Zustand `active` statt `pressed`, Begriff „Link im Button-Stil“ ergänzt | {{…}} |
| 0.1.0 | {{JJJJ-MM-TT}} | Erste Fassung | {{…}} |
