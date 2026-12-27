import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon, ICON_CONTROL } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES, withDefault, inSlot } from './helpers/axes.js';

function renderButton(args) {
  return html`
    <uds-button
      type=${args.type}
      variant=${args.variant}
      size=${args.size}
      counter=${args.counter || nothing}
      ?disabled=${args.disabled}
      ?loading=${args.loading}
      ?round=${args.round}
    >
      ${renderIcon('icon', args.leftIcon)}
      ${args.label}
      ${renderIcon('icon-right', args.rightIcon)}
    </uds-button>
  `;
}

export default {
  title: 'Components/Button',
  component: 'uds-button',
  tags: ['autodocs'],
  render: renderButton,
  argTypes: {
    variant: withDefault(STANDARD_ARG_TYPES.variant, 'fill'),
    type: withDefault(STANDARD_ARG_TYPES.type, 'primary'),
    size: withDefault(STANDARD_ARG_TYPES.size, 'medium'),
    label: inSlot({ control: 'text' }, 'default slot'),
    leftIcon: inSlot(ICON_CONTROL, 'icon slot'),
    rightIcon: inSlot(ICON_CONTROL, 'icon-right slot'),
    counter: { control: 'text' },
    disabled: withDefault({ control: 'boolean' }, 'false'),
    loading: withDefault({ control: 'boolean' }, 'false'),
    round: withDefault({ control: 'boolean' }, 'false')
  },
  args: {
    variant: 'fill',
    type: 'primary',
    size: 'medium',
    label: 'Action',
    leftIcon: 'copy',
    rightIcon: 'chevron-right',
    counter: '3',
    disabled: false,
    loading: false,
    round: false
  }
};

export const Playground = {};

export const Primary = {
  tags: ['!dev'],
  args: { type: 'primary' }
};

export const Secondary = {
  tags: ['!dev'],
  args: { type: 'secondary' }
};

export const Danger = {
  tags: ['!dev'],
  args: { type: 'danger' }
};

export const Disabled = {
  tags: ['!dev'],
  args: { disabled: true }
};

export const Loading = {
  tags: ['!dev'],
  args: { loading: true }
};

export const Round = {
  tags: ['!dev'],
  args: { round: true }
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  render: args => renderMatrix(
    STANDARD_AXES,
    combination => renderButton({ ...args, ...combination })
  )
};
