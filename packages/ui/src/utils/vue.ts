import { h } from 'vue'
import type { Ref } from 'vue'

import { EIcon, type IconProps } from '../components/icon'

export function createRefProxy<T, E extends object = object>(
  ref: Ref<T>,
  exposeRef: E = {} as E): E & T {
  return new Proxy(exposeRef, {
    get(target, key: string | symbol) {
      return Reflect.has(target, key) ? target[key as keyof E] : ref.value?.[key as keyof T]
    },
    has(target, key: string | symbol) {
      return Reflect.has(target, key) || Reflect.has(ref.value as object, key)
    },
  }) as E & T
}

export function createIcon(icon?: string | IconProps['icon'], props?: IconProps) {
  if (typeof icon === 'string' || typeof icon === 'object') {
    return h(EIcon, { icon, ...props })
  }
}