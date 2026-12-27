# Input

The `uds-input` component is used for text entry, search fields, form fields, filters, numeric values and multi-line text.

It supports multiple visual variants, semantic types, sizes, placeholder text, native input types, a left icon, right-side action buttons, a clear button, a counter, a description, a number stepper, multi-line mode, disabled and read-only states, and rounded shape.

## Import

```html
<script type="module" src="dist/components/button/uds-button.js"></script>
<script type="module" src="dist/components/input/uds-input.js"></script>
```

`uds-button` is needed for action buttons, the clear button and the stepper.

## Basic usage

```html
<uds-input placeholder="Placeholder"></uds-input>
```

## With left icon

Use the `icon` slot to place an icon before the value.

```html
<uds-input placeholder="Search">
    <i slot="icon" data-lucide="search"></i>
</uds-input>
```

## With right button

Use the `button` slot to place an action button inside the field, on the right side.

```html
<uds-input placeholder="Placeholder">
    <uds-button slot="button" type="secondary" variant="text" size="small">
        <i slot="icon" data-lucide="mic"></i>
    </uds-button>
</uds-input>
```

## With clear button

Put a button into the `clear-button` slot. A click on it empties the field, keeps focus in it and fires `clear` and `input`.

```html
<uds-input placeholder="Search">
    <uds-button slot="clear-button" type="secondary" variant="text" size="small">
        <i slot="icon" data-lucide="x"></i>
    </uds-button>
</uds-input>
```

## With counter

Use the `counter` attribute to display a short text or number on the right, for example a character count that you update yourself.

```html
<uds-input placeholder="Placeholder" counter="0/120"></uds-input>
```

## With description

Use the `description` attribute to add supporting text under the field.

```html
<uds-input placeholder="Placeholder" description="Description"></uds-input>
```

## Error state

There is no separate error attribute: use `type="danger"` and put the message into `description`.

```html
<uds-input type="danger" placeholder="Email" description="Enter a valid email"></uds-input>
```

## Input types

Use the `input-type` attribute to set the native input type.

```html
<uds-input input-type="email" placeholder="Email"></uds-input>
```

| Input type | Description |
|---|---|
| `text` | Default text input |
| `password` | Password input |
| `email` | Email input |
| `tel` | Telephone input |
| `url` | URL input |
| `search` | Search input |
| `number` | Numeric input; native spin buttons are hidden |

## Number stepper

For `input-type="number"`, the `stepper` attribute adds − and + buttons. `min`, `max` and `step` work as on a native number input. Holding a button repeats the step, buttons are disabled at the limits, focus stays in the field. The stepper is hidden in read-only fields.

```html
<uds-input input-type="number" stepper value="1" min="0" max="10" step="1"></uds-input>
```

## Multi-line

The `multiline` attribute turns the field into a text area. It starts one line high, grows with the text and looks like the single-line field. `resizer` adds a resize handle.

```html
<uds-input multiline resizer placeholder="Comment"></uds-input>
```

## Types

The `type` attribute defines the color treatment of the field.

| Type | Description |
|---|---|
| `primary` | Accent field style |
| `secondary` | Default neutral field style |
| `danger` | Error or warning field style |

## Variants

The `variant` attribute defines the visual style of the field.

| Variant | Description |
|---|---|
| `fill` | Solid background |
| `outline` | Border, no fill |
| `ghost` | Transparent until hovered or focused |
| `text` | Minimal text-style field |

## Sizes

| Size | Height |
|---|---|
| `small` | 28px |
| `medium` | 36px |
| `large` | 44px |

## States and options

### Disabled

```html
<uds-input placeholder="Placeholder" disabled></uds-input>
```

### Read-only

The value can be selected and copied but not edited. The field still takes focus.

```html
<uds-input value="Read-only value" readonly></uds-input>
```

### Round

```html
<uds-input placeholder="Placeholder" round></uds-input>
```

## Attributes

| Attribute | Values | Default | Description |
|---|---|---|---|
| `type` | `primary`, `secondary`, `danger` | `secondary` | Color treatment |
| `variant` | `fill`, `outline`, `ghost`, `text` | `fill` | Visual style |
| `size` | `small`, `medium`, `large` | `medium` | Field size |
| `placeholder` | string | — | Placeholder text |
| `value` | string | — | Field value |
| `name` | string | — | Form field name |
| `input-type` | `text`, `password`, `email`, `tel`, `url`, `search`, `number` | `text` | Native input type |
| `required` | boolean | `false` | Native `required` |
| `maxlength`, `minlength` | number | — | Native length limits |
| `min`, `max`, `step` | number | — | Native number limits and step |
| `stepper` | boolean | `false` | − and + buttons for number fields |
| `multiline` | boolean | `false` | Text area mode |
| `resizer` | boolean | `false` | Resize handle in multi-line mode |
| `counter` | string | — | Text shown on the right |
| `description` | string | — | Supporting text under the field |
| `disabled` | boolean | `false` | Disables the field |
| `readonly` | boolean | `false` | Makes the field read-only |
| `round` | boolean | `false` | Makes the field fully rounded |
| `scale` | boolean | `false` | Adds scale-on-click interaction |

## Slots

| Slot | Description |
|---|---|
| `icon` | Left icon |
| `button` | Right-side action button |
| `clear-button` | Button that clears the field |

## Events

| Event | Detail | Description |
|---|---|---|
| `input` | `{ value }` | The value changed: typing, clear button or stepper |
| `focus` | — | The field got focus |
| `blur` | — | The field lost focus |
| `clear` | — | The clear button was clicked |

## Methods

| Method | Description |
|---|---|
| `focus()` | Moves focus into the field |

## Recommended usage

Use inputs for free-form text entry, search, filtering, URLs, phone numbers, emails, passwords and numeric values.

Use `placeholder` to show an example or hint, but do not use it instead of a visible label in forms. Inside a form, wrap the input in `uds-field` (see Form).

Use a left icon when it helps identify the field purpose, such as search, email, phone or URL.

Use a right button for field actions such as voice input, reveal password, copy or open picker.

Use `danger` with a `description` for validation errors.

Use `readonly` when the value should be selectable or copyable but not editable, and `disabled` when the field is unavailable.

Avoid overloading one input with too many elements. If the field already has an icon, counter, description and action button, make sure its purpose remains clear.

## Examples

### Search field

```html
<uds-input placeholder="Search">
    <i slot="icon" data-lucide="search"></i>
    <uds-button slot="clear-button" type="secondary" variant="text" size="small">
        <i slot="icon" data-lucide="x"></i>
    </uds-button>
</uds-input>
```

### Outline field with description

```html
<uds-input variant="outline" placeholder="Name" description="As shown on your profile"></uds-input>
```

### Quantity

```html
<uds-input input-type="number" stepper value="1" min="1" max="99"></uds-input>
```

### Validation error

```html
<uds-input type="danger" value="john@" description="Enter a valid email"></uds-input>
```
