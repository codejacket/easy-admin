import { extend, colord, Colord } from 'colord'
import type { Colord as ColordType, AnyColor } from 'colord'
import lchPlugin from "colord/plugins/lch"
import namePlugin from "colord/plugins/names"

extend([lchPlugin, namePlugin])

export { colord }

export type Color = ColordType | AnyColor

export function xyhaToHsl(x: number, y: number, h: number, a: number) {
  const l = (2 - x) * (1 - y)
  const s = x * (1 - y) / (1 - Math.abs(l - 1))
  return toColor({
    h,
    s: 100 * s,
    l: 50 * l,
    a,
  })
}

export function hslToXyha(color: ColordType) {
  const { h, s, l, a } = color.toHsl()
  const L = l / 100
  const S = s / 100
  const absTerm = 1 - Math.abs(2 * L - 1)
  const x = (S * absTerm) / (L + (S / 2) * absTerm)
  return {
    x,
    y: 1 - 2 * L / (2 - x),
    h,
    a
  }
}

export function toColor(color: Color) {
  return color instanceof Colord ? color : colord(color)
}

export function formatColor(color: Color, format: string) {
  const c = toColor(color)
  switch (format) {
    case 'hex':
      return c.toHex()
    case 'rgb':
      return c.toRgb()
    case 'hsl':
      return c.toHsl()
  }
  return c
}

