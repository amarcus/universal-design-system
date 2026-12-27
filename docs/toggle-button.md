# Toggle button

The `uds-toggle-button` component is used for actions that can be switched on or off, such as view modes, toolbar options, formatting controls, filters, and compact preference controls.

It supports multiple visual variants, semantic types, sizes, labels, left icons, right icons, counters, disabled state, rounded shape, and optional scale-on-click behavior.

## Import

```html
<script type="module" src="dist/components/toggle-button/uds-toggle-button.js"></script>
```

## Basic usage

```html
<uds-toggle-button type="primary" size="medium" variant="fill">
    Action
</uds-toggle-button>
```

## With icons

Use the `icon` and `icon-right` slots to add icons before and after the label.

```html
<uds-toggle-button type="primary" size="medium" variant="fill">
    <i slot="icon" data-lucide="copy"></i>
    Action
    <i slot="icon-right" data-lucide="chevron-down"></i>
</uds-toggle-button>
```

## With counter

Use the `counter` attribute to display a small numeric badge inside the toggle button.

```html
<uds-toggle-button type="primary" size="medium" variant="fill" counter="3">
    Action
</uds-toggle-button>
```

## Icon-only toggle button

A toggle button can be used without a text label when the icon is clear and the surrounding context explains the action.

```html
<uds-toggle-button type="primary" size="medium" variant="fill">
    <i slot="icon" data-lucide="copy"></i>
</uds-toggle-button>
```

## With dropdown

Put a `uds-menu` or a `uds-list` into the `dropdown` slot. A click on the button opens the dropdown (the button becomes `active`), a click on an item closes it.

- With a **menu** (actions) the button fires `uds-action`.
- With a **list** (choosing a value) the button marks the item as selected, shows its label and fires `uds-select`.

```html
<uds-toggle-button type="secondary" variant="outline">
    Actions
    <uds-menu slot="dropdown">
        <uds-menu-section>
            <uds-menu-item value="duplicate">Duplicate</uds-menu-item>
            <uds-menu-item value="export">Export</uds-menu-item>
        </uds-menu-section>
    </uds-menu>
</uds-toggle-button>
```

## Types

The `type` attribute defines the semantic role and color treatment of the toggle button.

| Type | Description |
|---|---|
| `primary` | Main or default toggle button style |
| `secondary` | Lower-emphasis toggle button style |
| `danger` | Toggle button for risky, destructive, or warning-related options |

Example:

```html
<uds-toggle-button type="danger" size="medium" variant="fill">
    Delete mode
</uds-toggle-button>
```

## Variants

The `variant` attribute defines the visual style of the toggle button.

| Variant | Description |
|---|---|
| `fill` | High-emphasis toggle button with solid visual treatment |
| `outline` | Medium-emphasis toggle button with border treatment |
| `ghost` | Low-emphasis toggle button with transparent background |
| `text` | Minimal text-style toggle button |

Example:

```html
<uds-toggle-button type="primary" size="medium" variant="outline">
    Action
</uds-toggle-button>
```

## Sizes

The `size` attribute controls the height, padding, icon size, and typography of the toggle button.

| Size | Description |
|---|---|
| `small` | Compact toggle button for dense interfaces |
| `medium` | Default toggle button size |
| `large` | Larger toggle button for high-visibility actions or touch-friendly layouts |

Example:

```html
<uds-toggle-button type="primary" size="large" variant="fill">
    Action
</uds-toggle-button>
```

## States and options

### Active

The `active` attribute is the pressed (on) state. A click toggles it.

```html
<uds-toggle-button type="primary" size="medium" variant="fill" active>
    Action
</uds-toggle-button>
```

### Disabled

Use the `disabled` attribute when the toggle button is unavailable.

```html
<uds-toggle-button type="primary" size="medium" variant="fill" disabled>
    Action
</uds-toggle-button>
```

### Round

Use the `round` attribute for a more rounded visual treatment.

```html
<uds-toggle-button type="primary" size="medium" variant="fill" round>
    Action
</uds-toggle-button>
```

### Scale on click

Use the `scale` attribute to add a subtle pressed animation.

```html
<uds-toggle-button type="primary" size="medium" variant="fill" scale>
    Action
</uds-toggle-button>
```

## Attributes

| Attribute | Values | Default | Description |
|---|---|---|---|
| `type` | `primary`, `secondary`, `danger` | `primary` | Semantic type and color treatment |
| `variant` | `fill`, `outline`, `ghost`, `text` | `fill` | Visual style |
| `size` | `small`, `medium`, `large` | `medium` | Toggle button size |
| `active` | boolean | `false` | On state; with a dropdown, the dropdown is open |
| `disabled` | boolean | `false` | Disables the toggle button |
| `counter` | number/string | — | Optional counter badge |
| `round` | boolean | `false` | Makes the component more rounded |
| `scale` | boolean | `false` | Adds scale-on-click interaction |

## Slots

| Slot | Description |
|---|---|
| default | Toggle button label |
| `icon` | Left icon |
| `icon-right` | Right icon |
| `dropdown` | `uds-menu` or `uds-list` shown while the button is active |

## Events

| Event | Detail | Description |
|---|---|---|
| `uds-click` | `{ originalEvent }` | Fired when the button itself is clicked (after `active` is toggled) |
| `uds-action` | `{ originalEvent, type: 'menu', menu, item, value }` | A menu item in the dropdown was clicked |
| `uds-select` | `{ originalEvent, type: 'list', list, item, value, label }` | A list item in the dropdown was selected |

## Recommended usage

Use toggle buttons for controls that switch a mode, setting, filter, or toolbar option on and off.

Use a toggle button when the control behaves like a button but also represents a persistent state.

Use regular buttons for one-time actions such as Save, Submit, Delete, or Export.

Use a switch when the control represents a persistent setting, especially in forms or settings pages.

Use segmented buttons when users need to choose exactly one option from a compact set of mutually exclusive choices.

Use icon-only toggle buttons only when the icon is familiar or the context is obvious. Otherwise, include a label.

Use `danger` only for risky modes, not for ordinary destructive commands. For destructive commands, use a danger button or menu item instead.

Avoid placing too many visually strong toggle buttons in the same area. If several options are available, use lower-emphasis variants such as `ghost` or `text`.

## Examples

### Primary fill toggle button

```html
<uds-toggle-button type="primary" size="medium" variant="fill">
    Action
</uds-toggle-button>
```

### Secondary outline toggle button

```html
<uds-toggle-button type="secondary" size="medium" variant="outline">
    Action
</uds-toggle-button>
```

### Danger toggle button

```html
<uds-toggle-button type="danger" size="medium" variant="fill">
    Delete mode
</uds-toggle-button>
```

### Toggle button with icons and counter

```html
<uds-toggle-button type="primary" size="medium" variant="fill" counter="3">
    <i slot="icon" data-lucide="copy"></i>
    Action
    <i slot="icon-right" data-lucide="chevron-down"></i>
</uds-toggle-button>
```

### Icon-only toggle button

```html
<uds-toggle-button type="primary" size="medium" variant="ghost">
    <i slot="icon" data-lucide="copy"></i>
</uds-toggle-button>
```