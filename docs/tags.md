# Tags

The `uds-tags` component is a container for a set of `uds-tag` elements. It lays tags out in a wrapping row, passes the look down to every tag, removes a tag when its remove button is clicked and reports the remaining values.

`uds-combo-box` with `multiple` uses it to show the selected values.

## Import

```html
<script type="module" src="dist/components/tag/uds-tag.js"></script>
<script type="module" src="dist/components/tags/uds-tags.js"></script>
```

## Basic usage

```html
<uds-tags>
    <uds-tag removable>Design</uds-tag>
    <uds-tag removable>Research</uds-tag>
    <uds-tag removable>Writing</uds-tag>
</uds-tags>
```

Tags wrap to new lines when the container is narrow.

## Reading the value

`value` is the tag values joined by commas; `tags` returns the `uds-tag` elements.

```js
const tags = document.querySelector('uds-tags');

tags.addEventListener('change', event => {
    console.log(event.detail.value);
});
```

## Attributes

| Attribute | Values | Default | Description |
|---|---|---|---|
| `type` | `primary`, `secondary` | `secondary` | Passed to every tag |
| `variant` | `fill`, `outline` | `fill` | Passed to every tag |
| `size` | `small`, `medium`, `large` | `small` | Passed to every tag |
| `disabled` | boolean | `false` | Disables every tag |

## Properties

| Property | Description |
|---|---|
| `value` | Tag values joined by commas (read-only) |
| `tags` | Array of the child `uds-tag` elements |

## Slots

| Slot | Description |
|---|---|
| default | `uds-tag` elements |

## Events

| Event | Detail | Description |
|---|---|---|
| `change` | `{ value }` | A tag was removed with its remove button |

## Recommended usage

Use `uds-tags` for an editable set of values, such as selected filters or recipients.

Give tags a `value` when the label is not a good identifier.
