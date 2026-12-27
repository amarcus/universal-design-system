import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon, ICON_CONTROL } from './helpers/icons.js';
import { SIZES, HIDDEN_CONTROL, withDefault, inSlot } from './helpers/axes.js';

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
    size: withDefault({ control: 'inline-radio', options: SIZES }, 'medium'),
    label: inSlot({ control: 'text' }, 'default slot'),
    rightIcon: inSlot(ICON_CONTROL, 'icon-right slot'),
    counter: { control: 'text' },
    description: { control: 'text' },
    disabled: withDefault({ control: 'boolean' }, 'false'),
    round: withDefault({ control: 'boolean' }, 'false')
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
  tags: ['!dev'],
  args: { disabled: true }
};

export const WithDescription = {
  tags: ['!dev'],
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
