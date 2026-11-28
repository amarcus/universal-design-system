import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon } from './helpers/icons.js';
import { SIZES, HIDDEN_CONTROL } from './helpers/axes.js';

const STATES = ['enabled', 'disabled'];
const DISABLED_STATE = 'disabled';

function renderToggle(args) {
  return html`
    <uds-toggle
      size=${args.size}
      counter=${args.counter || nothing}
      description=${args.description || nothing}
      ?disabled=${args.disabled}
      ?round=${args.round}
    >
      ${args.label}
      ${renderIcon('icon-right', args.rightIcon)}
    </uds-toggle>
  `;
}

export default {
  title: 'Components/Toggle',
  component: 'uds-toggle',
  tags: ['autodocs'],
  render: renderToggle,
  argTypes: {
    size: { control: 'inline-radio', options: SIZES },
    label: { control: 'text' },
    rightIcon: { control: 'text' },
    counter: { control: 'text' },
    description: { control: 'text' },
    disabled: { control: 'boolean' },
    round: { control: 'boolean' }
  },
  args: {
    size: 'medium',
    label: 'Label',
    rightIcon: 'info',
    counter: '3',
    description: '',
    disabled: false,
    round: false
  }
};

export const Playground = {};

export const Disabled = {
  args: { disabled: true }
};

export const WithDescription = {
  args: { description: 'Additional explanation' }
};

export const AllVariants = {
  argTypes: {
    size: HIDDEN_CONTROL,
    disabled: HIDDEN_CONTROL
  },
  render: args => renderMatrix(
    {
      rows: { key: 'state', values: STATES },
      columns: { key: 'size', values: SIZES }
    },
    ({ state, size }) => renderToggle({ ...args, size, disabled: state === DISABLED_STATE })
  )
};
