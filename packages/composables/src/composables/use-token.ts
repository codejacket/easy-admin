import type { Nilable } from '@easy/types'
import { reactive } from 'vue'

interface TokenInfo {
  accessToken?: Nilable<string>
  refreshToken?: Nilable<string>
}

type TokenOptions = {
  isDoubleToken?: boolean
  refreshTokenApi?: (params: Nilable<string>) => Promise<{ accessToken: string; refreshToken?: string }>
}

export function useToken(options?: TokenOptions) {
  const tokenInfo = reactive<TokenInfo>({
    accessToken: null,
    refreshToken: null,
  })

  // 设置 token
  function setToken(accessToken: Nilable<string>, refreshToken: Nilable<string>) {
    if (accessToken) tokenInfo.accessToken = accessToken
    if (refreshToken) tokenInfo.refreshToken = refreshToken
  }

  // 刷新 token
  async function refreshToken() {
    if (!options?.isDoubleToken || !options?.refreshTokenApi) {
      throw new Error('非双Token模式无法刷新')
    }
    const {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    } = await options.refreshTokenApi(tokenInfo.refreshToken)
    setToken(newAccessToken, newRefreshToken)
  }

  return {
    tokenInfo,
    setToken,
    refreshToken,
  }
}