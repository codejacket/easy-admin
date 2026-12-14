export const storage = {
  session: {
    setItem(key: string, value: any | null) {
      sessionStorage.setItem(key, JSON.stringify(value))
    },
    getItem<T = any>(key: string): T {
      return JSON.parse(sessionStorage.getItem(key) ?? 'null')
    },
    removeItem(key: string) {
      sessionStorage.removeItem(key)
    },
  },
  local: {
    setItem(key: string, value: any | null) {
      localStorage.setItem(key, JSON.stringify(value))
    },
    getItem<T = any>(key: string): T {
      return JSON.parse(localStorage.getItem(key) ?? 'null')
    },
    removeItem(key: string) {
      localStorage.removeItem(key)
    },
  },
}