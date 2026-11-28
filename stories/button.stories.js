import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES } from './helpers/axes.js';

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
    ...STANDARD_ARG_TYPES,
    label: { control: 'text' },
    leftIcon: { control: 'text' },
    rightIcon: { control: 'text' },
    counter: { control: 'text' },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    round: { control: 'boolean' }
  },
  args: {
    variant: 'filled',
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
  args: { type: 'primary' }
};

export const Secondary = {
  args: { type: 'secondary' }
};

export const Danger = {
  args: { type: 'danger' }
};

export const Disabled = {
  args: { disabled: true }
};

export const Loading = {
  args: { loading: true }
};

export const Round = {
  args: { round: true }
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  render: args => renderMatrix(
    STANDARD_AXES,
    combination => renderButton({ ...args, ...combination })
  )
};
