import { html, nothing } from 'lit';
import { renderColumns, renderStack, formatLabel } from './helpers/layout.js';
import { renderIcon } from './helpers/icons.js';
import { VARIANTS, HIDDEN_CONTROL } from './helpers/axes.js';

const LIST_TYPES = ['primary', 'secondary'];
const ITEMS_PER_SECTION = 3;
const SUBLIST_ID = 'story-sublist';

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

function renderItem(args, index, sublist) {
  return html`
    <uds-list-item note=${args.note || nothing} sublist=${sublist || nothing} ?selected=${index === 0}>
      ${renderIcon('icon', args.icon)}
      ${args.label}
      ${renderItemButtons(args)}
    </uds-list-item>
  `;
}

function renderSection(args, sublist) {
  const indexes = Array.from({ length: ITEMS_PER_SECTION }, (_, index) => index);
  return html`
    <uds-list-section label=${args.sectionLabel || nothing}>
      ${indexes.map(index => renderItem(args, index, index === 1 && sublist))}
    </uds-list-section>
  `;
}

function renderList(args) {
  const sublist = `${SUBLIST_ID}-${args.type}-${args.variant}`;
  return html`
    <uds-list variant=${args.variant} type=${args.type}>
      ${renderSection(args)}
      ${renderSection(args, sublist)}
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
  argTypes: {
    variant: { control: 'inline-radio', options: VARIANTS },
    type: { control: 'inline-radio', options: LIST_TYPES },
    label: { control: 'text' },
    sectionLabel: { control: 'text' },
    icon: { control: 'text' },
    note: { control: 'text' },
    buttons: { control: 'boolean' }
  },
  args: {
    variant: 'filled',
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
