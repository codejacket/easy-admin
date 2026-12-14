import { watch, nextTick } from 'vue'
import type { Ref, WatchOptions } from 'vue'

type Direction = 'both' | 'ltr' | 'rtl'

interface Transform<T = any> {
  ltr?: (value: T) => T
  rtl?: (value: T) => T
}

interface UseSyncRefOptions<T = any> extends WatchOptions {
  flush?: 'pre' | 'post' | 'sync'
  deep?: boolean
  immediate?: boolean
  direction?: Direction
  once?: boolean
  transform?: Transform<T>
}

type StopWatcher = () => void

export function useSyncRef<T>(
  left: Ref<T>,
  right: Ref<T>,
  options: UseSyncRefOptions<T> = {}): StopWatcher {
  const {
    flush = 'sync',
    deep = false,
    immediate = true,
    direction = 'both',
    once = false,
    transform = {},
  } = options

  const watchers: StopWatcher[] = []
  const transformLTR = transform.ltr || (v => v)
  const transformRTL = transform.rtl || (v => v)
  let lock = false

  const safeExec = (fn: (value: T) => void) => {
    return async (val: T) => {
      if (!lock) {
        lock = true
        try {
          fn(val)
        } finally {
          await nextTick()
          lock = false
        }
      }
    }
  }

  if (direction === 'both' || direction === 'ltr') {
    const stopLeft = watch(
      left,
      safeExec(v => {
        right.value = transformLTR(v)
      }),
      { flush, deep, immediate, once },
    )
    watchers.push(stopLeft)
  }

  if (direction === 'both' || direction === 'rtl') {
    const stopRight = watch(
      right,
      safeExec(v => {
        left.value = transformRTL(v)
      }),
      { flush, deep, immediate, once },
    )
    watchers.push(stopRight)
  }

  const stop = () => {
    watchers.forEach(stopFn => stopFn())
  }

  return stop
}
