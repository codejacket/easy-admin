import { throttle } from 'lodash-es'
import { withModifiers } from 'vue'
import type { DirectiveBinding } from 'vue'

const elMapToHandlers = new WeakMap()
const elMapToEventName = new WeakMap()
const elMapToBindingValue = new WeakMap()

function addEventListener(el: HTMLElement, binding: DirectiveBinding) {
  const { value, arg: eventName = 'click', modifiers } = binding
  if (typeof value === 'function') {
    const modifierKeys = Object.keys(modifiers)
    const delayStr = modifierKeys.find(/^\d+$/.test)
    const delay = parseInt(delayStr || '500') || 500
    const realModifiers = modifierKeys.filter(m => m !== delayStr)
    const decoratedFunc = withModifiers(value, realModifiers as any)
    const handler = throttle(decoratedFunc, delay)

    const existingHandler = elMapToHandlers.get(el)
    if (existingHandler) {
      el.removeEventListener(eventName, existingHandler)
    }

    elMapToHandlers.set(el, handler)
    elMapToEventName.set(el, eventName)
    elMapToBindingValue.set(el, value)
    el.addEventListener(eventName, handler)
  }
}

function removeEventListener(el: HTMLElement) {
  if (elMapToHandlers.has(el)) {
    const eventName = elMapToEventName.get(el)
    const handler = elMapToHandlers.get(el)
    if (handler && eventName) {
      el.removeEventListener(eventName, handler)
    }
    elMapToHandlers.delete(el)
    elMapToEventName.delete(el)
    elMapToBindingValue.delete(el)
  }
}

export default {
  beforeUnmount(el: HTMLElement) {
    removeEventListener(el)
  },
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    addEventListener(el, binding)
  },
  updated(el: HTMLElement, binding: DirectiveBinding) {
    if (binding.value !== elMapToBindingValue.get(el)) {
      removeEventListener(el)
      addEventListener(el, binding)
    }
  },
}
