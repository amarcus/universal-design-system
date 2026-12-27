import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon, ICON_CONTROL } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES, withDefault, inSlot } from './helpers/axes.js';

const MENU_ACTIONS = [
  { value: 'save-as', label: 'Save as', icon: 'save' },
  { value: 'duplicate', label: 'Duplicate', icon: 'copy' },
  { value: 'export', label: 'Export', icon: 'download' }
];
const DROPDOWN_SPACE = '240px';

function withDropdownSpace(story) {
  return html`<div style="min-height: ${DROPDOWN_SPACE}">${story()}</div>`;
}

function renderMenu(args) {
  if (!args.menu) {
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

function renderSplitButton(args) {
  return html`
    <uds-split-button type=${args.type} variant=${args.variant} size=${args.size} ?round=${args.round}>
      <uds-button>
        ${renderIcon('icon', args.leftIcon)}
        ${args.label}
      </uds-button>
      <uds-toggle-button>
        ${renderIcon('icon-right', args.toggleIcon)}
        ${renderMenu(args)}
      </uds-toggle-button>
    </uds-split-button>
  `;
}

export default {
  title: 'Components/Split Button',
  component: 'uds-split-button',
  tags: ['autodocs'],
  render: renderSplitButton,
  decorators: [withDropdownSpace],
  argTypes: {
    variant: withDefault(STANDARD_ARG_TYPES.variant, 'fill'),
    type: withDefault(STANDARD_ARG_TYPES.type, 'primary'),
    size: withDefault(STANDARD_ARG_TYPES.size, 'medium'),
    label: inSlot({ control: 'text' }, 'default slot of the main uds-button'),
    leftIcon: inSlot(ICON_CONTROL, 'icon slot of the main uds-button'),
    toggleIcon: inSlot(ICON_CONTROL, 'icon-right slot of uds-toggle-button'),
    menu: inSlot({ control: 'boolean' }, 'dropdown slot of uds-toggle-button: uds-menu'),
    round: withDefault({ control: 'boolean' }, 'false')
  },
  args: {
    variant: 'fill',
    type: 'primary',
    size: 'medium',
    label: 'Action',
    leftIcon: '',
    toggleIcon: 'chevron-down',
    menu: true,
    round: false
  }
};

export const Playground = {};

export const WithIcon = {
  tags: ['!dev'],
  args: { leftIcon: 'copy' }
};

export const Round = {
  tags: ['!dev'],
  args: { round: true }
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  render: args => renderMatrix(STANDARD_AXES, combination => renderSplitButton({ ...args, ...combination }))
};
