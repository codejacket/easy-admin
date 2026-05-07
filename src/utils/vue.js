export function createRefProxy(ref, exposeRef = {}) {
  return new Proxy(exposeRef, {
    get(target, key) {
      return target?.[key] || ref.value?.[key]
    },
    has(target, key) {
      return key in target || key in ref.value
    },
  })
}
