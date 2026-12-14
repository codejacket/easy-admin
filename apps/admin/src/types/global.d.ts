import { log, type } from '@easy/utils'

declare module 'vue' {
  interface ComponentCustomProperties {
    $log: typeof log
    $type: typeof type
  }
}
