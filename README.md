# Universal Design System

Universal Design System is an experimental framework-agnostic design system built with HTML, CSS, vanilla JavaScript, and Web Components.

It includes design tokens, reusable interface components, and a Storybook for exploring component variants, sizes, states, and behavior.

Related resources:

- [Book on Amazon](https://www.amazon.com/dp/B0GZK7YKZ7)
- [Universal Design System in Figma](https://www.figma.com/community/file/1515890621122401030/universal-design-system)

## Demo

Storybook with every component, its variants and live controls:  
https://amarcus.github.io/universal-design-system/

## Components

| Component | Demo | Documentation |
|---|---|---|
| Button | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-button--docs) | [Docs](docs/button.md) |
| Toggle button | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-toggle-button--docs) | [Docs](docs/toggle-button.md) |
| Split button | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-split-button--docs) | [Docs](docs/split-button.md) |
| Segmented button | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-segment--docs) | [Docs](docs/segment.md) |
| Input | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-input--docs) | [Docs](docs/input.md) |
| Combo box | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-combo-box--docs) | [Docs](docs/combo-box.md) |
| Checkbox | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-checkbox--docs) | [Docs](docs/checkbox.md) |
| Radio button | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-radio--docs) | [Docs](docs/radio.md) |
| Toggle | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-toggle--docs) | [Docs](docs/toggle.md) |
| Tag | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-tag--docs) | [Docs](docs/tag.md) |
| Tags | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-tags--docs) | [Docs](docs/tags.md) |
| List | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-list--docs) | [Docs](docs/list.md) |
| Menu | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-menu--docs) | [Docs](docs/menu.md) |
| Tabs | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-tabs--docs) | [Docs](docs/tabs.md) |
| Form | [Storybook](https://amarcus.github.io/universal-design-system/?path=/docs/components-form--docs) | [Docs](docs/form.md) |

## Desktop and mobile

Components switch to larger touch sizes on phones and tablets automatically. Force a mode with `uds-platform="mobile"` or `uds-platform="desktop"` on `<html>`. See [docs/platform.md](docs/platform.md).

## Example

```html
<link rel="stylesheet" href="css/tokens.css">
<script type="module" src="dist/components/button/uds-button.js"></script>

<uds-button type="primary" size="medium" variant="fill">
    <i slot="icon" data-lucide="copy"></i>
    Action
    <i slot="icon-right" data-lucide="chevron-right"></i>
</uds-button>
```

## Project structure

```text
css/
  tokens.css      Design tokens (light and dark theme)

js/
  lucide.js       Icons

dist/
  components/     Web Components

stories/          Storybook stories

docs/             Component documentation
```

## Development

```sh
npm install
npm run storybook        # local Storybook
npm run build-storybook  # static build in storybook-static/
```

Storybook is published to GitHub Pages automatically on every push to `main`.

## Status

This is the first public version of the project. The structure, component API, and documentation may change.

The current version is intended as a public prototype and design-system playground, not yet as a production-ready npm package.

## License

MIT