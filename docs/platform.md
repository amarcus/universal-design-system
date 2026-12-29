# Desktop and mobile

Every component has two size sets: desktop and mobile. Mobile sizes are larger for touch: controls are one step taller, paddings and corner radii grow, and a few components change their parts (for example, the toggle switch and section tab labels).

The sizes come from tokens in `css/tokens.css`, so components need no attributes or JavaScript to switch.

## How the mode is chosen

| Device | No attribute | `uds-platform="mobile"` | `uds-platform="desktop"` |
|---|---|---|---|
| Phone, tablet (touch is the main input) | mobile | mobile | desktop |
| Computer, touch laptop (mouse is the main input) | desktop | mobile | desktop |

Without the attribute the mode follows the device: `@media (pointer: coarse)` turns mobile on. Set the attribute on `<html>` to force a mode:

```html
<html uds-platform="mobile">
```

Hover styles are shown only on devices that can hover (`@media (hover: hover)`), whatever the mode.

## What changes on mobile

| Token | Desktop | Mobile |
|---|---|---|
| `--uds-control-height-small` / `-medium` / `-large` | 28 / 36 / 44 | 36 / 44 / 52 |
| `--uds-control-radius-small` / `-medium` / `-large` | 8 / 10 / 12 | 10 / 12 / 14 |
| `--uds-control-padding-small` / `-medium` / `-large` | 4 / 8 / 12 | 8 / 12 / 16 |
| `--uds-padding-extra-small` | 2 | 4 |
| `--uds-tag-height-*`, `--uds-tag-padding-*`, `--uds-tag-icon`, `--uds-tag-remove-*` | 20–28 | 28–36, icons 20 |
| `--uds-tabs-height-panel`, `--uds-tabs-icon` | 20, 16 | 28, 20 |
| `--uds-tabs-font-size-section` / `-panel` | 14 / 12 | 16 / 14 |
| `--uds-toggle-height-*` | 28 / 36 / 44 | 36 / 44 / 52 |
| `--uds-toggle-track-*`, `--uds-toggle-knob-*` | 28–44 × 16–24, knob 12–20 | 48 × 28, knob 24 |

All other tokens are the same on both platforms.

## Changing mobile values

Mobile values are written twice in `css/tokens.css`: in the `@media (pointer: coarse)` block (automatic mode) and in the `:root[uds-platform="mobile"]` block (forced mode). Keep the two blocks identical.

## Storybook

The **Platform** toolbar switch sets the mode for the preview: `auto` follows the device, `desktop` and `mobile` set the attribute.
