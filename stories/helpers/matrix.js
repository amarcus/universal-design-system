import { html, nothing } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';
import './matrix.css';

const LABEL_COLUMN = 1;
const FIRST_DATA_COLUMN = 2;
const SINGLE_GROUP = { key: null, values: [null] };

function formatLabel(value) {
  const text = String(value);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function columnPosition(groupIndex, columnIndex, columnCount) {
  return FIRST_DATA_COLUMN + groupIndex * columnCount + columnIndex;
}

function groupStartClass(columnIndex) {
  if (columnIndex === 0) {
    return 'story-matrix__group-start';
  }
  return '';
}

function buildCombination(axes, row, group, column) {
  const combination = { [axes.rows.key]: row, [axes.columns.key]: column };
  if (axes.groups.key) {
    combination[axes.groups.key] = group;
  }
  return combination;
}

function renderGroupLabels(groups, columnCount) {
  if (!groups.key) {
    return nothing;
  }
  return groups.values.map((group, groupIndex) => {
    const style = {
      gridRow: 1,
      gridColumn: `${columnPosition(groupIndex, 0, columnCount)} / span ${columnCount}`
    };
    return html`
      <div class="story-matrix__group-label story-matrix__group-start" style=${styleMap(style)}>
        ${formatLabel(group)}
      </div>
    `;
  });
}

function renderColumnLabels(axes, gridRow) {
  const { groups, columns } = axes;
  return groups.values.map((group, groupIndex) => columns.values.map((column, columnIndex) => {
    const style = {
      gridRow,
      gridColumn: columnPosition(groupIndex, columnIndex, columns.values.length)
    };
    return html`
      <div class="story-matrix__column-label ${groupStartClass(columnIndex)}" style=${styleMap(style)}>
        ${formatLabel(column)}
      </div>
    `;
  }));
}

function renderRow(axes, row, gridRow, renderCell) {
  const { groups, columns } = axes;
  const label = html`
    <div class="story-matrix__row-label" style=${styleMap({ gridRow, gridColumn: LABEL_COLUMN })}>
      ${formatLabel(row)}
    </div>
  `;
  const cells = groups.values.map((group, groupIndex) => columns.values.map((column, columnIndex) => {
    const style = {
      gridRow,
      gridColumn: columnPosition(groupIndex, columnIndex, columns.values.length)
    };
    return html`
      <div class=${groupStartClass(columnIndex)} style=${styleMap(style)}>
        ${renderCell(buildCombination(axes, row, group, column))}
      </div>
    `;
  }));
  return [label, cells];
}

export function renderMatrix(matrixAxes, renderCell) {
  const axes = { groups: SINGLE_GROUP, ...matrixAxes };
  let headerRows = 1;
  if (axes.groups.key) {
    headerRows = 2;
  }
  return html`
    <div class="story-matrix">
      ${renderGroupLabels(axes.groups, axes.columns.values.length)}
      ${renderColumnLabels(axes, headerRows)}
      ${axes.rows.values.map((row, rowIndex) => renderRow(axes, row, headerRows + rowIndex + 1, renderCell))}
    </div>
  `;
}
