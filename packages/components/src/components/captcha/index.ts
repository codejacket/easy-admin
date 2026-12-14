export interface CaptchaEmits {
  success: []
  error: []
}

export * from './code'
export { default as CaptchaCode } from './code/index.vue'

export * from './pick'
export { default as CaptchaPick } from './pick/index.vue'

export * from './slide'
export { default as CaptchaSlide } from './slide/index.vue'
