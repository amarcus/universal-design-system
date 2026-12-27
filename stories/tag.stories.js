import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon, ICON_CONTROL } from './helpers/icons.js';
import { SIZES, HIDDEN_CONTROL, withDefault, inSlot } from './helpers/axes.js';

const VARIANTS = ['fill', 'outline'];
const TYPES = ['primary', 'secondary'];

function onRemove(event) {
  event.target.remove();
}

function renderTitle(title) {
  if (!title) {
    return nothing;
  }
  return html`<span slot="title">${title}</span>`;
}

function renderTag(args) {
  return html`
    <uds-tag
      type=${args.type}
      variant=${args.variant}
      size=${args.size}
      ?disabled=${args.disabled}
      ?removable=${args.removable}
      ?interactive=${args.interactive}
      @remove=${onRemove}
    >
      ${renderTitle(args.title)}
      ${renderIcon('icon', args.icon)}
      ${args.label}
    </uds-tag>
  `;
}

export default {
  title: 'Components/Tag',
  component: 'uds-tag',
  tags: ['autodocs'],
  render: renderTag,
  argTypes: {
    type: withDefault({ control: 'inline-radio', options: TYPES }, 'primary'),
    variant: withDefault({ control: 'inline-radio', options: VARIANTS }, 'fill'),
    size: withDefault({ control: 'inline-radio', options: SIZES }, 'small'),
    title: inSlot({ control: 'text' }, 'title slot'),
    icon: inSlot(ICON_CONTROL, 'icon slot'),
    label: inSlot({ control: 'text' }, 'default slot'),
    disabled: withDefault({ control: 'boolean' }, 'false'),
    removable: withDefault({ control: 'boolean' }, 'false'),
    interactive: withDefault({ control: 'boolean' }, 'false')
  },
  args: {
    type: 'primary',
    variant: 'fill',
    size: 'small',
    title: 'Title:',
    icon: 'tag',
    label: 'Label',
    disabled: false,
    removable: true,
    interactive: false
  }
};

export const Playground = {};

export const Interactive = {
  tags: ['!dev'],
  args: { interactive: true }
};

export const Disabled = {
  tags: ['!dev'],
  args: { disabled: true }
};

export const AllVariants = {
  argTypes: {
    type: HIDDEN_CONTROL,
    variant: HIDDEN_CONTROL,
    size: HIDDEN_CONTROL
  },
  render: args => renderMatrix(
    {
      rows: { key: 'variant', values: VARIANTS },
      groups: { key: 'type', values: TYPES },
      columns: { key: 'size', values: SIZES }
    },
    ({ variant, type, size }) => renderTag({ ...args, variant, type, size })
  )
};
