import { html } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES } from './helpers/axes.js';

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
    ...STANDARD_ARG_TYPES,
    value: { control: 'inline-radio', options: OPTIONS.map(option => option.value) },
    round: { control: 'boolean' }
  },
  args: {
    variant: 'filled',
    type: 'primary',
    size: 'medium',
    value: 'day',
    round: false
  }
};

export const Playground = {};

export const Secondary = {
  args: { type: 'secondary' }
};

export const Round = {
  args: { round: true }
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  render: args => renderMatrix(STANDARD_AXES, combination => renderSegment({ ...args, ...combination }))
};
