import { html } from 'lit';
import { renderColumns } from './helpers/layout.js';
import { VARIANTS, HIDDEN_CONTROL, withDefault } from './helpers/axes.js';

const MENU_WIDTH = '440px';

function withMenuWidth(story) {
  return html`<div style="width: ${MENU_WIDTH}">${story()}</div>`;
}

function renderMenu(args) {
  return html`
    <uds-menu variant=${args.variant}>
      <uds-menu-section section-type="actions" label="File">
        <uds-menu-item value="save" type="primary" note="⌘S">
          <i slot="icon" data-lucide="save"></i>
          Save
        </uds-menu-item>
        <uds-menu-item value="save-as" type="secondary" empty-icon note="⌘⇧S" submenu="save-as">
          Save as
        </uds-menu-item>
        <uds-menu-item value="share" type="secondary" disabled>
          <i slot="icon" data-lucide="share"></i>
          Share
        </uds-menu-item>
        <uds-menu-item value="print" type="secondary" empty-icon note="⌘P">
          Print...
        </uds-menu-item>
      </uds-menu-section>
      <uds-menu-section exclusive section-type="options" label="Alignment">
        <uds-menu-item value="left" selected note="⌘⎇L">
          Left
          <i slot="icon-right" data-lucide="align-start-vertical"></i>
        </uds-menu-item>
        <uds-menu-item value="center" note="⌘⎇C">
          Center
          <i slot="icon-right" data-lucide="align-horizontal-justify-center"></i>
        </uds-menu-item>
        <uds-menu-item value="right" note="⌘⎇R">
          Right
          <i slot="icon-right" data-lucide="align-end-vertical"></i>
        </uds-menu-item>
      </uds-menu-section>
      <uds-menu-section section-type="options" label="Appearance">
        <uds-menu-item value="grid" selected note="⇧G">Show grid</uds-menu-item>
        <uds-menu-item value="rulers" selected note="⇧R">Show rulers</uds-menu-item>
        <uds-menu-item value="outlines" note="⇧O">Show outlines</uds-menu-item>
      </uds-menu-section>
      <uds-menu-section section-type="actions">
        <uds-menu-item value="delete" type="danger" note="⌘⌫">
          <i slot="icon" data-lucide="trash-2"></i>
          Delete
        </uds-menu-item>
      </uds-menu-section>
      <uds-menu submenu="save-as">
        <uds-menu-section section-type="actions">
          <uds-menu-item>PDF (print-ready)</uds-menu-item>
          <uds-menu-item>Image (PNG / JPG / SVG)</uds-menu-item>
          <uds-menu-item>Editable File (.docx / .pptx)</uds-menu-item>
        </uds-menu-section>
      </uds-menu>
    </uds-menu>
  `;
}

export default {
  title: 'Components/Menu',
  component: 'uds-menu',
  tags: ['autodocs'],
  render: renderMenu,
  argTypes: {
    variant: withDefault({ control: 'inline-radio', options: VARIANTS }, 'fill')
  },
  args: {
    variant: 'fill'
  }
};

export const Playground = {
  decorators: [withMenuWidth]
};

export const AllVariants = {
  argTypes: {
    variant: HIDDEN_CONTROL
  },
  render: () => renderColumns(VARIANTS, variant => renderMenu({ variant }))
};
