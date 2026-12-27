import { html } from 'lit';
import { SIZES, withDefault } from './helpers/axes.js';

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
    type: withDefault({ control: 'inline-radio', options: TYPES }, 'secondary'),
    variant: withDefault({ control: 'inline-radio', options: VARIANTS }, 'fill'),
    size: withDefault({ control: 'inline-radio', options: SIZES }, 'small'),
    disabled: withDefault({ control: 'boolean' }, 'false'),
    width: { control: { type: 'range', min: 120, max: 600, step: 10 }, description: 'width of the story container', table: { category: 'Story' } }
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
  tags: ['!dev'],
  args: { disabled: true }
};
