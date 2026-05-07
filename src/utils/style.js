import { isNumber, isString } from 'lodash-es'

export function toPix(value) {
  switch (typeof value) {
    case 'number':
      return `${value}px`
    case 'string':
      return value
  }
}

export function toNumeric(value) {
  if (isNumber(value)) return value
  if (!isString(value)) return undefined
  return /^[+-]?\d+(\.\d+)?$/.test(value) ? Number(value) : NaN
}

export function isNumeric(value) {
  if (isNumber(value)) return true
  if (!isString(value)) return false
  return /^(?:-|\+)?\d+(?:\.\d+)?$/.test(value)
}

export function calcSpan(num) {
  return (num / 24) * 100 + '%'
}
