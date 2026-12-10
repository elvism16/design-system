# Migration: Figma-Export → DTCG 2025.10

Quelle: `c42115aa-export.json` (Figma-Variables-Export, 6 Collections, 2.557 Einträge)
Ziel: Design Tokens Format Module 2025.10 und Resolver Module 2025.10
Geprüft mit: Terrazzo 2.11 (`tz check`), alle 8 Mode-Kombinationen fehlerfrei

## Dateistruktur

| Datei | Figma-Collection / Mode |
|---|---|
| `tece.resolver.json` | Resolver: Set `foundation`, Modifier `color-mode` und `breakpoint` |
| `primitives.tokens.json` | primitives / value |
| `base-color.tokens.json` | base-color / base |
| `specs-elements.tokens.json` | specs-elements / default |
| `color/{default,on-color}.tokens.json` | color |
| `breakpoint/{xl,lg,md,sm}.tokens.json` | breakpoint |
| `typography/{xl,lg,md,sm}.tokens.json` | typography (teilt sich den Modifier `breakpoint` mit breakpoint) |

Die Auflösungsreihenfolge ist foundation → color-mode (Default `default`) → breakpoint (Default `xl`).
Token-Namen und Referenzpfade sind unverändert geblieben.

## Typ-Mapping

| Figma | DTCG | Anzahl | Wert |
|---|---|---|---|
| color (Hex) | `color` | 1.493 | `{colorSpace: "srgb", components: [r,g,b], hex}` |
| float (Größen, Radii, Border, Spacing, Grid, Elevation, Font-Size) | `dimension` | 384 | `{value, unit: "px"}` |
| float (Font-Weight) | `fontWeight` | 217 | Zahl, z. B. 500 |
| string (Font-Style) | `fontWeight` | 217 | Keyword: `light`, `regular`, `medium`, `demi-bold`, `bold` |
| string (Font-Family) | `fontFamily` | 218 | String |
| float (`grid.columns`) | `number` | 4 | Zahl |
| string (TEXT_CONTENT) | – | 24 | Kein DTCG-Typ, siehe unten |

Aliase behalten ein explizites `$type`, das dem Typ des Ziel-Tokens entspricht.

## Figma-Metadaten

`$codeSyntax`, `$scopes`, `$hiddenFromPublishing` und `$libraryName` (falls nicht leer) liegen jetzt unter
`$extensions["com.figma"]`. Dort heißen sie `codeSyntax`, `scopes`, `hiddenFromPublishing` und `libraryName`.
`$collectionName` heißt dort `aliasCollection`.
Zusätzlich steht unter `com.figma` Folgendes:
- `type`: der ursprüngliche Figma-Typ (`float`/`string`), wenn er sich geändert hat
- `fontStyle`: der Figma-Stilname (z. B. „Demi Bold“), damit ein Rückweg nach Figma möglich ist
- `textContent` (auf Dateiebene in `primitives.tokens.json`): die 24 Platzhaltertexte aus `text-placeholder.*`

## Korrekturen (bitte prüfen)

Markiert unter `$extensions["com.tece.dtcg-migration"]`.

**Reparierte Referenzen (3):**
| Token | Vorher (existiert nicht) | Nachher |
|---|---|---|
| `banner.background.error` (default und on-color) | `{background.error-100}` | `{bg.error}` |
| `color.file.page-default` | `{color.neutral.950}` | `{color.neutral.900}` |

**Abgeleitete Alpha-Farben (32):** Diese Token hatten im Export keinen `$value`.
Abgeleitet aus der Basisfarbe der jeweiligen Stufe 0 und der Deckkraft aus dem Namen (z. B. `20` → 0.2):
- `color.alpha.light.*` = `color.neutral.50` (#f3f4f4)
- `color.alpha.dark.*` = `color.neutral.1000` (#181c24)
- `color.alpha.core.*` = `color.brand.800` (#12244b)

## Bewusst nicht umgesetzt

- **Composite `typography`:** DTCG verlangt dafür `lineHeight` und `letterSpacing`. Beides fehlt im Export, deshalb bleiben die Einzel-Token bestehen.
- **Composite `shadow`:** Für `elevation.*` fehlt `spread`. Die Einzelwerte für x, y und blur bleiben als `dimension` bestehen.
- **px → rem:** Alle Dimensionen bleiben in px, wie in Figma.
- **Gemischte Gruppen:** Die Gruppe `border` enthält Breiten aus primitives und Farben aus base-color. Einige Gruppen werden außerdem von mehreren Collections geteilt (`button`, `field`, `focus`, `navigation`, `data-table`). Das ist gültiges DTCG. Für mehr Klarheit wäre aber ein Namespace pro Collection sinnvoll, zum Beispiel `primitive.*` und `semantic.*`.

## Nachtrag 2026-12-10: Korrektur der Alpha-Farben

Die 32 abgeleiteten Alpha-Farben (`color.alpha.light.*`, `color.alpha.dark.*`, `color.alpha.core.*`) waren falsch berechnet.
Die Zahl im Namen ist in Figma die **Transparenz** in Prozent, nicht die Deckkraft:

- `alpha.light.0` = deckend (verweist auf `color.neutral.50`)
- `alpha.light.20` = Deckkraft 0,8
- `alpha.light.100` = vollständig transparent (wird von `bg.transparent` und `border.transparent` verwendet)

Formel: Deckkraft = 1 − Zahl / 100.

**Prüfung:** Alle 128 Farbvariablen der Figma-Komponente „Button“ (Node 6044:2015) wurden mit den Werten aus Figma verglichen. Vor der Korrektur wichen 47 ab, danach keine mehr (abgesehen von Rundungen um 1/255).

**Wichtig:** Die Korrektur wurde direkt in `primitives.tokens.json` vorgenommen und ist dort unter `$extensions["com.tece.dtcg-migration"].alpha-correction` vermerkt. Das Exportskript muss angepasst werden, sonst tritt der Fehler beim nächsten Export erneut auf (design-ux:OP-17).
