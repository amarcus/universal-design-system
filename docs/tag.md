# Tag

The `uds-tag` component is a small label for a value, a category, a filter or a selected item. Tags can show an optional title and icon, can be removable and can react to clicks.

## Import

```html
<script type="module" src="dist/components/tag/uds-tag.js"></script>
```

## Basic usage

```html
<uds-tag>Design</uds-tag>
```

## With title

The `title` slot shows a short prefix before the label, for example a filter name.

```html
<uds-tag>
    <span slot="title">Status:</span>
    Open
</uds-tag>
```

## With icon

```html
<uds-tag>
    <i slot="icon" data-lucide="tag"></i>
    Design
</uds-tag>
```

## Removable

`removable` adds a remove button. A click on it fires `remove`; the tag does not remove itself. Inside `uds-tags` the container removes it.

```html
<uds-tag removable value="design">Design</uds-tag>
```

## Interactive

`interactive` makes the whole tag clickable with hover and pressed states; a click fires `uds-click`.

```html
<uds-tag interactive>Design</uds-tag>
```

## Types and variants

| Type | Description |
|---|---|
| `primary` | Accent color |
| `secondary` | Neutral color |

| Variant | Description |
|---|---|
| `fill` | Solid background |
| `outline` | Border, no fill |

```html
<uds-tag type="secondary" variant="outline">Design</uds-tag>
```

## Sizes

`small` (default), `medium`, `large`. Small tags fit inside small fields; use larger sizes for standalone tags.

## Attributes

| Attribute | Values | Default | Description |
|---|---|---|---|
| `type` | `primary`, `secondary` | `primary` | Color treatment |
| `variant` | `fill`, `outline` | `fill` | Visual style |
| `size` | `small`, `medium`, `large` | `small` | Tag size |
| `value` | string | label text | Value reported in events |
| `removable` | boolean | `false` | Shows the remove button |
| `interactive` | boolean | `false` | Makes the tag clickable |
| `disabled` | boolean | `false` | Disables clicks and the remove button |

## Slots

| Slot | Description |
|---|---|
| default | Tag label |
| `title` | Short prefix before the label |
| `icon` | Icon before the label |

## Events

| Event | Detail | Description |
|---|---|---|
| `remove` | `{ value }` | The remove button was clicked |
| `uds-click` | `{ originalEvent }` | An interactive tag was clicked |

## Recommended usage

Use tags for short values: keywords, categories, selected filters, recipients.

Use `removable` when the user can drop a value, for example a selected filter. Use `uds-tags` to manage a set of removable tags.

Use `interactive` only when a click does something, such as opening a filter.

Keep labels to one or two words.
