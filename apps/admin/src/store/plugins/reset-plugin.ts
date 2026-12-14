import type { PiniaPlugin } from 'pinia'

export default function createResetPlugin(): PiniaPlugin {
  return ({ store }) => {
    const initialState = JSON.parse(JSON.stringify(store.$state))
    // 定义 reset 方法
    store.$reset = () => {
      store.$patch(initialState)
    }
  }
}
