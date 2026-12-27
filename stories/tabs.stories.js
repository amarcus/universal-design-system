import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon, ICON_CONTROL } from './helpers/icons.js';
import { HIDDEN_CONTROL, withDefault, inSlot } from './helpers/axes.js';

const LEVELS = ['browser', 'body', 'section', 'panel'];
const DELIMITER_MODES = ['default', 'with delimiters'];
const DELIMITED_MODE = 'with delimiters';
const STRETCH_WIDTH = '600px';

const TABS = [
  { value: 'overview', label: 'Overview' },
  { value: 'details', label: 'Details' },
  { value: 'settings', label: 'Settings' }
];

function renderCloseButton(args) {
  if (!args.closeButton) {
    return nothing;
  }
  return html`
    <uds-button slot="button" type="secondary" variant="text" size="small">
      <i slot="icon" data-lucide="x"></i>
    </uds-button>
  `;
}

function renderTab(tab, args) {
  return html`
    <uds-tab value=${tab.value} counter=${args.counter || nothing}>
      ${renderIcon('icon-top', args.topIcon)}
      ${renderIcon('icon', args.leftIcon)}
      ${tab.label}
      ${renderIcon('icon-right', args.rightIcon)}
      ${renderCloseButton(args)}
    </uds-tab>
  `;
}

function renderTabs(args) {
  return html`
    <uds-tabs
      level=${args.level}
      value=${TABS[0].value}
      ?delimiters=${args.delimiters}
      ?stretch=${args.stretch}
      ?sliding=${args.sliding}
    >
      ${TABS.map(tab => renderTab(tab, args))}
    </uds-tabs>
  `;
}

export default {
  title: 'Components/Tabs',
  component: 'uds-tabs',
  tags: ['autodocs'],
  render: renderTabs,
  argTypes: {
    level: withDefault({ control: 'inline-radio', options: LEVELS }, 'body'),
    topIcon: inSlot(ICON_CONTROL, 'icon-top slot of uds-tab'),
    leftIcon: inSlot(ICON_CONTROL, 'icon slot of uds-tab'),
    rightIcon: inSlot(ICON_CONTROL, 'icon-right slot of uds-tab'),
    counter: { control: 'text' },
    closeButton: inSlot({ control: 'boolean' }, 'button slot of uds-tab: close button'),
    delimiters: withDefault({ control: 'boolean' }, 'false'),
    stretch: withDefault({ control: 'boolean' }, 'false'),
    sliding: withDefault({ control: 'boolean', description: 'only for body level' }, 'false')
  },
  args: {
    level: 'browser',
    topIcon: '',
    leftIcon: 'star',
    rightIcon: '',
    counter: '',
    closeButton: true,
    delimiters: false,
    stretch: false,
    sliding: false
  }
};

export const Playground = {};

export const Section = {
  tags: ['!dev'],
  args: { level: 'section', closeButton: false }
};

export const WithDelimiters = {
  tags: ['!dev'],
  args: { delimiters: true }
};

export const Stretch = {
  tags: ['!dev'],
  args: { stretch: true },
  render: args => html`<div style="width: ${STRETCH_WIDTH};">${renderTabs(args)}</div>`
};

export const Sliding = {
  tags: ['!dev'],
  args: { level: 'body', sliding: true, closeButton: false }
};

export const AllVariants = {
  argTypes: {
    level: HIDDEN_CONTROL,
    delimiters: HIDDEN_CONTROL,
    stretch: HIDDEN_CONTROL
  },
  render: args => renderMatrix(
    {
      rows: { key: 'level', values: LEVELS },
      columns: { key: 'delimiterMode', values: DELIMITER_MODES }
    },
    ({ level, delimiterMode }) => renderTabs({ ...args, level, delimiters: delimiterMode === DELIMITED_MODE })
  )
};
