import type { Nilable } from '@easy/types'

import {
  login as loginApi,
  logout as logoutApi,
  getUserInfo as getUserInfoApi,
  refreshToken as refreshTokenApi,
} from '@/api/login'
import type { LoginData } from '@/api/login'
import type { UserInfoRes } from '@/types'

const IS_DOUBLE_TOKEN = import.meta.env.VITE_DOUBLE_TOKEN === 'true'

export interface UserState {
  tokenInfo: {
    accessToken: Nilable<string>
    refreshToken: Nilable<string>
  }
  userInfo: Nilable<UserInfoRes>
}

export const useUserStore = defineStore('user', () => {
  const initialState: UserState = {
    tokenInfo: {
      accessToken: null,
      refreshToken: null,
    },
    userInfo: null,
  }

  const userState = reactive<UserState>(JSON.parse(JSON.stringify(initialState)))

  const isLogin = computed(() => userState.tokenInfo.accessToken)

  // 登录
  async function login(data: LoginData) {
    const { accessToken, refreshToken } = await loginApi(data)
    setToken(accessToken, refreshToken)
  }

  // 退出系统
  async function logout() {
    await logoutApi()
    Object.assign(userState, initialState)
  }

  // 获取用户信息
  async function getUserInfo() {
    userState.userInfo = await getUserInfoApi()
  }

  // 设置 token
  function setToken(accessToken: string, refreshToken?: string) {
    if (accessToken) userState.tokenInfo.accessToken = accessToken
    if (refreshToken) userState.tokenInfo.refreshToken = refreshToken
  }

  // 刷新 token
  async function refreshToken() {
    if (!IS_DOUBLE_TOKEN) {
      throw new Error('非双Token模式无法刷新')
    }
    if (!userState.tokenInfo.refreshToken) {
      throw new Error('刷新Token失败')
    }
    const res = await refreshTokenApi(userState.tokenInfo.refreshToken)
    setToken(res.accessToken, res.refreshToken)
  }

  return {
    ...toRefs(userState),
    isLogin,
    login,
    logout,
    getUserInfo,
    setToken,
    refreshToken,
  }
})
