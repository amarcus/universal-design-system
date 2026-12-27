# Combo box

The `uds-combo-box` component is a text field with a dropdown list of values. The user can type to filter the list and pick a value with the mouse or the keyboard. With `multiple`, selected values become tags inside the field.

## Import

```html
<script type="module" src="dist/components/button/uds-button.js"></script>
<script type="module" src="dist/components/list/uds-list-item.js"></script>
<script type="module" src="dist/components/list/uds-list-section.js"></script>
<script type="module" src="dist/components/list/uds-list.js"></script>
<script type="module" src="dist/components/combo-box/uds-combo-box.js"></script>
```

For `multiple` also load `tag/uds-tag.js` and `tags/uds-tags.js`.

## Basic usage

Put a `uds-list` into the `dropdown` slot. Items live in a `uds-list-section` and need unique values.

```html
<uds-combo-box placeholder="Choose a fruit">
    <uds-list slot="dropdown">
        <uds-list-section>
            <uds-list-item value="apple">Apple</uds-list-item>
            <uds-list-item value="banana">Banana</uds-list-item>
            <uds-list-item value="cherry">Cherry</uds-list-item>
        </uds-list-section>
    </uds-list>
</uds-combo-box>
```

## Behavior

- The list opens on click, on the chevron, when typing and on Down Arrow; it does not open on Tab focus.
- Typing filters the items and highlights the match.
- Up and Down Arrow move the highlight, Enter selects, Escape closes, a second Escape clears the field.
- The list closes when the field loses focus.

## Custom value

By default only values from the list are accepted. `custom-value` also accepts any typed text.

```html
<uds-combo-box custom-value placeholder="City">
    <uds-list slot="dropdown">
        <uds-list-section>
            <uds-list-item value="paris">Paris</uds-list-item>
            <uds-list-item value="rome">Rome</uds-list-item>
        </uds-list-section>
    </uds-list>
</uds-combo-box>
```

## Multiple values

With `multiple`, every selected item becomes a tag inside the field, and a click on a selected item removes its tag. Backspace in an empty field removes the last tag. The value is the tag values joined by commas.

With `custom-value` as well, Enter, a comma, pasted comma-separated text and leaving the field turn the typed text into tags; duplicates are skipped.

```html
<uds-combo-box multiple custom-value value="apple,cherry" placeholder="Add fruit">
    <uds-list slot="dropdown">
        <uds-list-section>
            <uds-list-item value="apple">Apple</uds-list-item>
            <uds-list-item value="banana">Banana</uds-list-item>
            <uds-list-item value="cherry">Cherry</uds-list-item>
        </uds-list-section>
    </uds-list>
</uds-combo-box>
```

To style the tags or start with tags written in markup, pass your own `uds-tags` in the `tags` slot. Tags in markup take priority over the `value` attribute.

```html
<uds-combo-box multiple>
    <uds-tags slot="tags" type="primary" variant="outline">
        <uds-tag value="apple">Apple</uds-tag>
    </uds-tags>
    <uds-list slot="dropdown">…</uds-list>
</uds-combo-box>
```

## With icon and button

```html
<uds-combo-box placeholder="Search">
    <i slot="icon" data-lucide="search"></i>
    <uds-button slot="button" type="secondary" variant="text" size="small">
        <i slot="icon" data-lucide="mic"></i>
    </uds-button>
    <uds-list slot="dropdown">…</uds-list>
</uds-combo-box>
```

## Types, variants and sizes

The combo box uses the same field look as `uds-input`: types `primary`, `secondary`, `danger`; variants `fill`, `outline`, `ghost`, `text`; sizes `small` (28px), `medium` (36px), `large` (44px).

## Attributes

| Attribute | Values | Default | Description |
|---|---|---|---|
| `type` | `primary`, `secondary`, `danger` | `secondary` | Color treatment |
| `variant` | `fill`, `outline`, `ghost`, `text` | `fill` | Visual style |
| `size` | `small`, `medium`, `large` | `medium` | Field size |
| `placeholder` | string | — | Placeholder text |
| `value` | string | — | Selected value; comma-separated with `multiple` |
| `name` | string | — | Form field name |
| `required` | boolean | `false` | Native `required` |
| `custom-value` | boolean | `false` | Accepts any typed text |
| `multiple` | boolean | `false` | Several values shown as tags |
| `counter` | string | — | Text shown on the right |
| `description` | string | — | Supporting text under the field |
| `disabled` | boolean | `false` | Disables the field |
| `readonly` | boolean | `false` | Read-only; the chevron is hidden |
| `open` | boolean | — | Set by the component while the list is open (read-only) |

## Slots

| Slot | Description |
|---|---|
| `dropdown` | `uds-list` with the values |
| `icon` | Left icon |
| `button` | Right-side action button |
| `tags` | Custom `uds-tags` for `multiple` |

## Events

| Event | Detail | Description |
|---|---|---|
| `change` | `{ value, item }` | The value changed; `item` is the selected `uds-list-item`, if any |

## Recommended usage

Use a combo box when the list of values is long enough that typing to filter helps, or when the user may enter a value that is not in the list (`custom-value`).

For a short list without typing, use a toggle button with a `uds-list` dropdown instead.

Use `multiple` for keywords, recipients and other sets of values.
