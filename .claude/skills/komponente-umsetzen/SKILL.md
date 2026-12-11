---
name: komponente-umsetzen
description: Setzt eine Komponente des TECE Design Systems nach ihrer freigegebenen Spezifikation in docs/guardrails/design-ux/components/ um oder passt eine bestehende Komponente an die Spezifikation an. Verwenden bei Aufträgen wie „Setze den Banner um“, „Baue die Komponente X“ oder „Prüfe den Button gegen die Spec und behebe Abweichungen“.
argument-hint: <komponente> [neu | anpassen]
---

# Komponente umsetzen

Auftrag: `$ARGUMENTS`

Dieser Skill legt nur den **Ablauf** fest. Alle Regeln stehen in `docs/guardrails/`. Sie werden hier nicht wiederholt (README:USE-03). Bei Widersprüchen gelten die Guardrails.

## 0. Auftrag klären

- `<komponente>` ist der Dateiname der Spezifikation in kebab-case, z. B. `banner`. Der Komponentenname in PascalCase steht im Kopfbereich der Spec (`component`).
- Auftragsart: `neu`, wenn es `src/components/<Komponente>/` noch nicht gibt, sonst `anpassen`. Ist das Argument nicht angegeben, aus dem Repository ableiten und im Plan nennen.
- Fehlt die Komponente im Argument, nachfragen. Nicht raten.

## 1. Lesen und Voraussetzungen prüfen

1. `docs/guardrails/README.md` lesen, danach die Dateien, die Abschnitt 9 für „Komponente umsetzen“ nennt.
2. Die Spezifikation `docs/guardrails/design-ux/components/<komponente>.md` vollständig lesen.
3. **Abbrechen und melden**, wenn
   - es keine Spezifikation gibt oder ihr `status` nicht `approved` ist (design-ux:SPEC-01),
   - es in Abschnitt 4 offene Fragen mit „Blockierend: ja“ gibt.
4. Die Figma-Nodes aus dem Kopfbereich der Spec über Figma MCP abrufen (Design-Kontext und, wo hilfreich, Screenshot). Ist Figma MCP nicht verfügbar, das melden und nur mit Spec und Tokens weiterarbeiten.
5. Die genannten Token-Namen in `tokens/source/` und die erzeugten CSS-Variablen in `tokens/build/` nachschlagen.
6. Bei `anpassen`: die bestehende Komponente mit Stories und Tests lesen.
7. **Frontend-Regeln:** Gibt es `docs/guardrails/frontend/`, gelten diese Regeln. Sonst gelten die Übergangsregeln im Abschnitt „Frontend-Regeln bis zum Eintreffen von `docs/guardrails/frontend/`“ in `prompt-book.md`.

## 2. Plan vorlegen und auf Freigabe warten

Noch keine Datei ändern. Den Plan in dieser Reihenfolge vorlegen:

1. **Auftragsart und Spec-Version**
2. **Schnittstelle:** Props mit Typen und Standardwerten. Namen von Varianten und Zuständen wie in Spec und Figma (README:IF-01)
3. **Dateien**, die angelegt oder geändert werden
4. **Tokens** je Variante und Zustand, als Token-Name und CSS-Variable
5. **Abgleich Spec, Figma und Tokens:** jede Abweichung mit Quelle. Figma gilt als Soll (design-ux:SRC-03)
6. **Testplan:** je Akzeptanzkriterium aus Abschnitt 1 der Spec, wie es geprüft wird (Unit-Test, Story-Test oder manuell)
7. **Offene Fragen**, getrennt nach blockierend und nicht blockierend

Dann anhalten und auf die Freigabe warten. Was weder in den Guardrails noch in der Spec geregelt ist, wird erfragt, nicht festgelegt (README:AGT-01, design-ux:AI-02).

## 3. Umsetzen (nach Freigabe)

1. Branch `component/<komponente>` vom aktuellen `main` anlegen.
2. Komponente umsetzen. Styles nur über Token-Variablen.
3. Stories für alle Varianten und Zustände in beiden Farbmodi, mit realistischen Inhalten (design-ux:SPEC-04, SPEC-05). Rückverweis auf die Spec in der Komponentendokumentation.
4. Tests für jedes Akzeptanzkriterium, das sich automatisiert prüfen lässt.
5. `pnpm lint` und `pnpm test:ci` ausführen. Beides muss fehlerfrei durchlaufen. Fehler beheben, nicht überspringen.

## 4. Prüfen lassen

Den Subagent `abnahme-pruefer` mit Komponente und Spec-Pfad aufrufen. Er prüft unabhängig gegen Spec und Guardrails.

- Jedes Ergebnis „nicht erfüllt“ beheben oder als Abweichung begründen.
- Danach erneut prüfen lassen, höchstens zwei Durchläufe. Was dann noch offen ist, kommt als offener Punkt in den Pull Request.

## 5. Spec nachführen

Nur diese Teile der Spec ändern, alles andere bleibt unverändert (README:AGT-03):

- Kopfbereich: `code_path` und `storybook`
- Abschnitt 2 „Technische Schnittstelle“
- Abschnitt 3 „Umsetzungsergebnis“: Ergebnis, Abweichungen, Prüfliste nach dem Bericht des Prüfers

Den Status **nicht** auf `implemented` setzen. Das macht Design und UX nach der Abnahme. Neue offene Punkte nicht in die Spec schreiben, sondern im Pull Request melden.

## 6. Pull Request

Branch pushen und Pull Request gegen `main` öffnen. Inhalt (README:AGT-04, design-ux:AI-04):

- Spec und Version
- verwendete Tokens
- umgesetzte Varianten und Zustände
- Abweichungen von Figma und Spec
- angewendete Ausnahmen
- neue offene Punkte
- Bericht des `abnahme-pruefer` als Tabelle

Regeln jeweils mit Regel-ID nennen. Nicht mergen.
