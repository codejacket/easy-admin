export const TYPES = ['primary', 'success', 'info', 'warning', 'danger']

export const SIZE_MAP = {
  small: 24,
  default: 32,
  large: 40,
}

export const SHAPE_MAP = {
  circle: '50%',
  square: '3px',
}

export const VECTOR_MAP: Record<string, { x: number; y: number }> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
  'up-left': { x: -1, y: -1 },
  'up-right': { x: 1, y: -1 },
  'down-left': { x: -1, y: 1 },
  'down-right': { x: 1, y: 1 },
}

export const ARRANGEMENT_SPREAD_MAP = {
  linear: 0,
  circle: 2 * Math.PI,
  'semi-circle': Math.PI,
  'quarter-circle': Math.PI / 2,
}
