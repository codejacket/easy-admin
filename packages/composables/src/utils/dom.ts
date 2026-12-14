import type { Nilable } from '@easy/types'
import { isRef } from 'vue'
import type { Ref, ComponentPublicInstance } from 'vue'

type TargetType = HTMLElement | Element | Window | Document | ComponentPublicInstance

export type BasicTarget<T extends TargetType = Element> =
  | (() => Nilable<T>)
  | Nilable<T>
  | Ref<Nilable<T>>

export function getTargetElement<T extends TargetType>(target: BasicTarget<T>, defaultElement?: T) {
  if (!target) {
    return defaultElement
  }

  let targetElement: Nilable<T>
  if (typeof target === 'function') {
    targetElement = target()
  } else if (isRef(target)) {
    targetElement = (target.value as ComponentPublicInstance)?.$el ?? target.value
  } else {
    targetElement = target
  }
  return targetElement
}