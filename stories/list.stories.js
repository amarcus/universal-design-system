import { html, nothing } from 'lit';
import { renderColumns, renderStack, formatLabel } from './helpers/layout.js';
import { renderIcon, ICON_CONTROL } from './helpers/icons.js';
import { VARIANTS, HIDDEN_CONTROL, withDefault, inSlot } from './helpers/axes.js';

const LIST_TYPES = ['primary', 'secondary'];
const ITEMS_PER_SECTION = 3;
const SUBLIST_ID = 'story-sublist';

const LIST_WIDTH = '440px';

function withListWidth(story) {
  return html`<div style="width: ${LIST_WIDTH}">${story()}</div>`;
}

function renderItemButtons(args) {
  if (!args.buttons) {
    return nothing;
  }
  return html`
    <uds-button slot="button-1" type="secondary" variant="text" size="small">
      <i slot="icon" data-lucide="pencil"></i>
    </uds-button>
    <uds-button slot="button-2" type="secondary" variant="text" size="small">
      <i slot="icon" data-lucide="trash-2"></i>
    </uds-button>
  `;
}

function renderItem(args, value, index, sublist) {
  return html`
    <uds-list-item value=${value} note=${args.note || nothing} sublist=${sublist || nothing} ?selected=${index === 0}>
      ${renderIcon('icon', args.icon)}
      ${args.label}
      ${renderItemButtons(args)}
    </uds-list-item>
  `;
}

function renderSection(args, sectionIndex, sublist) {
  const indexes = Array.from({ length: ITEMS_PER_SECTION }, (_, index) => index);
  return html`
    <uds-list-section label=${args.sectionLabel || nothing}>
      ${indexes.map(index => renderItem(args, `item-${sectionIndex}-${index}`, index, index === 1 && sublist))}
    </uds-list-section>
  `;
}

function renderList(args) {
  const sublist = `${SUBLIST_ID}-${args.type}-${args.variant}`;
  return html`
    <uds-list variant=${args.variant} type=${args.type}>
      ${renderSection(args, 1)}
      ${renderSection(args, 2, sublist)}
      <uds-list sublist=${sublist}>
        <uds-list-section>
          <uds-list-item>Nested item</uds-list-item>
          <uds-list-item>Nested item</uds-list-item>
        </uds-list-section>
      </uds-list>
    </uds-list>
  `;
}

export default {
  title: 'Components/List',
  component: 'uds-list',
  tags: ['autodocs'],
  render: renderList,
  decorators: [withListWidth],
  argTypes: {
    variant: withDefault({ control: 'inline-radio', options: VARIANTS }, 'fill'),
    type: withDefault({ control: 'inline-radio', options: LIST_TYPES }, 'primary'),
    label: inSlot({ control: 'text' }, 'default slot of uds-list-item'),
    sectionLabel: { control: 'text' },
    icon: inSlot(ICON_CONTROL, 'icon slot of uds-list-item'),
    note: { control: 'text' },
    buttons: inSlot({ control: 'boolean' }, 'button-1 and button-2 slots of uds-list-item')
  },
  args: {
    variant: 'fill',
    type: 'primary',
    label: 'Label',
    sectionLabel: 'Section',
    icon: 'copy',
    note: '1',
    buttons: true
  }
};

export const Playground = {};

export const Simple = {
  tags: ['!dev'],
  args: { icon: '', note: '', buttons: false, sectionLabel: '' }
};

export const AllVariants = {
  argTypes: {
    variant: HIDDEN_CONTROL,
    type: HIDDEN_CONTROL
  },
  render: args => renderStack(LIST_TYPES.map(type => html`
    <div>
      <div class="story-column__title">${formatLabel(type)}</div>
      ${renderColumns(VARIANTS, variant => renderList({ ...args, type, variant }))}
    </div>
  `))
};
