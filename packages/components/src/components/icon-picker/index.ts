export interface WrapOptions {
  width: number
  height: number
  gap: number
  cols: number
}

export interface PrefixOption {
  value: string
  label: string
}

export interface IconPickerProps {
  wrapOptions?: WrapOptions
  prefixOptions?: PrefixOption[]
}