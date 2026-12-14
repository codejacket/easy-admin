import type { Awaitable } from '@easy/types'

export function coalesce<Args extends any[], T>(
  task: (...args: Args) => Awaitable<T>,
  getKey?: (...args: Args) => string | number
) {
  const keyFn = getKey ?? ((...args: Args) => JSON.stringify(args))
  const inflightMap = new Map<string | number, Array<{
    resolve: (value: T) => void
    reject: (reason: unknown) => void
  }>>()

  return async function (...args: Args): Promise<T> {
    const key = keyFn(...args)
    const waiters = inflightMap.get(key)
    if (waiters) {
      return new Promise<T>((resolve, reject) => {
        waiters.push({ resolve, reject })
      })
    }

    const newWaiters: Array<{
      resolve: (value: T) => void
      reject: (reason: unknown) => void
    }> = []
    inflightMap.set(key, newWaiters)

    try {
      const res = await task(...args)
      const ws = newWaiters.splice(0, newWaiters.length)
      inflightMap.delete(key)
      ws.forEach(w => w.resolve(res))
      return res
    } catch (error) {
      const ws = newWaiters.splice(0, newWaiters.length)
      inflightMap.delete(key)
      ws.forEach(w => w.reject(error))
      throw error
    }
  }
}