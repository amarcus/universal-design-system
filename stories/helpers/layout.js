import { html } from 'lit';
import './matrix.css';

export function formatLabel(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function renderColumns(values, renderColumn) {
  return html`
    <div class="story-columns">
      ${values.map(value => html`
        <div>
          <div class="story-column__title">${formatLabel(value)}</div>
          ${renderColumn(value)}
        </div>
      `)}
    </div>
  `;
}

export function renderStack(items) {
  return html`<div class="story-stack">${items}</div>`;
}
