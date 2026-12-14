import type { Nilable } from '@easy/types'

/**
 * 给数值添加单位，默认 px
 * @param value 数值
 * @param unit 单位
 */
export function addUnit(value: Nilable<number | string>, unit = 'px'): string {
  if (!value && value !== 0) return ''
  return typeof value === 'number' ? value + unit : String(value)
}

/**
 * 剥离单位，解析出数字
 * @param value 带单位字符串
 * @param unit 要移除的单位
 */
export function parseUnit(value: string, unit = 'px'): number {
  return parseFloat(value.replace(unit, ''))
}

/**
 * 栅格占比计算，24栅格转百分比
 * @param num 栅格份数 1‑24
 */
export function calcSpan(num: number): string {
  return (num / 24) * 100 + '%'
}
