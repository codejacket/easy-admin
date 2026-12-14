
import { useEyeDropper, useMouse, useMousePressed } from '@vueuse/core'
import type { Colord } from 'colord'
import { clamp } from 'lodash-es'
import { reactive, computed, ref, watch, nextTick } from 'vue'
import type { Ref, ShallowRef } from 'vue'

import { toColor, hslToXyha, xyhaToHsl, type Color } from '../../../utils'
import type { ColorFormat } from './index'

export function useColorPicker(
  currentColor: Ref<Color | undefined>,
  mode: Ref<ColorFormat>,
  panelRef: ShallowRef<HTMLDivElement | null>,
  disabled: Ref<boolean>
) {
  const { x: mouseX, y: mouseY } = useMouse()
  const { pressed } = useMousePressed({ target: panelRef })

  const left = ref(0)
  const top = ref(0)
  const hue = ref(0)
  const alpha = ref(100)

  const inputs = reactive({
    hex: '#000',
    rgb: { r: 0, g: 0, b: 0, a: 1 },
    hsl: { h: 0, s: 0, l: 0, a: 1 },
  })
  const color = computed(() => toColor(currentColor.value || '#000'))
  const { open } = useEyeDropper()

  let isUpdating = false
  watch([color, mode], ([color]) => {
    if (isUpdating) return
    updateLtha(color)
    updateInputs(color)
  }, {
    immediate: true,
  })

  watch([mouseX, mouseY, pressed], async ([mouseX, mouseY, pressed]) => {
    if (disabled.value) return
    if (pressed) {
      const { width, height, x, y } = getPanelRect()
      const l = clamp(mouseX - x, 0, width)
      const t = clamp(mouseY - y, 0, height)
      left.value = l
      top.value = t
      await changeLtha(l, t, hue.value, alpha.value)
    }
  })

  function getPanelRect() {
    return panelRef.value?.getBoundingClientRect?.() || { width: 240, height: 160, x: 0, y: 0 }
  }

  async function setColor(color: Color) {
    isUpdating = true
    currentColor.value = color
    await nextTick()
    isUpdating = false
  }

  async function updateColor(left: number, top: number, hue: number, alpha: number) {
    const { width, height } = getPanelRect()
    const x = clamp(left / width, 0, 1)
    const y = clamp(top / height, 0, 1)
    const h = Number(hue)
    const a = Number(alpha) / 100
    const color = xyhaToHsl(x, y, h, a)
    await setColor(color)
    return color
  }

  function updateLtha(color: Colord) {
    const { x, y, h, a } = hslToXyha(color)
    const { width, height } = getPanelRect()
    left.value = x * width
    top.value = y * height
    if (x > 0 && y < 1) {
      hue.value = h
    }
    alpha.value = a * 100
  }

  function updateInputs(color: Colord, ignore?: ColorFormat) {
    if (ignore !== 'hex') {
      inputs.hex = color.toHex()
    }
    if (ignore !== 'rgb') {
      inputs.rgb = color.toRgb()
    }
    if (ignore !== 'hsl') {
      inputs.hsl = color.toHsl()
    }
  }

  async function changeLtha(left: number, top: number, hue: number, alpha: number) {
    const color = await updateColor(left, top, hue, alpha)
    updateInputs(color)
  }

  async function changeInputs() {
    if (disabled.value) return
    const newColor = toColor(inputs[mode.value])
    if (newColor.isValid()) {
      updateInputs(newColor, mode.value)
      setColor(newColor)
      updateLtha(newColor)
    }
  }

  async function openEyeDropper() {
    if (disabled.value) return
    const res = await open()
    if (res?.sRGBHex) {
      currentColor.value = toColor(res.sRGBHex)
    }
  }

  return {
    left,
    top,
    hue,
    alpha,
    inputs,
    color,
    changeLtha,
    changeInputs,
    openEyeDropper
  }
}