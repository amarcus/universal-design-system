import { html, nothing } from 'lit';
import { renderMatrix } from './helpers/matrix.js';
import { renderIcon } from './helpers/icons.js';
import { HIDDEN_CONTROL } from './helpers/axes.js';

const LEVELS = ['browser', 'panel', 'section', 'body'];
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
    level: { control: 'inline-radio', options: LEVELS },
    leftIcon: { control: 'text' },
    rightIcon: { control: 'text' },
    counter: { control: 'text' },
    closeButton: { control: 'boolean' },
    delimiters: { control: 'boolean' },
    stretch: { control: 'boolean' },
    sliding: { control: 'boolean' }
  },
  args: {
    level: 'browser',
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
  args: { level: 'section', closeButton: false }
};

export const WithDelimiters = {
  args: { delimiters: true }
};

export const Stretch = {
  args: { stretch: true },
  render: args => html`<div style="width: ${STRETCH_WIDTH};">${renderTabs(args)}</div>`
};

export const Sliding = {
  args: { level: 'body', sliding: true, closeButton: false }
};

export const AllLevels = {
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
