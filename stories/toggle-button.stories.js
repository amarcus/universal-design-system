import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon, ICON_CONTROL } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES, withDefault, inSlot } from './helpers/axes.js';

const DROPDOWN_OPTIONS = ['Option 1', 'Option 2', 'Option 3', 'Option 4'];
const DROPDOWN_SPACE = '240px';

function withDropdownSpace(story) {
  return html`<div style="min-height: ${DROPDOWN_SPACE}">${story()}</div>`;
}
const MENU_ACTIONS = [
  { value: 'save-as', label: 'Save as', icon: 'save' },
  { value: 'duplicate', label: 'Duplicate', icon: 'copy' },
  { value: 'export', label: 'Export', icon: 'download' }
];

function renderMenu(args) {
  if (args.dropdown) {
    return nothing;
  }

  return html`
    <uds-menu slot="dropdown" variant="fill">
      <uds-menu-section section-type="actions">
        ${MENU_ACTIONS.map(action => html`
          <uds-menu-item value=${action.value} type="secondary">
            ${renderIcon('icon', action.icon)}
            ${action.label}
          </uds-menu-item>
        `)}
      </uds-menu-section>
    </uds-menu>
  `;
}

function renderDropdown(args) {
  if (!args.dropdown) {
    return nothing;
  }

  return html`
    <uds-list slot="dropdown" variant="fill" value="1">
      <uds-list-section>
        ${DROPDOWN_OPTIONS.map((label, index) => html`
          <uds-list-item value=${index + 1} ?selected=${index === 0}>${label}</uds-list-item>
        `)}
      </uds-list-section>
    </uds-list>
  `;
}

function renderToggleButton(args) {
  return html`
    <uds-toggle-button
      type=${args.type}
      variant=${args.variant}
      size=${args.size}
      counter=${args.counter || nothing}
      ?active=${args.active}
      ?disabled=${args.disabled}
      ?round=${args.round}
    >
      ${renderIcon('icon', args.leftIcon)}
      ${args.label}
      ${renderIcon('icon-right', args.rightIcon)}
      ${renderDropdown(args)}
      ${renderMenu(args)}
    </uds-toggle-button>
  `;
}

export default {
  title: 'Components/Toggle Button',
  component: 'uds-toggle-button',
  tags: ['autodocs'],
  render: renderToggleButton,
  decorators: [withDropdownSpace],
  argTypes: {
    variant: withDefault(STANDARD_ARG_TYPES.variant, 'fill'),
    type: withDefault(STANDARD_ARG_TYPES.type, 'primary'),
    size: withDefault(STANDARD_ARG_TYPES.size, 'medium'),
    label: inSlot({ control: 'text' }, 'default slot'),
    leftIcon: inSlot(ICON_CONTROL, 'icon slot'),
    rightIcon: inSlot(ICON_CONTROL, 'icon-right slot'),
    counter: { control: 'text' },
    active: withDefault({ control: 'boolean' }, 'false'),
    disabled: withDefault({ control: 'boolean' }, 'false'),
    round: withDefault({ control: 'boolean' }, 'false'),
    dropdown: inSlot({ control: 'boolean' }, 'dropdown slot: uds-list')
  },
  args: {
    variant: 'fill',
    type: 'primary',
    size: 'medium',
    label: 'Action',
    leftIcon: 'copy',
    rightIcon: 'chevron-down',
    counter: '3',
    active: false,
    disabled: false,
    round: false,
    dropdown: false
  }
};

export const Playground = {};

export const Active = {
  tags: ['!dev'],
  args: { active: true }
};

export const Disabled = {
  tags: ['!dev'],
  args: { disabled: true }
};

export const WithDropdown = {
  tags: ['!dev'],
  args: {
    type: 'secondary',
    label: 'Not selected',
    leftIcon: '',
    rightIcon: 'chevrons-up-down',
    counter: '',
    dropdown: true
  }
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  render: args => renderMatrix(STANDARD_AXES, combination => renderToggleButton({ ...args, ...combination }))
};
