export const VARIANTS = ['fill', 'outline', 'ghost', 'text'];
export const TYPES = ['primary', 'secondary', 'danger'];
export const SIZES = ['small', 'medium', 'large'];

export const HIDDEN_CONTROL = { table: { disable: true } };

export const STANDARD_AXES = {
  rows: { key: 'variant', values: VARIANTS },
  groups: { key: 'type', values: TYPES },
  columns: { key: 'size', values: SIZES }
};

export const STANDARD_ARG_TYPES = {
  variant: { control: 'inline-radio', options: VARIANTS },
  type: { control: 'inline-radio', options: TYPES },
  size: { control: 'inline-radio', options: SIZES }
};

export const MATRIX_ARG_TYPES = {
  variant: HIDDEN_CONTROL,
  type: HIDDEN_CONTROL,
  size: HIDDEN_CONTROL
};

export function withDefault(argType, value) {
  return { ...argType, table: { defaultValue: { summary: value } } };
}

export function inSlot(argType, description) {
  return { ...argType, description, table: { ...argType.table, category: 'Slots' } };
}
