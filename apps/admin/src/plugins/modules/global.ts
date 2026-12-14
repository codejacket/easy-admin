import { log, type } from '@easy/utils'
import type { App } from 'vue'

export default {
  install(app: App) {
    app.config.globalProperties.$log = log
    app.config.globalProperties.$type = type
  }
}