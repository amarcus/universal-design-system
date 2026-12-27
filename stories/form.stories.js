import { html } from 'lit';
import { withDefault, inSlot } from './helpers/axes.js';

const CHECKBOX_COUNT = 3;
const RADIO_COUNT = 3;
const FORM_WIDTH = '480px';

function repeat(count, renderItem) {
  return Array.from({ length: count }, (_, index) => renderItem(index));
}

function renderField(label, control) {
  return html`
    <uds-field>
      <label slot="label">${label}</label>
      <i slot="label-icon" data-lucide="info"></i>
      ${control}
    </uds-field>
  `;
}

function renderForm(args) {
  return html`
    <div style="width: ${FORM_WIDTH};">
      <uds-form ?disabled=${args.disabled}>
        <uds-form-group>
          <h2 slot="title">${args.title}</h2>
          <p slot="description">${args.description}</p>
          ${renderField('Input field', html`<uds-input placeholder="Placeholder"></uds-input>`)}
          ${renderField('Checkbox group', html`
            <uds-checkbox-group>
              ${repeat(CHECKBOX_COUNT, () => html`<uds-checkbox type="secondary" variant="text">Checkbox</uds-checkbox>`)}
            </uds-checkbox-group>
          `)}
          ${renderField('Radio group', html`
            <uds-radio-group name="story-form-radio" value="option-0">
              ${repeat(RADIO_COUNT, index => html`<uds-radio type="secondary" variant="text" value="option-${index}">Option</uds-radio>`)}
            </uds-radio-group>
          `)}
          ${renderField('Segmented button', html`
            <uds-segment type="secondary" size="medium" variant="fill" value="day">
              <uds-button value="day">Day</uds-button>
              <uds-button value="week">Week</uds-button>
              <uds-button value="month">Month</uds-button>
            </uds-segment>
          `)}
          ${renderField('Toggle', html`<uds-toggle></uds-toggle>`)}
        </uds-form-group>
      </uds-form>
    </div>
  `;
}

export default {
  title: 'Components/Form',
  component: 'uds-form',
  tags: ['autodocs'],
  render: renderForm,
  argTypes: {
    title: inSlot({ control: 'text' }, 'title slot of uds-form-group'),
    description: inSlot({ control: 'text' }, 'description slot of uds-form-group'),
    disabled: withDefault({ control: 'boolean' }, 'false')
  },
  args: {
    title: 'Group title',
    description: 'Group description',
    disabled: false
  }
};

export const Example = {};

export const Disabled = {
  args: { disabled: true }
};
