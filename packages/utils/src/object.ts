/**
 * 深度冻结对象，运行时全部层级只读
 * @param obj 目标对象
 */
export function deepFreeze<T extends object>(obj: T): Readonly<T> {
  // 取出所有属性（包含Symbol）
  const propNames = Reflect.ownKeys(obj)
  for (const name of propNames) {
    const value = (obj as any)[name]
    if ((value && typeof value === "object") || typeof value === "function") {
      deepFreeze(value)
    }
  }
  return Object.freeze(obj)
}

export function isJSONEqual(obj1: any, obj2: any) {
  return JSON.stringify(obj1) === JSON.stringify(obj2)
}

export function isStringEqual(v1: string | number, v2: string | number) {
  return `${v1}` === `${v2}`
}

export function unwrap(value: any) {
  return typeof value === 'function' ? value() : value
}

export function safeJsonParse<T>(str: string, defaultValue: T): T {
  try {
    return JSON.parse(str) as T
  } catch (error) {
    return defaultValue
  }
}

export function stableStringify(value: any): string {
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(',')}]`
  }
  if (Object.prototype.toString.call(value) === '[object Object]') {
    const keys = Object.keys(value).sort()
    return `{${keys.map(k => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(',')}}`
  }
  return JSON.stringify(value) ?? 'undefined'
}
