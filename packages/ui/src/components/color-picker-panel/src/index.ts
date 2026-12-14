export const COLOR_FORMATS = ['rgb', 'hex', 'hsl'] as const
export type ColorFormat = (typeof COLOR_FORMATS)[number]

export interface ColorPickerPanelProps {
  showAlpha?: boolean
  showEyeDropper?: boolean
  showPreview?: boolean
  showPredefine?: boolean
  showHistory?: boolean
  format?: string
  disabled?: boolean
}
