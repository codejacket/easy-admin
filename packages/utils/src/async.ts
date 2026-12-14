import type { Awaitable } from '@easy/types'

// 延迟等待函数
export function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// 确保最小延迟
export function withMinDelay<T>(promise: Awaitable<T>, minDelay: number) {
  return Promise.all([promise, sleep(minDelay)])
}
