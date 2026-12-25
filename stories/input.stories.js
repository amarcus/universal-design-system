import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES } from './helpers/axes.js';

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
    ...STANDARD_ARG_TYPES,
    placeholder: { control: 'text' },
    value: { control: 'text' },
    leftIcon: { control: 'text' },
    buttonIcon: { control: 'text' },
    counter: { control: 'text' },
    description: { control: 'text' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    multiline: { control: 'boolean' },
    round: { control: 'boolean' },
    inputType: { control: 'select', options: ['text', 'number', 'password', 'email'] },
    stepper: { control: 'boolean' },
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
  args: { value: 'Entered text' }
};

export const Disabled = {
  args: { disabled: true }
};

export const Readonly = {
  args: { readonly: true, value: 'Read-only text' }
};

export const Multiline = {
  args: { multiline: true, leftIcon: '', buttonIcon: '' }
};

export const Stepper = {
  args: { inputType: 'number', stepper: true, value: '5', min: '0', max: '10', leftIcon: '', buttonIcon: '', counter: '' }
};

export const WithDescription = {
  args: { description: 'Helper text' }
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  render: args => renderMatrix(STANDARD_AXES, combination => renderInput({ ...args, ...combination }))
};
