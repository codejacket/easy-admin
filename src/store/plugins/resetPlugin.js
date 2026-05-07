export function createResetPlugin() {
  return ({ store }) => {
    const initialState = JSON.parse(JSON.stringify(store.$state))
    // 定义 reset 方法
    store.$reset = () => {
      store.$patch(initialState)
    }
  }
}
