import { getInfo, login, logout } from '@/api/login'

export const useUserStore = defineStore('user', {
  state: () => {
    return {
      token: null,
      userInfo: {},
      roles: [],
      auths: [],
    }
  },
  actions: {
    // 登录
    async login(data) {
      const { token } = await login(data)
      this.token = token
    },
    // 退出系统
    async logout() {
      await logout()
      this.token = null
      this.userInfo = {}
      this.roles = []
      this.auths = []
    },
    // 获取用户信息
    async getInfo() {
      const { user, roles, auths } = await getInfo()
      this.userInfo = user
      this.roles = roles
      this.auths = auths
    },
  },
  persist: {
    storage: localStorage,
    pick: ['token'],
  },
})

export function useUserStoreRefs() {
  return storeToRefs(useUserStore())
}
