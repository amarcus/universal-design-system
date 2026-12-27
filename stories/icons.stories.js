import { html } from 'lit';
import { ICON_NAMES } from './helpers/icons.js';

function onSearch(event) {
  const query = event.target.value.trim().toLowerCase();
  const items = event.target.closest('.icons').querySelectorAll('.icons-item');

  items.forEach(item => {
    const isMatch = item.dataset.name.includes(query);
    item.style.display = isMatch ? 'flex' : 'none';
  });
}

function renderIcons() {
  return html`
    <div class="icons" style="font-family: var(--uds-font-sans); color: var(--uds-general-text-main, currentColor);">
      <uds-input placeholder="Search icons" style="max-width: 320px; margin-bottom: 16px;" @input=${onSearch}></uds-input>

      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 8px;">
        ${ICON_NAMES.map(name => html`
          <div class="icons-item" data-name=${name} style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 4px; font-size: 12px; text-align: center; word-break: break-all;">
            <i data-lucide=${name}></i>
            <span>${name}</span>
          </div>
        `)}
      </div>
    </div>
  `;
}

export default {
  title: 'Foundations/Icons',
  render: renderIcons
};

export const AllIcons = {};
