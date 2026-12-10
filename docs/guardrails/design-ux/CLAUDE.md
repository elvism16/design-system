# CLAUDE.md

Dieses Repository enthält das TECE Design System: Komponenten (React), Storybook und Design Tokens.

## Vor jedem Auftrag

1. `docs/guardrails/README.md` lesen.
2. Danach die Guardrails, die die Tabelle „Hinweise für Agenten“ (Abschnitt 9) für den Auftrag nennt.

Die Guardrails sind verbindlich. Was dort nicht geregelt ist, wird erfragt, nicht selbst festgelegt. Bei Widersprüchen anhalten und nachfragen.

## Wichtige Orte

| Ort | Inhalt | Ändern |
|---|---|---|
| `docs/guardrails/` | Guardrails je Bereich, Komponentenspezifikationen | nur mit ausdrücklichem Auftrag |
| `tokens/source/` | Design Tokens, Export aus Figma | nur mit ausdrücklichem Auftrag |
| `tokens/build/` | vom Token-Build erzeugt (`pnpm tokens`) | nie von Hand |

Diese Datei wiederholt bewusst keine Regeln. Alle Regeln stehen in `docs/guardrails/`.
