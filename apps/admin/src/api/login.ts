import type { CaptchaPickData, CaptchaPickVerifyData } from '@easy/components'

import type { UserInfoRes } from '@/types'
import { request } from '@/utils'

export interface LoginData {
  username: string
  password: string
}

export interface RefreshTokenRes {
  accessToken: string
  refreshToken?: string
}

type LoginRes = RefreshTokenRes

// 登录方法
export function login(data: LoginData) {
  return request.post<LoginRes>('/login', data, { isAuth: false })
}

// 退出登录
export function logout() {
  return request.post<void>('/logout')
}

export function getUserInfo() {
  return request.get<UserInfoRes>('/get-user-info')
}

// 刷新 token
export function refreshToken(refreshToken: string) {
  return request.post<RefreshTokenRes>('/refresh-token', { refreshToken }, { isAuth: false })
}

// 获取验证码
export function getCaptcha() {
  return request.get<CaptchaPickData>('/captcha', { isAuth: false })
}

// 校验验证码
export function verifyCaptcha(data: CaptchaPickVerifyData) {
  return request.post('/captcha/verify', data)
}
