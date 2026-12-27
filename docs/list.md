# List

The `uds-list` component is used for choosing a value: dropdown option lists, listboxes, filters and nested choices. For a list of actions (commands), use `uds-menu` instead.

It supports multiple visual variants, two types, sections with labels and dividers, selected items, checkmarks, left icons, action buttons, notes, descriptions, nested sublists, single and multiple selection, listbox modes, drag handles and rounded shape.

## Import

```html
<script type="module" src="dist/components/button/uds-button.js"></script>
<script type="module" src="dist/components/list/uds-list-item.js"></script>
<script type="module" src="dist/components/list/uds-list-section.js"></script>
<script type="module" src="dist/components/list/uds-list.js"></script>
```

## Basic usage

Items always live inside a `uds-list-section`. Give every item a unique `value`.

```html
<uds-list value="medium">
    <uds-list-section>
        <uds-list-item value="small">Small</uds-list-item>
        <uds-list-item value="medium">Medium</uds-list-item>
        <uds-list-item value="large">Large</uds-list-item>
    </uds-list-section>
</uds-list>
```

A click selects an item and updates the list `value`.

## With sections

Use several `uds-list-section` elements to group items. `label` adds a section title. Sections after the first one are separated by a divider; `no-divider` removes it.

```html
<uds-list>
    <uds-list-section label="Recent">
        <uds-list-item value="report">Report.pdf</uds-list-item>
    </uds-list-section>
    <uds-list-section label="All files">
        <uds-list-item value="notes">Notes.txt</uds-list-item>
        <uds-list-item value="photo">Photo.jpg</uds-list-item>
    </uds-list-section>
</uds-list>
```

## With left icons

```html
<uds-list-item value="copy">
    <i slot="icon" data-lucide="copy"></i>
    Copy
</uds-list-item>
```

## With action buttons

Use the `button-1` and `button-2` slots to add small buttons on the right side of an item.

```html
<uds-list-item value="draft">
    Draft
    <uds-button slot="button-1" type="secondary" variant="text" size="small">
        <i slot="icon" data-lucide="pencil"></i>
    </uds-button>
    <uds-button slot="button-2" type="secondary" variant="text" size="small">
        <i slot="icon" data-lucide="trash-2"></i>
    </uds-button>
</uds-list-item>
```

## With note and description

`note` shows a short value on the right (count, shortcut). `description` adds a second line under the label.

```html
<uds-list-item value="inbox" note="12" description="Unread messages">Inbox</uds-list-item>
```

## Nested list

Set `sublist="name"` on an item and place a `uds-list sublist="name"` inside the root list. Hovering the item opens the nested list next to it.

```html
<uds-list>
    <uds-list-section>
        <uds-list-item value="export" sublist="export-formats">Export as</uds-list-item>
    </uds-list-section>
    <uds-list sublist="export-formats">
        <uds-list-section>
            <uds-list-item value="pdf">PDF</uds-list-item>
            <uds-list-item value="png">PNG</uds-list-item>
        </uds-list-section>
    </uds-list>
</uds-list>
```

## Multiple selection

With `multiple`, a click toggles an item and the list `value` holds the selected values separated by commas.

```html
<uds-list multiple value="red,blue">
    <uds-list-section>
        <uds-list-item value="red">Red</uds-list-item>
        <uds-list-item value="green">Green</uds-list-item>
        <uds-list-item value="blue">Blue</uds-list-item>
    </uds-list-section>
</uds-list>
```

## Types

| Type | Description |
|---|---|
| `primary` | Accent color for the selected item |
| `secondary` | Neutral color for the selected item |

## Variants

| Variant | Description |
|---|---|
| `fill` | Selected and hovered items get a solid background |
| `outline` | Items get a border |
| `ghost` | Low-emphasis highlight |
| `text` | Only the text color changes |

## Modes

| Mode | Description |
|---|---|
| (none) | Dropdown list, with optional nested lists |
| `listbox` | Selectable listbox |
| `listbox-classic` | Classic listbox style |

## Section options

| Attribute | Values | Description |
|---|---|---|
| `label` | string | Section title |
| `no-divider` | boolean | No divider above the section |
| `checkmark` | `none` | Hides the checkmark column in this section |
| `sortable` | boolean | Shows drag handles on the items |
| `type` | `primary`, `secondary` | Type for the items of this section |

## List attributes

| Attribute | Values | Default | Description |
|---|---|---|---|
| `variant` | `fill`, `outline`, `ghost`, `text` | `fill` | Visual style, passed to the items |
| `type` | `primary`, `secondary` | `primary` | Selection color, passed to the items |
| `value` | string | — | Value of the selected item; comma-separated with `multiple` |
| `multiple` | boolean | `false` | Several items can be selected |
| `mode` | `listbox`, `listbox-classic` | — | Listbox modes |
| `sublist` | string | — | Name of a nested list (only on nested lists) |

## List item attributes

| Attribute | Values | Description |
|---|---|---|
| `value` | string | Item value |
| `selected` | boolean | Selected state |
| `disabled` | boolean | Disables the item |
| `note` | string | Short value on the right |
| `description` | string | Second line under the label |
| `sublist` | string | Name of the nested list this item opens |
| `type`, `variant` | | Override the values inherited from the list or section |
| `round` | boolean | Rounded item |
| `scale` | boolean | Scale-on-click interaction |

## List item slots

| Slot | Description |
|---|---|
| default | Item label |
| `icon` | Left icon |
| `button-1`, `button-2` | Action buttons on the right |
| `checkmark` | Custom checkmark |
| `chevron` | Custom chevron for items with a sublist |
| `dragger` | Custom drag handle |

## Events

| Event | Fired by | Detail | Description |
|---|---|---|---|
| `uds-change` | `uds-list-section` | `{ value, selected, multiple }` | An item was selected or toggled |
| `uds-click` | `uds-list-item` | `{ originalEvent, item }` | An item was clicked |

## Methods

| Method | Description |
|---|---|
| `selectItem(item)` | Selects an item, as a click would |
| `closeAll()` | Closes open nested lists |

## Recommended usage

Use a list when the user chooses a value: a size, a file, a filter option, a setting. Use `uds-menu` for commands such as Duplicate or Delete.

Keep values unique across the whole list, including nested lists.

Use sections with labels to split long lists into meaningful groups.

Use `multiple` for filters where several values can be active at once.

Avoid deep nesting; one level of nested lists is usually enough.

## Examples

### Dropdown list in a toggle button

```html
<uds-toggle-button type="secondary" variant="outline">
    Sort by
    <uds-list slot="dropdown" value="date">
        <uds-list-section>
            <uds-list-item value="name">Name</uds-list-item>
            <uds-list-item value="date">Date</uds-list-item>
            <uds-list-item value="size">Size</uds-list-item>
        </uds-list-section>
    </uds-list>
</uds-toggle-button>
```

### Filter with multiple selection

```html
<uds-list multiple type="secondary">
    <uds-list-section label="Status">
        <uds-list-item value="open">Open</uds-list-item>
        <uds-list-item value="closed">Closed</uds-list-item>
    </uds-list-section>
</uds-list>
```
