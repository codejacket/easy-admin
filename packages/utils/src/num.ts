/**
 * 安全转为数字，合法数字字符串转number，否则返回 undefined / NaN
 */
export function toNumeric(value: unknown): number | undefined {
  if (typeof value === 'number') return value
  if (typeof value !== 'string') return void 0
  return /^[+-]?\d+(\.\d+)?$/.test(value) ? Number(value) : NaN
}

/**
 * 判断是否为合法数字（数字类型 / 纯数字字符串）
 */
export function isNumeric(value: unknown): boolean {
  if (typeof value === 'number') return true
  if (typeof value !== 'string') return false
  return /^(?:-|\+)?\d+(?:\.\d+)?$/.test(value)
}

/**
 * 判断是否为纯数字字符串
 */
export function isPureNumber(str: string): boolean {
  return /^\d+$/.test(str)
}
