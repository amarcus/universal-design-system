import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES } from './helpers/axes.js';

const OPTIONS = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'grape', label: 'Grape' }
];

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

function renderComboBox(args) {
  return html`
    <uds-combo-box
      type=${args.type}
      variant=${args.variant}
      size=${args.size}
      placeholder=${args.placeholder || nothing}
      value=${args.value || nothing}
      counter=${args.counter || nothing}
      description=${args.description || nothing}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?custom-value=${args.customValue}
    >
      ${renderIcon('icon', args.leftIcon)}
      ${renderActionButton(args)}
      <uds-list slot="dropdown" variant="filled">
        ${OPTIONS.map(option => html`<uds-list-item value=${option.value}>${option.label}</uds-list-item>`)}
      </uds-list>
    </uds-combo-box>
  `;
}

export default {
  title: 'Components/Combo Box',
  component: 'uds-combo-box',
  tags: ['autodocs'],
  render: renderComboBox,
  argTypes: {
    ...STANDARD_ARG_TYPES,
    placeholder: { control: 'text' },
    value: { control: 'inline-radio', options: ['', ...OPTIONS.map(option => option.value)] },
    leftIcon: { control: 'text' },
    buttonIcon: { control: 'text' },
    counter: { control: 'text' },
    description: { control: 'text' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    customValue: { control: 'boolean' }
  },
  args: {
    variant: 'filled',
    type: 'secondary',
    size: 'medium',
    placeholder: 'Choose fruit',
    value: '',
    leftIcon: '',
    buttonIcon: '',
    counter: '',
    description: '',
    disabled: false,
    readonly: false,
    customValue: false
  }
};

export const Playground = {};

export const WithValue = {
  args: { value: 'banana' }
};

export const CustomValue = {
  args: { customValue: true, placeholder: 'Type anything' }
};

export const Disabled = {
  args: { disabled: true, value: 'banana' }
};

export const Readonly = {
  args: { readonly: true, value: 'banana' }
};

export const WithIconAndButton = {
  args: { leftIcon: 'search', buttonIcon: 'info', counter: '4' }
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  args: { leftIcon: 'search', buttonIcon: 'info', counter: '3' },
  render: args => renderMatrix(STANDARD_AXES, combination => renderComboBox({ ...args, ...combination }))
};
