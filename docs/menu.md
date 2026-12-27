# Menu

The `uds-menu` component is used for lists of actions: context menus, "more" menus, the dropdown of a split button or a toggle button. For choosing a value, use `uds-list` instead.

It supports multiple visual variants, two types, sections with labels and dividers, action sections and option sections (toggled items), left and right icons, notes, descriptions, nested submenus and rounded shape.

## Import

```html
<script type="module" src="dist/components/menu/uds-menu-item.js"></script>
<script type="module" src="dist/components/menu/uds-menu-section.js"></script>
<script type="module" src="dist/components/menu/uds-menu.js"></script>
```

## Basic usage

Items always live inside a `uds-menu-section`.

```html
<uds-menu>
    <uds-menu-section>
        <uds-menu-item value="duplicate">Duplicate</uds-menu-item>
        <uds-menu-item value="rename">Rename</uds-menu-item>
        <uds-menu-item value="delete" type="danger">Delete</uds-menu-item>
    </uds-menu-section>
</uds-menu>
```

Listen to `uds-click` on the items (or to `uds-action` on a toggle button that holds the menu) to run the action.

## With sections

Use several sections to group actions. `label` adds a section title. Sections after the first one are separated by a divider; `no-divider` removes it.

```html
<uds-menu>
    <uds-menu-section label="Edit">
        <uds-menu-item value="cut">Cut</uds-menu-item>
        <uds-menu-item value="copy">Copy</uds-menu-item>
    </uds-menu-section>
    <uds-menu-section label="File">
        <uds-menu-item value="export">Export</uds-menu-item>
    </uds-menu-section>
</uds-menu>
```

## With icons

```html
<uds-menu-item value="copy">
    <i slot="icon" data-lucide="copy"></i>
    Copy
    <i slot="icon-right" data-lucide="external-link"></i>
</uds-menu-item>
```

## With note and description

`note` shows a short value on the right, for example a keyboard shortcut. `description` adds a second line under the label.

```html
<uds-menu-item value="copy" note="⌘C" description="Copy the selection">Copy</uds-menu-item>
```

## Option sections

A section with `section-type="options"` holds options that are switched on and off with a checkmark, such as "Show grid". With `exclusive`, only one option of the section is on at a time.

```html
<uds-menu>
    <uds-menu-section section-type="options" label="View">
        <uds-menu-item value="grid" selected>Show grid</uds-menu-item>
        <uds-menu-item value="rulers">Show rulers</uds-menu-item>
    </uds-menu-section>
    <uds-menu-section section-type="options" exclusive label="Zoom">
        <uds-menu-item value="fit" selected>Fit</uds-menu-item>
        <uds-menu-item value="100">100%</uds-menu-item>
    </uds-menu-section>
</uds-menu>
```

## Submenu

Set `submenu="name"` on an item and place a `uds-menu submenu="name"` inside the root menu. Hovering the item opens the submenu next to it; the menu closes nested submenus a moment after the pointer leaves.

```html
<uds-menu>
    <uds-menu-section>
        <uds-menu-item value="share" submenu="share-menu">Share</uds-menu-item>
    </uds-menu-section>
    <uds-menu submenu="share-menu">
        <uds-menu-section>
            <uds-menu-item value="link">Copy link</uds-menu-item>
            <uds-menu-item value="email">Email</uds-menu-item>
        </uds-menu-section>
    </uds-menu>
</uds-menu>
```

## Types

`type` on the menu sets the highlight color of its items; an item can override it, for example `type="danger"` for a destructive action.

| Type | Description |
|---|---|
| `primary` | Accent highlight |
| `secondary` | Neutral highlight |
| `danger` | Destructive action (on an item) |

## Variants

| Variant | Description |
|---|---|
| `fill` | Hovered items get a solid background |
| `outline` | Items get a border |
| `ghost` | Low-emphasis highlight |
| `text` | Only the text color changes |

## Menu attributes

| Attribute | Values | Default | Description |
|---|---|---|---|
| `variant` | `fill`, `outline`, `ghost`, `text` | `fill` | Visual style, passed to the items |
| `type` | `primary`, `secondary` | `secondary` | Highlight color, passed to the items |
| `submenu` | string | — | Name of a nested menu (only on nested menus) |

## Section attributes

| Attribute | Values | Default | Description |
|---|---|---|---|
| `label` | string | — | Section title |
| `no-divider` | boolean | `false` | No divider above the section |
| `section-type` | `actions`, `options` | `actions` | Actions run a command; options toggle a checkmark |
| `exclusive` | boolean | `false` | In an options section, only one item can be on |
| `type` | `primary`, `secondary`, `danger` | — | Type for the items of this section |

## Menu item attributes

| Attribute | Values | Description |
|---|---|---|
| `value` | string | Item value |
| `selected` | boolean | On state in an options section |
| `disabled` | boolean | Disables the item |
| `note` | string | Short value on the right, such as a shortcut |
| `description` | string | Second line under the label |
| `submenu` | string | Name of the submenu this item opens |
| `type`, `variant` | | Override the values inherited from the menu or section |
| `round` | boolean | Rounded item |
| `scale` | boolean | Scale-on-click interaction |

## Menu item slots

| Slot | Description |
|---|---|
| default | Item label |
| `icon` | Left icon |
| `icon-right` | Right icon |
| `checkmark` | Custom checkmark for option items |
| `chevron` | Custom chevron for items with a submenu |

## Events

| Event | Fired by | Detail | Description |
|---|---|---|---|
| `uds-click` | `uds-menu-item` | `{ originalEvent, item }` | An item was clicked |
| `uds-change` | `uds-menu-section` | `{ value, selected, exclusive }` | An option was switched in an options section |

## Methods

| Method | Description |
|---|---|
| `closeAll()` | Closes open submenus |

## Recommended usage

Use a menu for commands. If the user picks a value that stays selected (a sort order, a size), use `uds-list`.

Group related actions into sections and put destructive actions last, with `type="danger"`.

Show keyboard shortcuts in `note`.

Keep labels short and start them with a verb: Duplicate, Rename, Export.

Avoid deep submenus; one level is usually enough.

## Examples

### More actions menu in a toggle button

```html
<uds-toggle-button type="secondary" variant="ghost">
    <i slot="icon" data-lucide="ellipsis"></i>
    <uds-menu slot="dropdown">
        <uds-menu-section>
            <uds-menu-item value="rename">
                <i slot="icon" data-lucide="pencil"></i>
                Rename
            </uds-menu-item>
            <uds-menu-item value="duplicate">
                <i slot="icon" data-lucide="copy"></i>
                Duplicate
            </uds-menu-item>
        </uds-menu-section>
        <uds-menu-section>
            <uds-menu-item value="delete" type="danger">
                <i slot="icon" data-lucide="trash-2"></i>
                Delete
            </uds-menu-item>
        </uds-menu-section>
    </uds-menu>
</uds-toggle-button>
```
