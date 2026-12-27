import { nothing } from 'lit';

const iconNames = Object.keys(lucide.icons).map(name => name
  .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
  .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
  .toLowerCase());

export const ICON_NAMES = [...new Set(iconNames)];

export const ICON_CONTROL = { control: { type: 'select', labels: { '': 'none' } }, options: ['', ...ICON_NAMES] };

export function renderIcon(slot, name) {
  if (!name) {
    return nothing;
  }

  const iconName = name.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('');
  const icon = lucide.createElement(lucide.icons[iconName]);
  icon.setAttribute('slot', slot);
  icon.setAttribute('data-lucide', name);

  return icon;
}
