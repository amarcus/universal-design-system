import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon, ICON_CONTROL } from './helpers/icons.js';
import { STANDARD_AXES, STANDARD_ARG_TYPES, MATRIX_ARG_TYPES, HIDDEN_CONTROL, withDefault, inSlot } from './helpers/axes.js';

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

const DROPDOWN_SPACE = '240px';

function withDropdownSpace(story) {
  return html`<div style="min-height: ${DROPDOWN_SPACE}">${story()}</div>`;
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
        <uds-list-section>
          ${OPTIONS.map(option => html`<uds-list-item value=${option.value}>${option.label}</uds-list-item>`)}
        </uds-list-section>
      </uds-list>
    </uds-combo-box>
  `;
}

export default {
  title: 'Components/Combo Box',
  component: 'uds-combo-box',
  tags: ['autodocs'],
  render: renderComboBox,
  decorators: [withDropdownSpace],
  argTypes: {
    variant: withDefault(STANDARD_ARG_TYPES.variant, 'fill'),
    type: withDefault(STANDARD_ARG_TYPES.type, 'secondary'),
    size: withDefault(STANDARD_ARG_TYPES.size, 'medium'),
    placeholder: { control: 'text' },
    value: { control: 'inline-radio', options: ['', ...OPTIONS.map(option => option.value)] },
    leftIcon: inSlot(ICON_CONTROL, 'icon slot'),
    buttonIcon: inSlot(ICON_CONTROL, 'button slot: uds-button with this icon'),
    counter: { control: 'text' },
    description: { control: 'text' },
    disabled: withDefault({ control: 'boolean' }, 'false'),
    readonly: withDefault({ control: 'boolean' }, 'false'),
    customValue: withDefault({ control: 'boolean' }, 'false'),
    multiple: withDefault({ control: 'boolean' }, 'false'),
    markupTags: HIDDEN_CONTROL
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
  tags: ['!dev'],
  args: { value: 'banana' }
};

export const CustomValue = {
  tags: ['!dev'],
  args: { customValue: true, placeholder: 'Type anything' }
};

export const Disabled = {
  tags: ['!dev'],
  args: { disabled: true, value: 'banana' }
};

export const Readonly = {
  tags: ['!dev'],
  args: { readonly: true, value: 'banana' }
};

export const WithIconAndButton = {
  tags: ['!dev'],
  args: { leftIcon: 'search', buttonIcon: 'info', counter: '4' }
};

export const Multiple = {
  tags: ['!dev'],
  args: { multiple: true, value: 'apple,cherry' }
};

export const MultipleCustomValue = {
  tags: ['!dev'],
  args: { multiple: true, customValue: true, value: 'banana,kiwi', placeholder: 'Type and press Enter or comma' }
};

export const MultipleWithTagsInMarkup = {
  tags: ['!dev'],
  args: { multiple: true, markupTags: true }
};

export const MultipleWrapping = {
  tags: ['!dev'],
  args: { multiple: true, customValue: true, value: 'apple,banana,cherry,grape,kiwi,lemon,mango', leftIcon: 'search', counter: '7' },
  render: args => html`<div style="width: 320px">${renderComboBox(args)}</div>`
};

export const AllVariants = {
  argTypes: MATRIX_ARG_TYPES,
  args: { leftIcon: 'search', buttonIcon: 'info', counter: '3' },
  render: args => renderMatrix(STANDARD_AXES, combination => renderComboBox({ ...args, ...combination }))
};
