import type { CaptchaProps } from '../use-captcha'

export interface CaptchaPoint {
  x: number
  y: number
  t: number
}

export interface CaptchaPickData {
  uuid: string
  width: number
  height: number
  img: string
  options: string[]
}

export interface CaptchaPickVerifyData {
  uuid: string
  points: CaptchaPoint[]
}

export interface CaptchaPickProps extends CaptchaProps<CaptchaPickData, CaptchaPickVerifyData> {
  appendToBody?: boolean
  autoClose?: boolean
  autoRefresh?: boolean
}
