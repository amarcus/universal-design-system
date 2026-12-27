import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon, ICON_CONTROL } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES, withDefault, inSlot } from './helpers/axes.js';

function renderActionButton(args) {
  if (!args.buttonIcon) {
    return nothing;
  }
  return html`
    <uds-button slot="button" type="secondary" variant="text" size="small">
      ${renderIcon('icon', args.buttonIcon)}
    </uds-button>
  `;
}

function renderInput(args) {
  return html`
    <uds-input
      type=${args.type}
      variant=${args.variant}
      size=${args.size}
      placeholder=${args.placeholder || nothing}
      value=${args.value || nothing}
      counter=${args.counter || nothing}
      description=${args.description || nothing}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?multiline=${args.multiline}
      ?round=${args.round}
      input-type=${args.inputType || nothing}
      ?stepper=${args.stepper}
      min=${args.min || nothing}
      max=${args.max || nothing}
      step=${args.step || nothing}
    >
      ${renderIcon('icon', args.leftIcon)}
      ${renderActionButton(args)}
    </uds-input>
  `;
}

export default {
  title: 'Components/Input',
  component: 'uds-input',
  tags: ['autodocs'],
  render: renderInput,
  argTypes: {
    variant: withDefault(STANDARD_ARG_TYPES.variant, 'fill'),
    type: withDefault(STANDARD_ARG_TYPES.type, 'secondary'),
    size: withDefault(STANDARD_ARG_TYPES.size, 'medium'),
    placeholder: { control: 'text' },
    value: { control: 'text' },
    leftIcon: inSlot(ICON_CONTROL, 'icon slot'),
    buttonIcon: inSlot(ICON_CONTROL, 'button slot: uds-button with this icon'),
    counter: { control: 'text' },
    description: { control: 'text' },
    disabled: withDefault({ control: 'boolean' }, 'false'),
    readonly: withDefault({ control: 'boolean' }, 'false'),
    multiline: withDefault({ control: 'boolean' }, 'false'),
    round: withDefault({ control: 'boolean' }, 'false'),
    inputType: withDefault({ control: 'select', options: ['text', 'number', 'password', 'email'] }, 'text'),
    stepper: withDefault({ control: 'boolean' }, 'false'),
    min: { control: 'text' },
    max: { control: 'text' },
    step: { control: 'text' }
  },
  args: {
    variant: 'fill',
    type: 'primary',
    size: 'medium',
    placeholder: 'Placeholder',
    value: '',
    leftIcon: 'search',
    buttonIcon: 'mic',
    counter: '3',
    description: '',
    disabled: false,
    readonly: false,
    multiline: false,
    round: false,
    inputType: 'text',
    stepper: false,
    min: '',
    max: '',
    step: ''
  }
};

export const Playground = {};

export const WithValue = {
  tags: ['!dev'],
  args: { value: 'Entered text' }
};

export const Disabled = {
  tags: ['!dev'],
  args: { disabled: true }
};

export const Readonly = {
  tags: ['!dev'],
  args: { readonly: true, value: 'Read-only text' }
};

export const Multiline = {
  tags: ['!dev'],
  args: { multiline: true, leftIcon: '', buttonIcon: '' }
};

export const Stepper = {
  tags: ['!dev'],
  args: { inputType: 'number', stepper: true, value: '5', min: '0', max: '10', leftIcon: '', buttonIcon: '', counter: '' }
};

export const WithDescription = {
  tags: ['!dev'],
  args: { description: 'Helper text' }
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  render: args => renderMatrix(STANDARD_AXES, combination => renderInput({ ...args, ...combination }))
};
