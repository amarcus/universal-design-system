import { html } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES, withDefault } from './helpers/axes.js';

const OPTIONS = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' }
];

function renderSegment(args) {
  return html`
    <uds-segment type=${args.type} variant=${args.variant} size=${args.size} value=${args.value} ?round=${args.round}>
      ${OPTIONS.map(option => html`<uds-button value=${option.value}>${option.label}</uds-button>`)}
    </uds-segment>
  `;
}

export default {
  title: 'Components/Segment',
  component: 'uds-segment',
  tags: ['autodocs'],
  render: renderSegment,
  argTypes: {
    variant: withDefault(STANDARD_ARG_TYPES.variant, 'fill'),
    type: withDefault(STANDARD_ARG_TYPES.type, 'secondary'),
    size: withDefault(STANDARD_ARG_TYPES.size, 'medium'),
    value: { control: 'inline-radio', options: OPTIONS.map(option => option.value) },
    round: withDefault({ control: 'boolean' }, 'false')
  },
  args: {
    variant: 'fill',
    type: 'secondary',
    size: 'medium',
    value: 'day',
    round: false
  }
};

export const Playground = {};

export const Secondary = {
  tags: ['!dev'],
  args: { type: 'secondary' }
};

export const Round = {
  tags: ['!dev'],
  args: { round: true }
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  render: args => renderMatrix(STANDARD_AXES, combination => renderSegment({ ...args, ...combination }))
};
