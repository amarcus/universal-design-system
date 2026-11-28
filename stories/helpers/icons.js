import { html, nothing } from 'lit';

export function renderIcon(slot, name) {
  if (!name) {
    return nothing;
  }
  return html`<i slot=${slot} data-lucide=${name}></i>`;
}
