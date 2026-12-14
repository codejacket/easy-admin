import type { CaptchaProps } from '../use-captcha'

export interface CaptchaCodeVerifyData {
  uuid: string
  code: string
}

export interface CaptchaCodeProps extends CaptchaProps<{ uuid: string }, CaptchaCodeVerifyData> {
}