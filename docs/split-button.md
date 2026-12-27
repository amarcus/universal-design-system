# Split button

The `uds-split-button` component combines a primary action with a secondary toggle action, usually for opening a menu with additional choices.

It supports multiple visual variants, semantic types, sizes, labels, left icons, right icons, counters, loading and disabled state for each side, a dropdown menu and rounded shape.

## Import

```html
<script type="module" src="dist/components/button/uds-button.js"></script>
<script type="module" src="dist/components/toggle-button/uds-toggle-button.js"></script>
<script type="module" src="dist/components/split-button/uds-split-button.js"></script>
```

## Basic usage

```html
<uds-split-button type="primary" size="medium" variant="fill">
    <uds-button>Action</uds-button>
    <uds-toggle-button>
        <i slot="icon-right" data-lucide="chevron-down"></i>
    </uds-toggle-button>
</uds-split-button>
```

## With left icon

Use the `icon` slot inside the left `uds-button` to add an icon before the main action label.

```html
<uds-split-button type="primary" size="medium" variant="fill">
    <uds-button>
        <i slot="icon" data-lucide="copy"></i>
        Action
    </uds-button>

    <uds-toggle-button>
        <i slot="icon-right" data-lucide="chevron-down"></i>
    </uds-toggle-button>
</uds-split-button>
```

## With counter

Use the `counter` attribute on the left `uds-button` to display a small numeric badge.

```html
<uds-split-button type="primary" size="medium" variant="fill">
    <uds-button counter="3">Action</uds-button>
    <uds-toggle-button>
        <i slot="icon-right" data-lucide="chevron-down"></i>
    </uds-toggle-button>
</uds-split-button>
```

## Types

The `type` attribute defines the semantic role and color treatment of the split button.

| Type | Description |
|---|---|
| `primary` | Main or default split button style |
| `secondary` | Lower-emphasis split button style |
| `danger` | Split button for destructive or risky actions |

## Variants

The `variant` attribute defines the visual style of the split button.

| Variant | Description |
|---|---|
| `fill` | High-emphasis split button with solid visual treatment |
| `outline` | Medium-emphasis split button with border treatment |
| `ghost` | Low-emphasis split button with transparent background |
| `text` | Minimal text-style split button |

## Sizes

The `size` attribute controls the height, padding, icon size, and typography of both parts of the split button.

| Size | Description |
|---|---|
| `small` | Compact split button for dense interfaces |
| `medium` | Default split button size |
| `large` | Larger split button for high-visibility actions or touch-friendly layouts |

## With dropdown menu

Put a `uds-menu` into the `dropdown` slot of the right `uds-toggle-button`. The toggle opens the menu and fires `uds-action` when an item is clicked (see Toggle button).

```html
<uds-split-button type="primary" size="medium" variant="fill">
    <uds-button>Save</uds-button>
    <uds-toggle-button>
        <i slot="icon-right" data-lucide="chevron-down"></i>
        <uds-menu slot="dropdown">
            <uds-menu-section section-type="actions">
                <uds-menu-item value="save-as" type="secondary">Save as…</uds-menu-item>
                <uds-menu-item value="duplicate" type="secondary">Duplicate</uds-menu-item>
            </uds-menu-section>
        </uds-menu>
    </uds-toggle-button>
</uds-split-button>
```

## States and options

`type`, `variant` and `size` are set on `uds-split-button` and passed to both sides. States are set on each side separately.

### Disabled side

Use `disabled` on the side that is unavailable.

```html
<uds-split-button type="primary" size="medium" variant="fill">
    <uds-button disabled>Action</uds-button>
    <uds-toggle-button>
        <i slot="icon-right" data-lucide="chevron-down"></i>
    </uds-toggle-button>
</uds-split-button>
```

### Loading

Use `loading` on the left `uds-button` when the primary action is being processed.

```html
<uds-split-button type="primary" size="medium" variant="fill">
    <uds-button loading>Saving</uds-button>
    <uds-toggle-button>
        <i slot="icon-right" data-lucide="chevron-down"></i>
    </uds-toggle-button>
</uds-split-button>
```

### Round

Use the `round` attribute for rounded outer corners.

```html
<uds-split-button type="primary" size="medium" variant="fill" round>
    <uds-button>Action</uds-button>
    <uds-toggle-button>
        <i slot="icon-right" data-lucide="chevron-down"></i>
    </uds-toggle-button>
</uds-split-button>
```

## Split button attributes

| Attribute | Values | Default | Description |
|---|---|---|---|
| `type` | `primary`, `secondary`, `danger` | `primary` | Semantic type, passed to both sides |
| `variant` | `fill`, `outline`, `ghost`, `text` | `fill` | Visual style, passed to both sides |
| `size` | `small`, `medium`, `large` | `medium` | Size, passed to both sides |
| `round` | boolean | `false` | Rounds the outer corners |

## Child components

| Component | Description |
|---|---|
| `uds-button` | Primary left-side action (`disabled`, `loading`, `counter`, `icon` slot) |
| `uds-toggle-button` | Right-side toggle (`disabled`, `icon-right` slot, `dropdown` slot) |

## Child button slots

| Slot | Description |
|---|---|
| default | Button label |
| `icon` | Left icon |
| `icon-right` | Right icon |

## Events

| Event | Detail | Description |
|---|---|---|
| `uds-click` | `{ originalEvent }` | The left button was clicked |
| `uds-toggle-click` | `{ originalEvent }` | The right toggle was clicked |

## Recommended usage

Use a split button when one action is primary, but related secondary actions are also available.

Use the left side for the most likely or default action.

Use the right side for opening a menu, dropdown, or alternative action list.

Use `danger` only when the primary action is destructive or risky.

Use `disabled` on one side when only that part of the split button should be unavailable. If the entire control is unavailable, disable both sides.

Avoid using split buttons when the secondary action is unrelated to the main action. In that case, use two separate buttons or a menu.

Avoid overusing split buttons in simple interfaces. They are useful for power-user workflows but can be harder to understand than a normal button.

## Examples

### Primary fill split button

```html
<uds-split-button type="primary" size="medium" variant="fill">
    <uds-button>Action</uds-button>
    <uds-toggle-button>
        <i slot="icon-right" data-lucide="chevron-down"></i>
    </uds-toggle-button>
</uds-split-button>
```

### Secondary outline split button

```html
<uds-split-button type="secondary" size="medium" variant="outline">
    <uds-button>Action</uds-button>
    <uds-toggle-button>
        <i slot="icon-right" data-lucide="chevron-down"></i>
    </uds-toggle-button>
</uds-split-button>
```

### Danger split button

```html
<uds-split-button type="danger" size="medium" variant="fill">
    <uds-button>Delete</uds-button>
    <uds-toggle-button>
        <i slot="icon-right" data-lucide="chevron-down"></i>
    </uds-toggle-button>
</uds-split-button>
```

### Split button with icon and counter

```html
<uds-split-button type="primary" size="medium" variant="fill">
    <uds-button counter="3">
        <i slot="icon" data-lucide="copy"></i>
        Copy
    </uds-button>
    <uds-toggle-button>
        <i slot="icon-right" data-lucide="chevron-down"></i>
    </uds-toggle-button>
</uds-split-button>
```

### Split button with disabled right side

```html
<uds-split-button type="primary" size="medium" variant="fill">
    <uds-button>Action</uds-button>
    <uds-toggle-button disabled>
        <i slot="icon-right" data-lucide="chevron-down"></i>
    </uds-toggle-button>
</uds-split-button>
```