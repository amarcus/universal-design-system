# Checkbox

The `uds-checkbox` component is used for selecting one or more options in forms, filters, settings panels, and preference lists.

It supports multiple visual variants, semantic types, sizes, right-side icons, counters, descriptions, disabled state, indeterminate state, rounded shape, and optional scale-on-click behavior.

## Import

```html
<script type="module" src="dist/components/checkbox/uds-checkbox.js"></script>
<script type="module" src="dist/components/checkbox/uds-checkbox-group.js"></script>
```

## Basic usage

```html
<uds-checkbox type="primary" size="medium" variant="fill">
    Checkbox
</uds-checkbox>
```

## With right icon

Use the `icon-right` slot to place an icon after the label.

```html
<uds-checkbox type="primary" size="medium" variant="fill">
    Checkbox
    <i slot="icon-right" data-lucide="info"></i>
</uds-checkbox>
```

## With counter

Use the `counter` attribute to display a small numeric badge inside the checkbox component.

```html
<uds-checkbox type="primary" size="medium" variant="fill" counter="3">
    Checkbox
</uds-checkbox>
```

## With description

Use the `description` attribute to add supporting text.

```html
<uds-checkbox type="primary" size="medium" variant="fill" description="Description">
    Checkbox
</uds-checkbox>
```

## Types

The `type` attribute defines the semantic role and color treatment of the checkbox.

| Type | Description |
|---|---|
| `primary` | Main or default checkbox style |
| `secondary` | Lower-emphasis checkbox style |
| `danger` | Checkbox for destructive, risky, or warning-related options |

Example:

```html
<uds-checkbox type="danger" size="medium" variant="fill">
    Delete related files
</uds-checkbox>
```

## Variants

The `variant` attribute defines the visual style of the checkbox container.

| Variant | Description |
|---|---|
| `fill` | High-emphasis checkbox with solid visual treatment |
| `outline` | Medium-emphasis checkbox with border treatment |
| `ghost` | Low-emphasis checkbox with transparent background |
| `text` | Minimal text-style checkbox |

Example:

```html
<uds-checkbox type="primary" size="medium" variant="outline">
    Checkbox
</uds-checkbox>
```

## Sizes

The `size` attribute controls checkbox size, spacing, icon size, and typography.

| Size | Description |
|---|---|
| `small` | Compact checkbox for dense interfaces |
| `medium` | Default checkbox size |
| `large` | Larger checkbox for high-visibility settings or touch-friendly layouts |

Example:

```html
<uds-checkbox type="primary" size="large" variant="fill">
    Checkbox
</uds-checkbox>
```

## States and options

### Checked

Use the `checked` attribute to render the checkbox as selected. Clicking the checkbox toggles it.

```html
<uds-checkbox type="primary" size="medium" variant="fill" checked>
    Checkbox
</uds-checkbox>
```

### Disabled

Use the `disabled` attribute when the option is unavailable.

```html
<uds-checkbox type="primary" size="medium" variant="fill" disabled>
    Checkbox
</uds-checkbox>
```

### Indeterminate

Use the `indeterminate` attribute when the checkbox represents a mixed state, such as a partially selected group.

```html
<uds-checkbox type="primary" size="medium" variant="fill" indeterminate>
    Select all
</uds-checkbox>
```

### Round

Use the `round` attribute for a more rounded visual treatment.

```html
<uds-checkbox type="primary" size="medium" variant="fill" round>
    Checkbox
</uds-checkbox>
```

### Scale on click

Use the `scale` attribute to add a subtle pressed animation.

```html
<uds-checkbox type="primary" size="medium" variant="fill" scale>
    Checkbox
</uds-checkbox>
```

## Attributes

| Attribute | Values | Default | Description |
|---|---|---|---|
| `type` | `primary`, `secondary`, `danger` | `primary` | Semantic type and color treatment |
| `variant` | `fill`, `outline`, `ghost`, `text` | `text` | Visual style |
| `size` | `small`, `medium`, `large` | `medium` | Checkbox size |
| `checked` | boolean | `false` | Selected state |
| `indeterminate` | boolean | `false` | Mixed state; takes priority over `checked` and is cleared on click |
| `disabled` | boolean | `false` | Disables the checkbox |
| `name` | string | — | Form field name |
| `value` | string | — | Value reported in events and by the group |
| `counter` | number/string | — | Optional counter badge |
| `description` | string | — | Optional supporting text under the label |
| `round` | boolean | `false` | Makes the component more rounded |
| `scale` | boolean | `false` | Adds scale-on-click interaction |

## Slots

| Slot | Description |
|---|---|
| default | Checkbox label |
| `icon-right` | Right icon |

## Events

| Event | Detail | Description |
|---|---|---|
| `uds-change` | `{ checked, value }` | Fired when the user toggles the checkbox |

## Checkbox group

`uds-checkbox-group` stacks checkboxes and passes `type`, `size`, `disabled` and `name` down to every checkbox inside it. The group is a block element: it takes the width of its container (or the `width` you give it), and the checkboxes stretch to that width with the label filling the space, so counters and right icons line up on the right. A `horizontal` group places checkboxes in a row and hugs their content.

```html
<uds-checkbox-group type="secondary" size="medium" value="email,push">
    <uds-checkbox variant="text" value="email">Email</uds-checkbox>
    <uds-checkbox variant="text" value="push">Push notifications</uds-checkbox>
    <uds-checkbox variant="text" value="sms">SMS</uds-checkbox>
</uds-checkbox-group>
```

| Attribute | Values | Description |
|---|---|---|
| `type` | `primary`, `secondary`, `danger` | Applied to every checkbox |
| `size` | `small`, `medium`, `large` | Applied to every checkbox |
| `disabled` | boolean | Disables every checkbox |
| `name` | string | Applied to every checkbox |
| `horizontal` | boolean | Places checkboxes in a row |
| `value` | comma-separated string | Checks the checkboxes with these values |

The `values` property returns the values of the checked checkboxes as an array.

## Recommended usage

Use checkboxes when users can select one or more options independently.

Use an indeterminate checkbox for parent items when only some child items are selected.

Use `danger` only for risky or destructive options, such as deleting related data, resetting settings, or applying irreversible changes.

Use counters when the option represents a group, category, or number of related items.

Avoid using a checkbox as a replacement for a button. A checkbox should represent a state or preference, not trigger a one-time action.

## Examples

### Primary fill checkbox

```html
<uds-checkbox type="primary" size="medium" variant="fill">
    Enable notifications
</uds-checkbox>
```

### Secondary outline checkbox

```html
<uds-checkbox type="secondary" size="medium" variant="outline">
    Show advanced options
</uds-checkbox>
```

### Danger checkbox

```html
<uds-checkbox type="danger" size="medium" variant="fill">
    Delete related files
</uds-checkbox>
```

### Checkbox with right icon and counter

```html
<uds-checkbox type="primary" size="medium" variant="fill" counter="3">
    Checkbox
    <i slot="icon-right" data-lucide="info"></i>
</uds-checkbox>
```

### Indeterminate checkbox

```html
<uds-checkbox type="primary" size="medium" variant="fill" indeterminate>
    Select all
</uds-checkbox>
```