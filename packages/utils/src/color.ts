import { colord, extend } from 'colord'
import type { AnyColor, Colord } from 'colord'
import lchPlugin from 'colord/plugins/lch'
import namePlugin from 'colord/plugins/names'

extend([lchPlugin, namePlugin])

export type Color = AnyColor | Colord

// 混合颜色
export function mixColor(...colors: Color[]) {
  return colord(
    colors.reduce<{ r: number; g: number; b: number; a: number }>(
      (acc, color) => {
        const { r, g, b, a } = colord(color).toRgb()
        acc.r += acc.a * a * r
        acc.g += acc.a * a * g
        acc.b += acc.a * a * b
        acc.a *= 1 - a
        return acc
      },
      { r: 0, g: 0, b: 0, a: 1 },
    ),
  ).alpha(1)
}

// 淡化颜色
export function fade(color: Color, opacity: number): string {
  return colord(color).alpha(opacity).toHex()
}

// 颜色取反
export function invert(color: Color): string {
  return colord(color).invert().toHex()
}

// 格式化颜色
export function formatColor(color: Color, format = 'hex') {
  const cd = colord(color)
  switch (format) {
    case 'hex':
      return cd.toHex()
    case 'rgb':
      return cd.toRgb()
    case 'hsl':
      return cd.toHsl()
    case 'lch':
      return cd.toLch()
  }
  return color
}

export { colord }
