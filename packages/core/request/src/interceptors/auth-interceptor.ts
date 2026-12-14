import type { Nilable, Awaitable } from "@easy/types"

import type { RequestInterceptor, ResponseInterceptor, InternalRequestConfig, RequestInstance } from '../types'

interface AuthConfig {
  key?: string
  prefix?: string
  isExpired?: number | string | ((data: any) => boolean)
  getAccessToken(): Nilable<string>
  refreshToken?: () => Awaitable<void>
  refreshTokenOnError?: () => Awaitable<void>
}

const defaultAuthConfig = {
  key: 'Authorization',
  prefix: 'Bearer ',
  isExpired: 401,
}

export function createAuthInterceptor(authConfig: AuthConfig): {
  authRequestInterceptor: RequestInterceptor
  authResponseInterceptor: ResponseInterceptor
} {
  authConfig = { ...defaultAuthConfig, ...authConfig }

  async function injectToken(config: InternalRequestConfig) {
    const accessToken = authConfig?.getAccessToken()
    if (accessToken) {
      config.headers[authConfig?.key || 'Authorization'] = `${authConfig?.prefix || 'Bearer '}${accessToken}`
    }
  }

  function isExpired(data: any) {
    switch (typeof authConfig?.isExpired) {
      case 'function':
        return authConfig?.isExpired(data)
      case 'number':
      case 'string':
        return data.code === authConfig?.isExpired
      default:
        return false
    }
  }

  return {
    authRequestInterceptor: {
      fulfilled: async (config) => {
        if (config.isAuth ?? true) {
          await injectToken(config)
        }
        return config
      },
    },
    authResponseInterceptor: {
      async fulfilled(this: RequestInstance, response) {
        const cfg = response.config as InternalRequestConfig & { _retry?: boolean }
        if (isExpired(response.data) && !cfg._retry) {
          try {
            cfg._retry = true
            await authConfig?.refreshToken?.()
            await injectToken(cfg)
            return this(cfg)
          } catch (error) {
            await authConfig?.refreshTokenOnError?.()
            throw error
          }
        }
        return response
      },
    },
  }
}
