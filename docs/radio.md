# Radio button

The `uds-radio` component is used for selecting a single option from a set of mutually exclusive choices.

It supports multiple visual variants, semantic types, sizes, right-side icons, counters, descriptions, disabled state, rounded shape, and optional scale-on-click behavior.

## Import

```html
<script type="module" src="dist/components/radio/uds-radio.js"></script>
<script type="module" src="dist/components/radio/uds-radio-group.js"></script>
```

## Basic usage

```html
<uds-radio type="primary" size="medium" variant="fill">
    Option
</uds-radio>
```

## With right icon

Use the `icon-right` slot to place an icon after the label.

```html
<uds-radio type="primary" size="medium" variant="fill">
    Option
    <i slot="icon-right" data-lucide="info"></i>
</uds-radio>
```

## With counter

Use the `counter` attribute to display a small numeric badge inside the radio component.

```html
<uds-radio type="primary" size="medium" variant="fill" counter="3">
    Option
</uds-radio>
```

## With description

Use the `description` attribute to add supporting text to the radio option.

```html
<uds-radio type="primary" size="medium" variant="fill" description="Description">
    Option
</uds-radio>
```

## Types

The `type` attribute defines the semantic role and color treatment of the radio button.

| Type | Description |
|---|---|
| `primary` | Main or default radio style |
| `secondary` | Lower-emphasis radio style |
| `danger` | Radio option for risky, destructive, or warning-related choices |

Example:

```html
<uds-radio type="danger" size="medium" variant="fill">
    Delete permanently
</uds-radio>
```

## Variants

The `variant` attribute defines the visual style of the radio option container.

| Variant | Description |
|---|---|
| `fill` | High-emphasis radio option with solid visual treatment |
| `outline` | Medium-emphasis radio option with border treatment |
| `ghost` | Low-emphasis radio option with transparent background |
| `text` | Minimal text-style radio option |

Example:

```html
<uds-radio type="primary" size="medium" variant="outline">
    Option
</uds-radio>
```

## Sizes

The `size` attribute controls radio size, spacing, icon size, and typography.

| Size | Description |
|---|---|
| `small` | Compact radio option for dense interfaces |
| `medium` | Default radio option size |
| `large` | Larger radio option for high-visibility settings or touch-friendly layouts |

Example:

```html
<uds-radio type="primary" size="large" variant="fill">
    Option
</uds-radio>
```

## States and options

### Checked

Use the `checked` attribute to render the radio button as selected. A click selects it; it cannot be unselected by clicking again.

```html
<uds-radio type="primary" size="medium" variant="fill" checked>
    Radio button
</uds-radio>
```

### Disabled

Use the `disabled` attribute when the option is unavailable.

```html
<uds-radio type="primary" size="medium" variant="fill" disabled>
    Option
</uds-radio>
```

### Round

Use the `round` attribute for a more rounded visual treatment.

```html
<uds-radio type="primary" size="medium" variant="fill" round>
    Option
</uds-radio>
```

### Scale on click

Use the `scale` attribute to add a subtle pressed animation.

```html
<uds-radio type="primary" size="medium" variant="fill" scale>
    Option
</uds-radio>
```

## Attributes

| Attribute | Values | Default | Description |
|---|---|---|---|
| `type` | `primary`, `secondary`, `danger` | `primary` | Semantic type and color treatment |
| `variant` | `fill`, `outline`, `ghost`, `text` | `text` | Visual style |
| `size` | `small`, `medium`, `large` | `medium` | Radio button size |
| `checked` | boolean | `false` | Selected state |
| `disabled` | boolean | `false` | Disables the radio button |
| `name` | string | — | Form field name |
| `value` | string | — | Value reported in events and by the group |
| `counter` | number/string | — | Optional counter badge |
| `description` | string | — | Optional supporting text under the label |
| `round` | boolean | `false` | Makes the component more rounded |
| `scale` | boolean | `false` | Adds scale-on-click interaction |

## Slots

| Slot | Description |
|---|---|
| default | Radio button label |
| `icon-right` | Right icon |

## Events

| Event | Detail | Description |
|---|---|---|
| `uds-change` | `{ checked, value }` | Fired when the user selects the radio button |

## Radio group

`uds-radio-group` keeps one radio button selected and passes `type`, `size`, `disabled` and `name` down to every radio button inside it. Like the checkbox group, it is a block element: radio buttons stretch to its width, a `horizontal` group hugs its content.

```html
<uds-radio-group name="plan" value="pro" type="secondary">
    <uds-radio variant="text" value="free">Free</uds-radio>
    <uds-radio variant="text" value="pro">Pro</uds-radio>
    <uds-radio variant="text" value="team">Team</uds-radio>
</uds-radio-group>
```

| Attribute | Values | Description |
|---|---|---|
| `type` | `primary`, `secondary`, `danger` | Applied to every radio button |
| `size` | `small`, `medium`, `large` | Applied to every radio button |
| `disabled` | boolean | Disables every radio button |
| `name` | string | Applied to every radio button |
| `horizontal` | boolean | Places radio buttons in a row |
| `value` | string | Value of the selected radio button |

| Event | Detail | Description |
|---|---|---|
| `uds-change` | `{ value }` | Fired by the group when the selection changes |

## Recommended usage

Use radio buttons when users must choose exactly one option from a predefined set.

Use checkboxes instead when users can select more than one option.

Use `danger` only for risky or destructive choices, such as deleting data, resetting settings, or applying irreversible changes.

Use counters when the option represents a group, category, or number of related items.

Avoid using radio buttons for immediate actions. A radio button should represent a selected state, not trigger a one-time command.

Keep radio option labels short and mutually exclusive. If options need long explanations, use `description` for supporting text.

## Examples

### Primary fill radio button

```html
<uds-radio type="primary" size="medium" variant="fill">
    Option
</uds-radio>
```

### Secondary outline radio button

```html
<uds-radio type="secondary" size="medium" variant="outline">
    Option
</uds-radio>
```

### Danger radio button

```html
<uds-radio type="danger" size="medium" variant="fill">
    Delete permanently
</uds-radio>
```

### Radio button with right icon and counter

```html
<uds-radio type="primary" size="medium" variant="fill" counter="3">
    Option
    <i slot="icon-right" data-lucide="info"></i>
</uds-radio>
```

### Radio button with description

```html
<uds-radio type="primary" size="medium" variant="fill" description="Description">
    Option
</uds-radio>
```