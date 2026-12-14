export function constant(value: any): any {
  return () => value
}

export function noop() {
  return undefined
}

export function returnNull() {
  return null
}

export function returnTrue() {
  return true
}

export function returnFalse() {
  return false
}

export function returnZero() {
  return 0
}
