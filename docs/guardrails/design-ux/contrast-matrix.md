# Kontrastmatrix

> **Generiert** aus dem Token-Export `tokens/source/` (DTCG 2025.10, mit korrigierten Alpha-Werten). Nicht manuell bearbeiten, sondern nach jedem Token-Export neu erzeugen.
> Berechnung nach WCAG 2.2 (relative Leuchtdichte). Halbtransparente Farben sind auf die jeweilige Fläche verrechnet. Grenzwerte: Text 4,5:1, große Schrift, Icons, Konturen und Fokus 3:1.

Nur Kombinationen mit ✅ sind freigegeben (design-ux:COL-01). Neue Kombinationen müssen in Figma angelegt, exportiert und hier geprüft werden.

**Annahme:** Der Farbmodus `on-color` wird auf dunklen Markenflächen verwendet. Geprüft auf `bg.brand-default` (dunkelste) und `bg.brand-soft` (hellste dunkle Markenfläche). Klärung: design-ux:OP-22.

**Ergebnis:** 300 Kombinationen geprüft, 16 verfehlt.

## Verfehlte Kombinationen

| Bereich | Vordergrund | Hintergrund | Kontrast | Mindestwert | Hinweis |
|---|---|---|---|---|---|
| Text auf hellen Flächen | `text.accent-default` | `bg.pale` | 4,22:1 | 4,5:1 |  |
| Text auf hellen Flächen | `text.brand-faint` | `bg.white` | 1,83:1 | 4,5:1 | nur dekorativ oder auf dunklen Flächen verwenden |
| Text auf hellen Flächen | `text.accent-subtle` | `bg.white` | 2,23:1 | 4,5:1 | nur dekorativ oder auf dunklen Flächen verwenden |
| Text auf hellen Flächen | `text.accent-faint` | `bg.white` | 1,60:1 | 4,5:1 | nur dekorativ oder auf dunklen Flächen verwenden |
| Text auf dunklen Flächen | `text.accent-subtle` | `bg.brand-soft` | 4,03:1 | 4,5:1 |  |
| Status | `text.error` | `bg.error` | 3,32:1 | 4,5:1 |  |
| Konturen | `border.default` | `bg.white` | 2,47:1 | 3:1 |  |
| Konturen | `border.subtle` | `bg.white` | 1,53:1 | 3:1 | nur dekorativ, nicht für Formularfelder |
| Konturen | `border.default` | `bg.default` | 2,25:1 | 3:1 |  |
| Konturen | `border.subtle` | `bg.default` | 1,39:1 | 3:1 | nur dekorativ, nicht für Formularfelder |
| Fokus | `focus.color` | `bg.brand-default` | 2,96:1 | 3:1 | auf dunklen Flächen focus.on-color verwenden |
| Fokus | `focus.color` | `bg.brand-soft` | 1,56:1 | 3:1 | auf dunklen Flächen focus.on-color verwenden |
| Fokus | `focus.color` | `bg.contrast` | 2,44:1 | 3:1 | auf dunklen Flächen focus.on-color verwenden |
| Button (button, Modus on-color) | `button.text.secondary-hover` | `button.background.secondary-hover` auf `bg.brand-soft` | 3,89:1 | 4,5:1 |  |
| Button (button, Modus on-color) | `button.text.secondary-active` | `button.background.secondary-active` auf `bg.brand-default` | 4,39:1 | 4,5:1 |  |
| Button (button, Modus on-color) | `button.text.secondary-active` | `button.background.secondary-active` auf `bg.brand-soft` | 3,09:1 | 4,5:1 |  |

## Text auf hellen Flächen

| Vordergrund | Hintergrund | Art | Kontrast | Mindestwert | Ergebnis | Hinweis |
|---|---|---|---|---|---|---|
| `text.primary` | `bg.white` | Text | 17,07:1 | 4,5:1 | ✅ erfüllt |  |
| `text.secondary` | `bg.white` | Text | 10,25:1 | 4,5:1 | ✅ erfüllt |  |
| `text.support` | `bg.white` | Text | 7,47:1 | 4,5:1 | ✅ erfüllt |  |
| `text.placeholder` | `bg.white` | Text | 7,47:1 | 4,5:1 | ✅ erfüllt |  |
| `text.link` | `bg.white` | Text | 10,25:1 | 4,5:1 | ✅ erfüllt |  |
| `text.link-hover` | `bg.white` | Text | 13,88:1 | 4,5:1 | ✅ erfüllt |  |
| `text.brand-default` | `bg.white` | Text | 15,22:1 | 4,5:1 | ✅ erfüllt |  |
| `text.brand-subtle` | `bg.white` | Text | 8,97:1 | 4,5:1 | ✅ erfüllt |  |
| `text.accent-default` | `bg.white` | Text | 5,18:1 | 4,5:1 | ✅ erfüllt |  |
| `text.accent-strong` | `bg.white` | Text | 7,00:1 | 4,5:1 | ✅ erfüllt |  |
| `text.error` | `bg.white` | Text | 6,77:1 | 4,5:1 | ✅ erfüllt |  |
| `text.disabled` | `bg.white` | Text (disabled) | 2,47:1 | — | — (ausgenommen) | WCAG-Ausnahme |
| `text.primary` | `bg.default` | Text | 15,49:1 | 4,5:1 | ✅ erfüllt |  |
| `text.secondary` | `bg.default` | Text | 9,31:1 | 4,5:1 | ✅ erfüllt |  |
| `text.support` | `bg.default` | Text | 6,78:1 | 4,5:1 | ✅ erfüllt |  |
| `text.placeholder` | `bg.default` | Text | 6,78:1 | 4,5:1 | ✅ erfüllt |  |
| `text.link` | `bg.default` | Text | 9,31:1 | 4,5:1 | ✅ erfüllt |  |
| `text.link-hover` | `bg.default` | Text | 12,60:1 | 4,5:1 | ✅ erfüllt |  |
| `text.brand-default` | `bg.default` | Text | 13,81:1 | 4,5:1 | ✅ erfüllt |  |
| `text.brand-subtle` | `bg.default` | Text | 8,14:1 | 4,5:1 | ✅ erfüllt |  |
| `text.accent-default` | `bg.default` | Text | 4,70:1 | 4,5:1 | ✅ erfüllt |  |
| `text.accent-strong` | `bg.default` | Text | 6,36:1 | 4,5:1 | ✅ erfüllt |  |
| `text.error` | `bg.default` | Text | 6,14:1 | 4,5:1 | ✅ erfüllt |  |
| `text.disabled` | `bg.default` | Text (disabled) | 2,25:1 | — | — (ausgenommen) | WCAG-Ausnahme |
| `text.primary` | `bg.pale` | Text | 13,90:1 | 4,5:1 | ✅ erfüllt |  |
| `text.secondary` | `bg.pale` | Text | 8,35:1 | 4,5:1 | ✅ erfüllt |  |
| `text.support` | `bg.pale` | Text | 6,08:1 | 4,5:1 | ✅ erfüllt |  |
| `text.placeholder` | `bg.pale` | Text | 6,08:1 | 4,5:1 | ✅ erfüllt |  |
| `text.link` | `bg.pale` | Text | 8,35:1 | 4,5:1 | ✅ erfüllt |  |
| `text.link-hover` | `bg.pale` | Text | 11,31:1 | 4,5:1 | ✅ erfüllt |  |
| `text.brand-default` | `bg.pale` | Text | 12,40:1 | 4,5:1 | ✅ erfüllt |  |
| `text.brand-subtle` | `bg.pale` | Text | 7,30:1 | 4,5:1 | ✅ erfüllt |  |
| `text.accent-default` | `bg.pale` | Text | 4,22:1 | 4,5:1 | ❌ verfehlt |  |
| `text.accent-strong` | `bg.pale` | Text | 5,70:1 | 4,5:1 | ✅ erfüllt |  |
| `text.error` | `bg.pale` | Text | 5,51:1 | 4,5:1 | ✅ erfüllt |  |
| `text.disabled` | `bg.pale` | Text (disabled) | 2,02:1 | — | — (ausgenommen) | WCAG-Ausnahme |
| `text.brand-faint` | `bg.white` | Text | 1,83:1 | 4,5:1 | ❌ verfehlt | nur dekorativ oder auf dunklen Flächen verwenden |
| `text.accent-subtle` | `bg.white` | Text | 2,23:1 | 4,5:1 | ❌ verfehlt | nur dekorativ oder auf dunklen Flächen verwenden |
| `text.accent-faint` | `bg.white` | Text | 1,60:1 | 4,5:1 | ❌ verfehlt | nur dekorativ oder auf dunklen Flächen verwenden |

## Text auf dunklen Flächen

| Vordergrund | Hintergrund | Art | Kontrast | Mindestwert | Ergebnis | Hinweis |
|---|---|---|---|---|---|---|
| `text.on-color` | `bg.brand-default` | Text | 15,41:1 | 4,5:1 | ✅ erfüllt |  |
| `text.on-color-secondary` | `bg.brand-default` | Text | 8,07:1 | 4,5:1 | ✅ erfüllt |  |
| `text.brand-faint` | `bg.brand-default` | Text | 9,30:1 | 4,5:1 | ✅ erfüllt |  |
| `text.accent-subtle` | `bg.brand-default` | Text | 7,63:1 | 4,5:1 | ✅ erfüllt |  |
| `text.on-color` | `bg.brand-soft` | Text | 8,14:1 | 4,5:1 | ✅ erfüllt |  |
| `text.on-color-secondary` | `bg.brand-soft` | Text | 4,88:1 | 4,5:1 | ✅ erfüllt |  |
| `text.brand-faint` | `bg.brand-soft` | Text | 4,91:1 | 4,5:1 | ✅ erfüllt |  |
| `text.accent-subtle` | `bg.brand-soft` | Text | 4,03:1 | 4,5:1 | ❌ verfehlt |  |
| `text.on-color` | `bg.contrast` | Text | 12,67:1 | 4,5:1 | ✅ erfüllt |  |
| `text.on-color-secondary` | `bg.contrast` | Text | 7,03:1 | 4,5:1 | ✅ erfüllt |  |
| `text.brand-faint` | `bg.contrast` | Text | 7,65:1 | 4,5:1 | ✅ erfüllt |  |
| `text.accent-subtle` | `bg.contrast` | Text | 6,27:1 | 4,5:1 | ✅ erfüllt |  |

## Status

| Vordergrund | Hintergrund | Art | Kontrast | Mindestwert | Ergebnis | Hinweis |
|---|---|---|---|---|---|---|
| `text.primary` | `bg.success` | Text | 12,36:1 | 4,5:1 | ✅ erfüllt |  |
| `text.primary` | `bg.error` | Text | 8,38:1 | 4,5:1 | ✅ erfüllt |  |
| `text.primary` | `bg.warning` | Text | 12,82:1 | 4,5:1 | ✅ erfüllt |  |
| `text.error` | `bg.error` | Text | 3,32:1 | 4,5:1 | ❌ verfehlt |  |
| `text.error` | `bg.white` | Text | 6,77:1 | 4,5:1 | ✅ erfüllt |  |
| `icon.success` | `bg.white` | Icon | 5,83:1 | 3:1 | ✅ erfüllt |  |
| `icon.error` | `bg.white` | Icon | 6,77:1 | 3:1 | ✅ erfüllt |  |

## Konturen

| Vordergrund | Hintergrund | Art | Kontrast | Mindestwert | Ergebnis | Hinweis |
|---|---|---|---|---|---|---|
| `border.default` | `bg.white` | UI-Kontur | 2,47:1 | 3:1 | ❌ verfehlt |  |
| `border.strong` | `bg.white` | UI-Kontur | 6,11:1 | 3:1 | ✅ erfüllt |  |
| `border.subtle` | `bg.white` | UI-Kontur | 1,53:1 | 3:1 | ❌ verfehlt | nur dekorativ, nicht für Formularfelder |
| `border.default` | `bg.default` | UI-Kontur | 2,25:1 | 3:1 | ❌ verfehlt |  |
| `border.strong` | `bg.default` | UI-Kontur | 5,54:1 | 3:1 | ✅ erfüllt |  |
| `border.subtle` | `bg.default` | UI-Kontur | 1,39:1 | 3:1 | ❌ verfehlt | nur dekorativ, nicht für Formularfelder |

## Fokus

| Vordergrund | Hintergrund | Art | Kontrast | Mindestwert | Ergebnis | Hinweis |
|---|---|---|---|---|---|---|
| `focus.color` | `bg.white` | Fokus | 5,73:1 | 3:1 | ✅ erfüllt |  |
| `focus.color` | `bg.default` | Fokus | 5,20:1 | 3:1 | ✅ erfüllt |  |
| `focus.color` | `bg.pale` | Fokus | 4,67:1 | 3:1 | ✅ erfüllt |  |
| `focus.on-color` | `bg.brand-default` | Fokus | 16,98:1 | 3:1 | ✅ erfüllt |  |
| `focus.on-color` | `bg.brand-soft` | Fokus | 8,97:1 | 3:1 | ✅ erfüllt |  |
| `focus.on-color` | `bg.contrast` | Fokus | 13,96:1 | 3:1 | ✅ erfüllt |  |
| `focus.color` | `bg.brand-default` | Fokus | 2,96:1 | 3:1 | ❌ verfehlt | auf dunklen Flächen focus.on-color verwenden |
| `focus.color` | `bg.brand-soft` | Fokus | 1,56:1 | 3:1 | ❌ verfehlt | auf dunklen Flächen focus.on-color verwenden |
| `focus.color` | `bg.contrast` | Fokus | 2,44:1 | 3:1 | ❌ verfehlt | auf dunklen Flächen focus.on-color verwenden |
| `focus.color` | `button.background.primary-default` | Fokus (angrenzend) | 1,11:1 | 3:1 (AAA) | ⚠️ Empfehlung | Ring liegt ohne Abstand am Button (focus.offset = 0). Pflicht erst in WCAG 2.4.13 (AAA), siehe OP-20 |
| `focus.color` | `button.background.secondary-default` | Fokus (angrenzend) | 1,30:1 | 3:1 (AAA) | ⚠️ Empfehlung | Ring liegt ohne Abstand am Button (focus.offset = 0). Pflicht erst in WCAG 2.4.13 (AAA), siehe OP-20 |
| `focus.color` | `button.background.primary-hover` | Fokus (angrenzend) | 1,22:1 | 3:1 (AAA) | ⚠️ Empfehlung | Ring liegt ohne Abstand am Button (focus.offset = 0). Pflicht erst in WCAG 2.4.13 (AAA), siehe OP-20 |

## Button (button, Modus default)

| Vordergrund | Hintergrund | Art | Kontrast | Mindestwert | Ergebnis | Hinweis |
|---|---|---|---|---|---|---|
| `button.text.primary-default` | `button.background.primary-default` auf `bg.white` | Text | 4,70:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.primary-default` | `button.background.primary-default` auf `bg.white` | Icon | 4,70:1 | 3:1 | ✅ erfüllt |  |
| `button.text.primary-default` | `button.background.primary-default` auf `bg.default` | Text | 4,70:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.primary-default` | `button.background.primary-default` auf `bg.default` | Icon | 4,70:1 | 3:1 | ✅ erfüllt |  |
| `button.text.primary-hover` | `button.background.primary-hover` auf `bg.white` | Text | 6,36:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.primary-hover` | `button.background.primary-hover` auf `bg.white` | Icon | 6,36:1 | 3:1 | ✅ erfüllt |  |
| `button.text.primary-hover` | `button.background.primary-hover` auf `bg.default` | Text | 6,36:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.primary-hover` | `button.background.primary-hover` auf `bg.default` | Icon | 6,36:1 | 3:1 | ✅ erfüllt |  |
| `button.text.primary-active` | `button.background.primary-active` auf `bg.white` | Text | 8,82:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.primary-active` | `button.background.primary-active` auf `bg.white` | Icon | 8,82:1 | 3:1 | ✅ erfüllt |  |
| `button.text.primary-active` | `button.background.primary-active` auf `bg.default` | Text | 8,82:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.primary-active` | `button.background.primary-active` auf `bg.default` | Icon | 8,82:1 | 3:1 | ✅ erfüllt |  |
| `button.text.primary-disabled` | `button.background.primary-disabled` auf `bg.white` | Text | 2,02:1 | — | — (ausgenommen) |  |
| `button.icon.primary-disabled` | `button.background.primary-disabled` auf `bg.white` | Icon | 2,02:1 | — | — (ausgenommen) |  |
| `button.text.primary-disabled` | `button.background.primary-disabled` auf `bg.default` | Text | 2,02:1 | — | — (ausgenommen) |  |
| `button.icon.primary-disabled` | `button.background.primary-disabled` auf `bg.default` | Icon | 2,02:1 | — | — (ausgenommen) |  |
| `button.text.secondary-default` | `button.background.secondary-default` auf `bg.white` | Text | 6,78:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.secondary-default` | `button.background.secondary-default` auf `bg.white` | Icon | 6,78:1 | 3:1 | ✅ erfüllt |  |
| `button.text.secondary-default` | `button.background.secondary-default` auf `bg.default` | Text | 6,78:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.secondary-default` | `button.background.secondary-default` auf `bg.default` | Icon | 6,78:1 | 3:1 | ✅ erfüllt |  |
| `button.text.secondary-hover` | `button.background.secondary-hover` auf `bg.white` | Text | 9,31:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.secondary-hover` | `button.background.secondary-hover` auf `bg.white` | Icon | 9,31:1 | 3:1 | ✅ erfüllt |  |
| `button.text.secondary-hover` | `button.background.secondary-hover` auf `bg.default` | Text | 9,31:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.secondary-hover` | `button.background.secondary-hover` auf `bg.default` | Icon | 9,31:1 | 3:1 | ✅ erfüllt |  |
| `button.text.secondary-active` | `button.background.secondary-active` auf `bg.white` | Text | 12,67:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.secondary-active` | `button.background.secondary-active` auf `bg.white` | Icon | 12,67:1 | 3:1 | ✅ erfüllt |  |
| `button.text.secondary-active` | `button.background.secondary-active` auf `bg.default` | Text | 12,67:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.secondary-active` | `button.background.secondary-active` auf `bg.default` | Icon | 12,67:1 | 3:1 | ✅ erfüllt |  |
| `button.text.secondary-disabled` | `button.background.secondary-disabled` auf `bg.white` | Text | 2,02:1 | — | — (ausgenommen) |  |
| `button.icon.secondary-disabled` | `button.background.secondary-disabled` auf `bg.white` | Icon | 2,02:1 | — | — (ausgenommen) |  |
| `button.text.secondary-disabled` | `button.background.secondary-disabled` auf `bg.default` | Text | 2,02:1 | — | — (ausgenommen) |  |
| `button.icon.secondary-disabled` | `button.background.secondary-disabled` auf `bg.default` | Icon | 2,02:1 | — | — (ausgenommen) |  |
| `button.text.tertiary-default` | `button.background.tertiary-default` auf `bg.white` | Text | 5,18:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.tertiary-default` | `button.background.tertiary-default` auf `bg.white` | Icon | 5,18:1 | 3:1 | ✅ erfüllt |  |
| `button.text.tertiary-default` | `button.background.tertiary-default` auf `bg.default` | Text | 4,70:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.tertiary-default` | `button.background.tertiary-default` auf `bg.default` | Icon | 4,70:1 | 3:1 | ✅ erfüllt |  |
| `button.text.tertiary-hover` | `button.background.tertiary-hover` auf `bg.white` | Text | 6,36:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.tertiary-hover` | `button.background.tertiary-hover` auf `bg.white` | Icon | 6,36:1 | 3:1 | ✅ erfüllt |  |
| `button.text.tertiary-hover` | `button.background.tertiary-hover` auf `bg.default` | Text | 6,36:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.tertiary-hover` | `button.background.tertiary-hover` auf `bg.default` | Icon | 6,36:1 | 3:1 | ✅ erfüllt |  |
| `button.text.tertiary-active` | `button.background.tertiary-active` auf `bg.white` | Text | 8,82:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.tertiary-active` | `button.background.tertiary-active` auf `bg.white` | Icon | 8,82:1 | 3:1 | ✅ erfüllt |  |
| `button.text.tertiary-active` | `button.background.tertiary-active` auf `bg.default` | Text | 8,82:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.tertiary-active` | `button.background.tertiary-active` auf `bg.default` | Icon | 8,82:1 | 3:1 | ✅ erfüllt |  |
| `button.text.tertiary-disabled` | `button.background.tertiary-disabled` auf `bg.white` | Text | 2,02:1 | — | — (ausgenommen) |  |
| `button.icon.tertiary-disabled` | `button.background.tertiary-disabled` auf `bg.white` | Icon | 2,02:1 | — | — (ausgenommen) |  |
| `button.text.tertiary-disabled` | `button.background.tertiary-disabled` auf `bg.default` | Text | 2,02:1 | — | — (ausgenommen) |  |
| `button.icon.tertiary-disabled` | `button.background.tertiary-disabled` auf `bg.default` | Icon | 2,02:1 | — | — (ausgenommen) |  |
| `button.text.ghost-default` | `button.background.ghost-default` auf `bg.white` | Text | 5,18:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.ghost-default` | `button.background.ghost-default` auf `bg.white` | Icon | 5,18:1 | 3:1 | ✅ erfüllt |  |
| `button.text.ghost-default` | `button.background.ghost-default` auf `bg.default` | Text | 4,70:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.ghost-default` | `button.background.ghost-default` auf `bg.default` | Icon | 4,70:1 | 3:1 | ✅ erfüllt |  |
| `button.text.ghost-hover` | `button.background.ghost-hover` auf `bg.white` | Text | 5,73:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.ghost-hover` | `button.background.ghost-hover` auf `bg.white` | Icon | 5,73:1 | 3:1 | ✅ erfüllt |  |
| `button.text.ghost-hover` | `button.background.ghost-hover` auf `bg.default` | Text | 5,21:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.ghost-hover` | `button.background.ghost-hover` auf `bg.default` | Icon | 5,21:1 | 3:1 | ✅ erfüllt |  |
| `button.text.ghost-active` | `button.background.ghost-active` auf `bg.white` | Text | 6,40:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.ghost-active` | `button.background.ghost-active` auf `bg.white` | Icon | 6,40:1 | 3:1 | ✅ erfüllt |  |
| `button.text.ghost-active` | `button.background.ghost-active` auf `bg.default` | Text | 5,84:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.ghost-active` | `button.background.ghost-active` auf `bg.default` | Icon | 5,84:1 | 3:1 | ✅ erfüllt |  |
| `button.text.ghost-disabled` | `button.background.ghost-disabled` auf `bg.white` | Text | 2,02:1 | — | — (ausgenommen) |  |
| `button.icon.ghost-disabled` | `button.background.ghost-disabled` auf `bg.white` | Icon | 2,02:1 | — | — (ausgenommen) |  |
| `button.text.ghost-disabled` | `button.background.ghost-disabled` auf `bg.default` | Text | 2,02:1 | — | — (ausgenommen) |  |
| `button.icon.ghost-disabled` | `button.background.ghost-disabled` auf `bg.default` | Icon | 2,02:1 | — | — (ausgenommen) |  |

## Button (button-mono, Modus default)

| Vordergrund | Hintergrund | Art | Kontrast | Mindestwert | Ergebnis | Hinweis |
|---|---|---|---|---|---|---|
| `button-mono.text.primary-default` | `button-mono.background.primary-default` auf `bg.white` | Text | 8,68:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.primary-default` | `button-mono.background.primary-default` auf `bg.white` | Icon | 8,68:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.primary-default` | `button-mono.background.primary-default` auf `bg.default` | Text | 8,68:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.primary-default` | `button-mono.background.primary-default` auf `bg.default` | Icon | 8,68:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.primary-hover` | `button-mono.background.primary-hover` auf `bg.white` | Text | 7,91:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.primary-hover` | `button-mono.background.primary-hover` auf `bg.white` | Icon | 7,91:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.primary-hover` | `button-mono.background.primary-hover` auf `bg.default` | Text | 7,91:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.primary-hover` | `button-mono.background.primary-hover` auf `bg.default` | Icon | 7,91:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.primary-active` | `button-mono.background.primary-active` auf `bg.white` | Text | 6,78:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.primary-active` | `button-mono.background.primary-active` auf `bg.white` | Icon | 6,78:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.primary-active` | `button-mono.background.primary-active` auf `bg.default` | Text | 6,78:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.primary-active` | `button-mono.background.primary-active` auf `bg.default` | Icon | 6,78:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.primary-disabled` | `button-mono.background.primary-disabled` auf `bg.white` | Text | 1,88:1 | — | — (ausgenommen) |  |
| `button-mono.icon.primary-disabled` | `button-mono.background.primary-disabled` auf `bg.white` | Icon | 1,88:1 | — | — (ausgenommen) |  |
| `button-mono.text.primary-disabled` | `button-mono.background.primary-disabled` auf `bg.default` | Text | 1,86:1 | — | — (ausgenommen) |  |
| `button-mono.icon.primary-disabled` | `button-mono.background.primary-disabled` auf `bg.default` | Icon | 1,86:1 | — | — (ausgenommen) |  |
| `button-mono.text.tertiary-default` | `button-mono.background.tertiary-default` auf `bg.white` | Text | 8,97:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.tertiary-default` | `button-mono.background.tertiary-default` auf `bg.white` | Icon | 12,72:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.tertiary-default` | `button-mono.background.tertiary-default` auf `bg.default` | Text | 8,43:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.tertiary-default` | `button-mono.background.tertiary-default` auf `bg.default` | Icon | 11,74:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.tertiary-hover` | `button-mono.background.tertiary-hover` auf `bg.white` | Text | 8,01:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.tertiary-hover` | `button-mono.background.tertiary-hover` auf `bg.white` | Icon | 8,01:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.tertiary-hover` | `button-mono.background.tertiary-hover` auf `bg.default` | Text | 8,13:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.tertiary-hover` | `button-mono.background.tertiary-hover` auf `bg.default` | Icon | 8,13:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.tertiary-active` | `button-mono.background.tertiary-active` auf `bg.white` | Text | 6,97:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.tertiary-active` | `button-mono.background.tertiary-active` auf `bg.white` | Icon | 8,14:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.tertiary-active` | `button-mono.background.tertiary-active` auf `bg.default` | Text | 7,21:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.tertiary-active` | `button-mono.background.tertiary-active` auf `bg.default` | Icon | 8,43:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.tertiary-disabled` | `button-mono.background.tertiary-disabled` auf `bg.white` | Text | 1,88:1 | — | — (ausgenommen) |  |
| `button-mono.icon.tertiary-disabled` | `button-mono.background.tertiary-disabled` auf `bg.white` | Icon | 1,88:1 | — | — (ausgenommen) |  |
| `button-mono.text.tertiary-disabled` | `button-mono.background.tertiary-disabled` auf `bg.default` | Text | 1,86:1 | — | — (ausgenommen) |  |
| `button-mono.icon.tertiary-disabled` | `button-mono.background.tertiary-disabled` auf `bg.default` | Icon | 1,86:1 | — | — (ausgenommen) |  |
| `button-mono.text.ghost-default` | `button-mono.background.ghost-default` auf `bg.white` | Text | 8,97:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.ghost-default` | `button-mono.background.ghost-default` auf `bg.white` | Icon | 8,97:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.ghost-default` | `button-mono.background.ghost-default` auf `bg.default` | Text | 8,43:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.ghost-default` | `button-mono.background.ghost-default` auf `bg.default` | Icon | 8,43:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.ghost-hover` | `button-mono.background.ghost-hover` auf `bg.white` | Text | 10,76:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.ghost-hover` | `button-mono.background.ghost-hover` auf `bg.white` | Icon | 10,76:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.ghost-hover` | `button-mono.background.ghost-hover` auf `bg.default` | Text | 9,93:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.ghost-hover` | `button-mono.background.ghost-hover` auf `bg.default` | Icon | 9,93:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.ghost-active` | `button-mono.background.ghost-active` auf `bg.white` | Text | 11,24:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.ghost-active` | `button-mono.background.ghost-active` auf `bg.white` | Icon | 11,24:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.ghost-active` | `button-mono.background.ghost-active` auf `bg.default` | Text | 10,26:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.ghost-active` | `button-mono.background.ghost-active` auf `bg.default` | Icon | 10,26:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.ghost-disabled` | `button-mono.background.ghost-disabled` auf `bg.white` | Text | 1,88:1 | — | — (ausgenommen) |  |
| `button-mono.icon.ghost-disabled` | `button-mono.background.ghost-disabled` auf `bg.white` | Icon | 2,41:1 | — | — (ausgenommen) |  |
| `button-mono.text.ghost-disabled` | `button-mono.background.ghost-disabled` auf `bg.default` | Text | 1,86:1 | — | — (ausgenommen) |  |
| `button-mono.icon.ghost-disabled` | `button-mono.background.ghost-disabled` auf `bg.default` | Icon | 2,36:1 | — | — (ausgenommen) |  |

## Button (button, Modus on-color)

| Vordergrund | Hintergrund | Art | Kontrast | Mindestwert | Ergebnis | Hinweis |
|---|---|---|---|---|---|---|
| `button.text.primary-default` | `button.background.primary-default` auf `bg.brand-default` | Text | 4,70:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.primary-default` | `button.background.primary-default` auf `bg.brand-default` | Icon | 4,70:1 | 3:1 | ✅ erfüllt |  |
| `button.text.primary-default` | `button.background.primary-default` auf `bg.brand-soft` | Text | 4,70:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.primary-default` | `button.background.primary-default` auf `bg.brand-soft` | Icon | 4,70:1 | 3:1 | ✅ erfüllt |  |
| `button.text.primary-hover` | `button.background.primary-hover` auf `bg.brand-default` | Text | 6,36:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.primary-hover` | `button.background.primary-hover` auf `bg.brand-default` | Icon | 6,36:1 | 3:1 | ✅ erfüllt |  |
| `button.text.primary-hover` | `button.background.primary-hover` auf `bg.brand-soft` | Text | 6,36:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.primary-hover` | `button.background.primary-hover` auf `bg.brand-soft` | Icon | 6,36:1 | 3:1 | ✅ erfüllt |  |
| `button.text.primary-active` | `button.background.primary-active` auf `bg.brand-default` | Text | 8,82:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.primary-active` | `button.background.primary-active` auf `bg.brand-default` | Icon | 8,82:1 | 3:1 | ✅ erfüllt |  |
| `button.text.primary-active` | `button.background.primary-active` auf `bg.brand-soft` | Text | 8,82:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.primary-active` | `button.background.primary-active` auf `bg.brand-soft` | Icon | 8,82:1 | 3:1 | ✅ erfüllt |  |
| `button.text.primary-disabled` | `button.background.primary-disabled` auf `bg.brand-default` | Text | 2,44:1 | — | — (ausgenommen) |  |
| `button.icon.primary-disabled` | `button.background.primary-disabled` auf `bg.brand-default` | Icon | 2,44:1 | — | — (ausgenommen) |  |
| `button.text.primary-disabled` | `button.background.primary-disabled` auf `bg.brand-soft` | Text | 1,92:1 | — | — (ausgenommen) |  |
| `button.icon.primary-disabled` | `button.background.primary-disabled` auf `bg.brand-soft` | Icon | 1,92:1 | — | — (ausgenommen) |  |
| `button.text.secondary-default` | `button.background.secondary-default` auf `bg.brand-default` | Text | 8,50:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.secondary-default` | `button.background.secondary-default` auf `bg.brand-default` | Icon | 8,50:1 | 3:1 | ✅ erfüllt |  |
| `button.text.secondary-default` | `button.background.secondary-default` auf `bg.brand-soft` | Text | 4,96:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.secondary-default` | `button.background.secondary-default` auf `bg.brand-soft` | Icon | 4,96:1 | 3:1 | ✅ erfüllt |  |
| `button.text.secondary-hover` | `button.background.secondary-hover` auf `bg.brand-default` | Text | 6,07:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.secondary-hover` | `button.background.secondary-hover` auf `bg.brand-default` | Icon | 6,07:1 | 3:1 | ✅ erfüllt |  |
| `button.text.secondary-hover` | `button.background.secondary-hover` auf `bg.brand-soft` | Text | 3,89:1 | 4,5:1 | ❌ verfehlt |  |
| `button.icon.secondary-hover` | `button.background.secondary-hover` auf `bg.brand-soft` | Icon | 3,89:1 | 3:1 | ✅ erfüllt |  |
| `button.text.secondary-active` | `button.background.secondary-active` auf `bg.brand-default` | Text | 4,39:1 | 4,5:1 | ❌ verfehlt |  |
| `button.icon.secondary-active` | `button.background.secondary-active` auf `bg.brand-default` | Icon | 4,39:1 | 3:1 | ✅ erfüllt |  |
| `button.text.secondary-active` | `button.background.secondary-active` auf `bg.brand-soft` | Text | 3,09:1 | 4,5:1 | ❌ verfehlt |  |
| `button.icon.secondary-active` | `button.background.secondary-active` auf `bg.brand-soft` | Icon | 3,09:1 | 3:1 | ✅ erfüllt |  |
| `button.text.secondary-disabled` | `button.background.secondary-disabled` auf `bg.brand-default` | Text | 2,44:1 | — | — (ausgenommen) |  |
| `button.icon.secondary-disabled` | `button.background.secondary-disabled` auf `bg.brand-default` | Icon | 2,44:1 | — | — (ausgenommen) |  |
| `button.text.secondary-disabled` | `button.background.secondary-disabled` auf `bg.brand-soft` | Text | 1,92:1 | — | — (ausgenommen) |  |
| `button.icon.secondary-disabled` | `button.background.secondary-disabled` auf `bg.brand-soft` | Icon | 1,92:1 | — | — (ausgenommen) |  |
| `button.text.tertiary-default` | `button.background.tertiary-default` auf `bg.brand-default` | Text | 8,07:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.tertiary-default` | `button.background.tertiary-default` auf `bg.brand-default` | Icon | 8,07:1 | 3:1 | ✅ erfüllt |  |
| `button.text.tertiary-default` | `button.background.tertiary-default` auf `bg.brand-soft` | Text | 4,88:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.tertiary-default` | `button.background.tertiary-default` auf `bg.brand-soft` | Icon | 4,88:1 | 3:1 | ✅ erfüllt |  |
| `button.text.tertiary-hover` | `button.background.tertiary-hover` auf `bg.brand-default` | Text | 10,19:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.tertiary-hover` | `button.background.tertiary-hover` auf `bg.brand-default` | Icon | 10,19:1 | 3:1 | ✅ erfüllt |  |
| `button.text.tertiary-hover` | `button.background.tertiary-hover` auf `bg.brand-soft` | Text | 11,08:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.tertiary-hover` | `button.background.tertiary-hover` auf `bg.brand-soft` | Icon | 11,08:1 | 3:1 | ✅ erfüllt |  |
| `button.text.tertiary-active` | `button.background.tertiary-active` auf `bg.brand-default` | Text | 15,41:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.tertiary-active` | `button.background.tertiary-active` auf `bg.brand-default` | Icon | 15,41:1 | 3:1 | ✅ erfüllt |  |
| `button.text.tertiary-active` | `button.background.tertiary-active` auf `bg.brand-soft` | Text | 15,41:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.tertiary-active` | `button.background.tertiary-active` auf `bg.brand-soft` | Icon | 15,41:1 | 3:1 | ✅ erfüllt |  |
| `button.text.tertiary-disabled` | `button.background.tertiary-disabled` auf `bg.brand-default` | Text | 2,44:1 | — | — (ausgenommen) |  |
| `button.icon.tertiary-disabled` | `button.background.tertiary-disabled` auf `bg.brand-default` | Icon | 2,44:1 | — | — (ausgenommen) |  |
| `button.text.tertiary-disabled` | `button.background.tertiary-disabled` auf `bg.brand-soft` | Text | 1,92:1 | — | — (ausgenommen) |  |
| `button.icon.tertiary-disabled` | `button.background.tertiary-disabled` auf `bg.brand-soft` | Icon | 1,92:1 | — | — (ausgenommen) |  |
| `button.text.ghost-default` | `button.background.ghost-default` auf `bg.brand-default` | Text | 8,07:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.ghost-default` | `button.background.ghost-default` auf `bg.brand-default` | Icon | 8,07:1 | 3:1 | ✅ erfüllt |  |
| `button.text.ghost-default` | `button.background.ghost-default` auf `bg.brand-soft` | Text | 4,88:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.ghost-default` | `button.background.ghost-default` auf `bg.brand-soft` | Icon | 4,88:1 | 3:1 | ✅ erfüllt |  |
| `button.text.ghost-hover` | `button.background.ghost-hover` auf `bg.brand-default` | Text | 8,13:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.ghost-hover` | `button.background.ghost-hover` auf `bg.brand-default` | Icon | 8,13:1 | 3:1 | ✅ erfüllt |  |
| `button.text.ghost-hover` | `button.background.ghost-hover` auf `bg.brand-soft` | Text | 4,73:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.ghost-hover` | `button.background.ghost-hover` auf `bg.brand-soft` | Icon | 4,73:1 | 3:1 | ✅ erfüllt |  |
| `button.text.ghost-active` | `button.background.ghost-active` auf `bg.brand-default` | Text | 8,50:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.ghost-active` | `button.background.ghost-active` auf `bg.brand-default` | Icon | 8,50:1 | 3:1 | ✅ erfüllt |  |
| `button.text.ghost-active` | `button.background.ghost-active` auf `bg.brand-soft` | Text | 4,96:1 | 4,5:1 | ✅ erfüllt |  |
| `button.icon.ghost-active` | `button.background.ghost-active` auf `bg.brand-soft` | Icon | 4,96:1 | 3:1 | ✅ erfüllt |  |
| `button.text.ghost-disabled` | `button.background.ghost-disabled` auf `bg.brand-default` | Text | 2,44:1 | — | — (ausgenommen) |  |
| `button.icon.ghost-disabled` | `button.background.ghost-disabled` auf `bg.brand-default` | Icon | 2,44:1 | — | — (ausgenommen) |  |
| `button.text.ghost-disabled` | `button.background.ghost-disabled` auf `bg.brand-soft` | Text | 1,92:1 | — | — (ausgenommen) |  |
| `button.icon.ghost-disabled` | `button.background.ghost-disabled` auf `bg.brand-soft` | Icon | 1,92:1 | — | — (ausgenommen) |  |

## Button (button-mono, Modus on-color)

| Vordergrund | Hintergrund | Art | Kontrast | Mindestwert | Ergebnis | Hinweis |
|---|---|---|---|---|---|---|
| `button-mono.text.primary-default` | `button-mono.background.primary-default` auf `bg.brand-default` | Text | 8,43:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.primary-default` | `button-mono.background.primary-default` auf `bg.brand-default` | Icon | 8,43:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.primary-default` | `button-mono.background.primary-default` auf `bg.brand-soft` | Text | 8,43:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.primary-default` | `button-mono.background.primary-default` auf `bg.brand-soft` | Icon | 8,43:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.primary-hover` | `button-mono.background.primary-hover` auf `bg.brand-default` | Text | 9,92:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.primary-hover` | `button-mono.background.primary-hover` auf `bg.brand-default` | Icon | 9,92:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.primary-hover` | `button-mono.background.primary-hover` auf `bg.brand-soft` | Text | 10,25:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.primary-hover` | `button-mono.background.primary-hover` auf `bg.brand-soft` | Icon | 10,25:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.primary-active` | `button-mono.background.primary-active` auf `bg.brand-default` | Text | 10,24:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.primary-active` | `button-mono.background.primary-active` auf `bg.brand-default` | Icon | 10,24:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.primary-active` | `button-mono.background.primary-active` auf `bg.brand-soft` | Text | 11,13:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.primary-active` | `button-mono.background.primary-active` auf `bg.brand-soft` | Icon | 11,13:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.primary-disabled` | `button-mono.background.primary-disabled` auf `bg.brand-default` | Text | 2,44:1 | — | — (ausgenommen) |  |
| `button-mono.icon.primary-disabled` | `button-mono.background.primary-disabled` auf `bg.brand-default` | Icon | 2,44:1 | — | — (ausgenommen) |  |
| `button-mono.text.primary-disabled` | `button-mono.background.primary-disabled` auf `bg.brand-soft` | Text | 1,92:1 | — | — (ausgenommen) |  |
| `button-mono.icon.primary-disabled` | `button-mono.background.primary-disabled` auf `bg.brand-soft` | Icon | 1,92:1 | — | — (ausgenommen) |  |
| `button-mono.text.tertiary-default` | `button-mono.background.tertiary-default` auf `bg.brand-default` | Text | 10,19:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.tertiary-default` | `button-mono.background.tertiary-default` auf `bg.brand-default` | Icon | 12,63:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.tertiary-default` | `button-mono.background.tertiary-default` auf `bg.brand-soft` | Text | 5,85:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.tertiary-default` | `button-mono.background.tertiary-default` auf `bg.brand-soft` | Icon | 6,93:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.tertiary-hover` | `button-mono.background.tertiary-hover` auf `bg.brand-default` | Text | 7,40:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.tertiary-hover` | `button-mono.background.tertiary-hover` auf `bg.brand-default` | Icon | 7,40:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.tertiary-hover` | `button-mono.background.tertiary-hover` auf `bg.brand-soft` | Text | 7,59:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.tertiary-hover` | `button-mono.background.tertiary-hover` auf `bg.brand-soft` | Icon | 7,59:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.tertiary-active` | `button-mono.background.tertiary-active` auf `bg.brand-default` | Text | 8,25:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.tertiary-active` | `button-mono.background.tertiary-active` auf `bg.brand-default` | Icon | 10,24:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.tertiary-active` | `button-mono.background.tertiary-active` auf `bg.brand-soft` | Text | 8,87:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.tertiary-active` | `button-mono.background.tertiary-active` auf `bg.brand-soft` | Icon | 11,13:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.tertiary-disabled` | `button-mono.background.tertiary-disabled` auf `bg.brand-default` | Text | 2,44:1 | — | — (ausgenommen) |  |
| `button-mono.icon.tertiary-disabled` | `button-mono.background.tertiary-disabled` auf `bg.brand-default` | Icon | 2,44:1 | — | — (ausgenommen) |  |
| `button-mono.text.tertiary-disabled` | `button-mono.background.tertiary-disabled` auf `bg.brand-soft` | Text | 1,92:1 | — | — (ausgenommen) |  |
| `button-mono.icon.tertiary-disabled` | `button-mono.background.tertiary-disabled` auf `bg.brand-soft` | Icon | 1,92:1 | — | — (ausgenommen) |  |
| `button-mono.text.ghost-default` | `button-mono.background.ghost-default` auf `bg.brand-default` | Text | 10,19:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.ghost-default` | `button-mono.background.ghost-default` auf `bg.brand-default` | Icon | 10,19:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.ghost-default` | `button-mono.background.ghost-default` auf `bg.brand-soft` | Text | 5,85:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.ghost-default` | `button-mono.background.ghost-default` auf `bg.brand-soft` | Icon | 5,85:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.ghost-hover` | `button-mono.background.ghost-hover` auf `bg.brand-default` | Text | 9,85:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.ghost-hover` | `button-mono.background.ghost-hover` auf `bg.brand-default` | Icon | 9,85:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.ghost-hover` | `button-mono.background.ghost-hover` auf `bg.brand-soft` | Text | 5,51:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.ghost-hover` | `button-mono.background.ghost-hover` auf `bg.brand-soft` | Icon | 5,51:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.ghost-active` | `button-mono.background.ghost-active` auf `bg.brand-default` | Text | 8,50:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.ghost-active` | `button-mono.background.ghost-active` auf `bg.brand-default` | Icon | 8,50:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.ghost-active` | `button-mono.background.ghost-active` auf `bg.brand-soft` | Text | 4,96:1 | 4,5:1 | ✅ erfüllt |  |
| `button-mono.icon.ghost-active` | `button-mono.background.ghost-active` auf `bg.brand-soft` | Icon | 4,96:1 | 3:1 | ✅ erfüllt |  |
| `button-mono.text.ghost-disabled` | `button-mono.background.ghost-disabled` auf `bg.brand-default` | Text | 2,44:1 | — | — (ausgenommen) |  |
| `button-mono.icon.ghost-disabled` | `button-mono.background.ghost-disabled` auf `bg.brand-default` | Icon | 2,44:1 | — | — (ausgenommen) |  |
| `button-mono.text.ghost-disabled` | `button-mono.background.ghost-disabled` auf `bg.brand-soft` | Text | 1,92:1 | — | — (ausgenommen) |  |
| `button-mono.icon.ghost-disabled` | `button-mono.background.ghost-disabled` auf `bg.brand-soft` | Icon | 1,92:1 | — | — (ausgenommen) |  |
