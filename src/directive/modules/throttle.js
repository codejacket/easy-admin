import { throttle } from 'lodash-es'
import { withModifiers } from 'vue'

const elMapToHandlers = new WeakMap()
const elMapToEventName = new WeakMap()
const elMapToBindingValue = new WeakMap()

function addEventListener(el, binding) {
  const { value, arg: eventName = 'click', modifiers } = binding
  if (typeof value === 'function') {
    const modifierKeys = Object.keys(modifiers)
    const delayStr = modifierKeys.find(m => typeof parseInt(m) === 'number' && !isNaN(parseInt(m)))
    const delay = parseInt(delayStr) || 500
    const realModifiers = modifierKeys.filter(m => m !== delayStr)
    const decoratedFunc = withModifiers(value, realModifiers)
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

function removeEventListener(el) {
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
  beforeUnmount(el) {
    removeEventListener(el)
  },
  mounted(el, binding) {
    addEventListener(el, binding)
  },
  updated(el, binding) {
    if (binding.value !== elMapToBindingValue.get(el)) {
      removeEventListener(el)
      addEventListener(el, binding)
    }
  },
}
