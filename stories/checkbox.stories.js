import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES } from './helpers/axes.js';

const GROUP_ITEMS = ['Checkbox', 'Checkbox', 'Checkbox'];

function renderCheckbox(args) {
  return html`
    <uds-checkbox
      type=${args.type}
      variant=${args.variant}
      size=${args.size}
      counter=${args.counter || nothing}
      description=${args.description || nothing}
      ?checked=${args.checked}
      ?indeterminate=${args.indeterminate}
      ?disabled=${args.disabled}
      ?round=${args.round}
    >
      ${args.label}
      ${renderIcon('icon-right', args.rightIcon)}
    </uds-checkbox>
  `;
}

export default {
  title: 'Components/Checkbox',
  component: 'uds-checkbox',
  tags: ['autodocs'],
  render: renderCheckbox,
  argTypes: {
    ...STANDARD_ARG_TYPES,
    label: { control: 'text' },
    rightIcon: { control: 'text' },
    counter: { control: 'text' },
    description: { control: 'text' },
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    round: { control: 'boolean' }
  },
  args: {
    variant: 'filled',
    type: 'primary',
    size: 'medium',
    label: 'Checkbox',
    rightIcon: 'info',
    counter: '3',
    description: '',
    checked: false,
    indeterminate: false,
    disabled: false,
    round: false
  }
};

export const Playground = {};

export const Checked = {
  args: { checked: true }
};

export const Indeterminate = {
  args: { indeterminate: true }
};

export const Disabled = {
  args: { disabled: true }
};

export const WithDescription = {
  args: { description: 'Additional explanation' }
};

export const Group = {
  argTypes: {
    horizontal: { control: 'boolean' }
  },
  args: {
    horizontal: false
  },
  render: args => html`
    <uds-checkbox-group size=${args.size} ?horizontal=${args.horizontal} ?disabled=${args.disabled}>
      ${GROUP_ITEMS.map(label => renderCheckbox({ ...args, label, checked: false }))}
    </uds-checkbox-group>
  `
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  render: args => renderMatrix(STANDARD_AXES, combination => renderCheckbox({ ...args, ...combination }))
};
