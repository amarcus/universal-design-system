import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon, ICON_CONTROL } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES, withDefault, inSlot } from './helpers/axes.js';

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
    variant: withDefault(STANDARD_ARG_TYPES.variant, 'text'),
    type: withDefault(STANDARD_ARG_TYPES.type, 'primary'),
    size: withDefault(STANDARD_ARG_TYPES.size, 'medium'),
    label: inSlot({ control: 'text' }, 'default slot'),
    rightIcon: inSlot(ICON_CONTROL, 'icon-right slot'),
    counter: { control: 'text' },
    description: { control: 'text' },
    checked: withDefault({ control: 'boolean' }, 'false'),
    disabled: withDefault({ control: 'boolean' }, 'false'),
    round: withDefault({ control: 'boolean' }, 'false')
  },
  args: {
    variant: 'fill',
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
  tags: ['!dev'],
  args: { checked: true }
};

export const Disabled = {
  tags: ['!dev'],
  args: { disabled: true }
};

export const WithDescription = {
  tags: ['!dev'],
  args: { description: 'Additional explanation' }
};

export const Group = {
  tags: ['!dev'],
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
