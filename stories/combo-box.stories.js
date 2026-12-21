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

function renderTags(args) {
  if (!args.markupTags) {
    return nothing;
  }
  return html`
    <uds-tags slot="tags" type="primary" variant="outline">
      <uds-tag value="apple">Apple</uds-tag>
      <uds-tag value="grape">Grape</uds-tag>
    </uds-tags>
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
      ?multiple=${args.multiple}
    >
      ${renderTags(args)}
      ${renderIcon('icon', args.leftIcon)}
      ${renderActionButton(args)}
      <uds-list slot="dropdown" variant="fill">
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
    customValue: { control: 'boolean' },
    multiple: { control: 'boolean' },
    markupTags: { control: 'boolean' }
  },
  args: {
    variant: 'fill',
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
    customValue: false,
    multiple: false,
    markupTags: false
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

export const Multiple = {
  args: { multiple: true, value: 'apple,cherry' }
};

export const MultipleCustomValue = {
  args: { multiple: true, customValue: true, value: 'banana,kiwi', placeholder: 'Type and press Enter or comma' }
};

export const MultipleWithTagsInMarkup = {
  args: { multiple: true, markupTags: true }
};

export const MultipleWrapping = {
  args: { multiple: true, customValue: true, value: 'apple,banana,cherry,grape,kiwi,lemon,mango', leftIcon: 'search', counter: '7' },
  render: args => html`<div style="width: 320px">${renderComboBox(args)}</div>`
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  args: { leftIcon: 'search', buttonIcon: 'info', counter: '3' },
  render: args => renderMatrix(STANDARD_AXES, combination => renderComboBox({ ...args, ...combination }))
};
