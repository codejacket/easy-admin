import type { CaptchaProps } from '../use-captcha'

export interface CaptchaSlideData {
  uuid: string
  img: string
  width: number
  height: number
  block: string
  blockWidth: number
  blockHeight: number
  y: number
}

export interface CaptchaSlideVerifyData {
  uuid: string
  x: number
  timestamp: number
}

export interface CaptchaSlideProps extends CaptchaProps<CaptchaSlideData, CaptchaSlideVerifyData> {
  appendToBody?: boolean
  autoClose?: boolean
  autoRefresh?: boolean
}