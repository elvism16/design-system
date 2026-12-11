# Prompt Book

Wiederverwendbare Aufträge für Claude. Platzhalter in `<spitzen Klammern>` vor dem Absenden ersetzen.

| Prompt | Wann |
|---|---|
| [1. Figma-Komponente analysieren](#1-figma-komponente-analysieren) | Vor der Spezifikation: Figma-Node untersuchen, Bestand im Repo prüfen, Spec-Entwurf ableiten |
| [2. Komponente umsetzen](#2-komponente-umsetzen) | Spezifikation hat Status `approved`, Komponente soll gebaut oder an die Spec angepasst werden |

---

## 1. Figma-Komponente analysieren

Beispiel: Banner.

```
Arbeite zunächst ausschließlich lesend.

1. Suche im Repository nach bestehenden Komponenten oder Patterns mit den Namen
   Banner, Alert, Notice oder vergleichbaren Bezeichnungen. Prüfe auch die Stories.
   Klassifiziere den Figma-Banner danach als neu, bestehend oder zu überarbeiten.

2. Untersuche diesen Figma-Node mit Figma MCP:
   https://www.figma.com/design/5UJoWRZJ7iqmfixMGp3F9Z/TECE-Design-System?node-id=5679-7317&t=odEcgyw9BOKTaAR5-1

3. Erfasse nur tatsächlich erkennbare Varianten, Zustände, Verhalten,
   responsive Regeln sowie Figma Variables, Collections, Modi und Aliase.
   Erfinde keine Varianten, Werte, Token-Namen oder Verhaltensweisen.

4. Vergleiche die Figma Variables mit den vorhandenen Token-JSONs im Repository.
   Erstelle eine Tabelle mit:
   Figma-Eigenschaft | Figma Variable/Collection/Mode/Wert |
   möglicher JSON-Pfad | erzeugte CSS-Variable |
   Status (Match/Abweichung/kein Mapping) | offene Entscheidung

Figma Variables sind die Quelle für gestaltete Variablen und Modi.
Die Repository-JSONs bleiben die freigegebene Quelle für Code-Token-Dateien.
Der bestehende Token-Build darf nicht entfernt oder verändert werden.

Erstelle daraus einen Entwurf der Implementierungsspezifikation.
Ändere keine Dateien und warte auf Freigabe.
```

---

## 2. Komponente umsetzen

> In Claude Code gibt es diesen Ablauf als Skill: `/komponente-umsetzen <komponente>` (`.claude/skills/komponente-umsetzen/`). Der Skill lässt das Ergebnis zusätzlich vom Subagent `abnahme-pruefer` (`.claude/agents/`) prüfen. Der Prompt unten ist für andere Werkzeuge oder für Einzelfälle gedacht.

**Voraussetzungen**

- Figma-Komponente ist fertig, Tokens sind exportiert (`tokens/source/`).
- Spezifikation liegt unter `docs/guardrails/design-ux/components/<komponente>.md` und hat den Status `approved` (design-ux:SPEC-01).

**Platzhalter**

| Platzhalter | Beispiel |
|---|---|
| `<Komponente>` | `Banner` (PascalCase, wie in Figma und Glossar) |
| `<komponente>` | `banner` (Dateiname der Spec, kebab-case) |
| `<Version>` | `0.2.0` (aus dem Kopfbereich der Spec) |
| `<Auftragsart>` | „neu umsetzen“ oder „bestehende Komponente gegen die Spec prüfen und Abweichungen beheben“ |

```
Komponente <Komponente>: <Auftragsart>.
Grundlage: docs/guardrails/design-ux/components/<komponente>.md, Version <Version>.

1. Lies die Guardrails nach docs/guardrails/README.md Abschnitt 9
   und die Figma-Komponente über die Nodes im Kopfbereich der Spec (Figma MCP).
   Ist der Status der Spec nicht approved, brich ab und melde das.

2. Zeig mir zuerst einen Plan. Ändere noch keine Dateien.
   - Schnittstelle der Komponente (Props mit Typen und Standardwerten)
   - Dateien, die angelegt oder geändert werden
   - verwendete Tokens, je Variante und Zustand
   - Abweichungen zwischen Spec, Figma und Tokens
   - offene Fragen, getrennt nach blockierend und nicht blockierend
   Warte auf meine Freigabe.

3. Nach Freigabe:
   - Komponente umsetzen
   - Stories für alle Varianten und Zustände, in beiden Farbmodi
     (design-ux:SPEC-04), mit realistischen Inhalten (design-ux:SPEC-05)
   - Tests für jedes Akzeptanzkriterium aus Abschnitt 1 der Spec
   - pnpm lint und pnpm test:ci müssen grün sein

4. Arbeite auf dem Branch component/<komponente> und öffne einen Pull Request.

5. Fülle Abschnitt 2 (Technische Schnittstelle) und Abschnitt 3
   (Umsetzungsergebnis) der Spec aus und trage code_path und storybook
   im Kopfbereich ein. Den Status setzt du NICHT auf implemented,
   das macht Design und UX nach der Abnahme.
   Alle anderen Abschnitte der Spec änderst du nicht.

6. Fasse im Pull Request zusammen (README:AGT-04, design-ux:AI-04):
   verwendete Tokens, umgesetzte Varianten und Zustände, Abweichungen von Figma,
   angewendete Ausnahmen, neue offene Punkte – jeweils mit Regel-ID.
```

**Frontend-Regeln bis zum Eintreffen von `docs/guardrails/frontend/`**

Solange es keine Frontend-Guardrails gibt, gelten diese Best Practices. Sie richten sich nach dem bestehenden Code (`src/components/Button`, `src/components/Banner`). Widerspricht eine Regel später den Frontend-Guardrails, gelten die Guardrails und dieser Abschnitt wird gelöscht.

- Ordnerstruktur je Komponente: `src/components/<Komponente>/` mit `<Komponente>.tsx`, `<Komponente>.module.css`, `<Komponente>.stories.tsx`, `<Komponente>.test.tsx`, `index.ts`.
- React mit TypeScript, Props als exportiertes Interface, keine `any`.
- Styles nur über CSS Modules und die CSS-Variablen aus `tokens/build/`. Keine festen Werte für Farbe, Abstand, Radius, Schrift (design-ux:SRC-01).
- Semantisches HTML zuerst (`button` für Aktionen, `a` für Links), ARIA nur wo HTML nicht reicht.
- Varianten, Zustände und Props heißen wie in Spec und Figma (README:IF-01).
- Tests mit Vitest und Testing Library, Bedienung über `userEvent` (Tastatur und Maus). Barrierefreiheit zusätzlich über das Storybook-Addon a11y prüfen.
- Keine neuen Abhängigkeiten ohne Rückfrage.
- Was hier und in der Spec nicht geregelt ist, wird erfragt, nicht selbst festgelegt (README:AGT-01).
