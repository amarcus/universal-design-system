import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES } from './helpers/axes.js';

const GROUP_OPTIONS = ['first', 'second', 'third'];

function renderRadio(args) {
  return html`
    <uds-radio
      type=${args.type}
      variant=${args.variant}
      size=${args.size}
      value=${args.value || nothing}
      counter=${args.counter || nothing}
      description=${args.description || nothing}
      ?checked=${args.checked}
      ?disabled=${args.disabled}
      ?round=${args.round}
    >
      ${args.label}
      ${renderIcon('icon-right', args.rightIcon)}
    </uds-radio>
  `;
}

export default {
  title: 'Components/Radio',
  component: 'uds-radio',
  tags: ['autodocs'],
  render: renderRadio,
  argTypes: {
    ...STANDARD_ARG_TYPES,
    label: { control: 'text' },
    rightIcon: { control: 'text' },
    counter: { control: 'text' },
    description: { control: 'text' },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    round: { control: 'boolean' }
  },
  args: {
    variant: 'filled',
    type: 'primary',
    size: 'medium',
    label: 'Option',
    rightIcon: 'info',
    counter: '3',
    description: '',
    checked: false,
    disabled: false,
    round: false
  }
};

export const Playground = {};

export const Checked = {
  args: { checked: true }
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
    <uds-radio-group name="story-group" value=${GROUP_OPTIONS[0]} size=${args.size} ?horizontal=${args.horizontal} ?disabled=${args.disabled}>
      ${GROUP_OPTIONS.map(value => renderRadio({ ...args, value, checked: false }))}
    </uds-radio-group>
  `
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  render: args => renderMatrix(STANDARD_AXES, combination => renderRadio({ ...args, ...combination }))
};
