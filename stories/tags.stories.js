import { html } from 'lit';
import { SIZES } from './helpers/axes.js';

const VARIANTS = ['fill', 'outline'];
const TYPES = ['primary', 'secondary'];
const LABELS = ['Apple', 'Banana', 'Cherry', 'Grape', 'Kiwi'];

function renderTags(args) {
  return html`
    <div style="width: ${args.width}px">
      <uds-tags
        type=${args.type}
        variant=${args.variant}
        size=${args.size}
        ?disabled=${args.disabled}
      >
        ${LABELS.map(label => html`<uds-tag removable>${label}</uds-tag>`)}
      </uds-tags>
    </div>
  `;
}

export default {
  title: 'Components/Tags',
  component: 'uds-tags',
  tags: ['autodocs'],
  render: renderTags,
  argTypes: {
    type: { control: 'inline-radio', options: TYPES },
    variant: { control: 'inline-radio', options: VARIANTS },
    size: { control: 'inline-radio', options: SIZES },
    disabled: { control: 'boolean' },
    width: { control: { type: 'range', min: 120, max: 600, step: 10 } }
  },
  args: {
    type: 'secondary',
    variant: 'fill',
    size: 'medium',
    disabled: false,
    width: 300
  }
};

export const Playground = {};

export const Disabled = {
  args: { disabled: true }
};
