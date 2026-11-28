import { html } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES } from './helpers/axes.js';

function renderSplitButton(args) {
  return html`
    <uds-split-button type=${args.type} variant=${args.variant} size=${args.size} ?round=${args.round}>
      <uds-button>
        ${renderIcon('icon', args.leftIcon)}
        ${args.label}
      </uds-button>
      <uds-toggle-button>
        ${renderIcon('icon-right', args.toggleIcon)}
      </uds-toggle-button>
    </uds-split-button>
  `;
}

export default {
  title: 'Components/Split Button',
  component: 'uds-split-button',
  tags: ['autodocs'],
  render: renderSplitButton,
  argTypes: {
    ...STANDARD_ARG_TYPES,
    label: { control: 'text' },
    leftIcon: { control: 'text' },
    toggleIcon: { control: 'text' },
    round: { control: 'boolean' }
  },
  args: {
    variant: 'filled',
    type: 'primary',
    size: 'medium',
    label: 'Action',
    leftIcon: '',
    toggleIcon: 'chevron-down',
    round: false
  }
};

export const Playground = {};

export const WithIcon = {
  args: { leftIcon: 'copy' }
};

export const Round = {
  args: { round: true }
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  render: args => renderMatrix(STANDARD_AXES, combination => renderSplitButton({ ...args, ...combination }))
};
