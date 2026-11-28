import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES } from './helpers/axes.js';

const DROPDOWN_OPTIONS = ['Option 1', 'Option 2', 'Option 3', 'Option 4'];

function renderDropdown() {
  return html`
    <uds-list slot="dropdown" variant="filled" value="1">
      <uds-list-section>
        ${DROPDOWN_OPTIONS.map((label, index) => html`
          <uds-list-item value=${index + 1} ?selected=${index === 0}>${label}</uds-list-item>
        `)}
      </uds-list-section>
    </uds-list>
  `;
}

function renderToggleButton(args, dropdown = nothing) {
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
      ${dropdown}
    </uds-toggle-button>
  `;
}

export default {
  title: 'Components/Toggle Button',
  component: 'uds-toggle-button',
  tags: ['autodocs'],
  render: args => renderToggleButton(args),
  argTypes: {
    ...STANDARD_ARG_TYPES,
    label: { control: 'text' },
    leftIcon: { control: 'text' },
    rightIcon: { control: 'text' },
    counter: { control: 'text' },
    active: { control: 'boolean' },
    disabled: { control: 'boolean' },
    round: { control: 'boolean' }
  },
  args: {
    variant: 'filled',
    type: 'primary',
    size: 'medium',
    label: 'Action',
    leftIcon: 'copy',
    rightIcon: 'chevron-down',
    counter: '3',
    active: false,
    disabled: false,
    round: false
  }
};

export const Playground = {};

export const Active = {
  args: { active: true }
};

export const Disabled = {
  args: { disabled: true }
};

export const WithDropdown = {
  args: {
    type: 'secondary',
    label: 'Not selected',
    leftIcon: '',
    rightIcon: 'chevrons-up-down',
    counter: ''
  },
  render: args => renderToggleButton(args, renderDropdown())
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  render: args => renderMatrix(STANDARD_AXES, combination => renderToggleButton({ ...args, ...combination }))
};
