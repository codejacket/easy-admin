
import type { ResponseInterceptor } from '../types'

interface responseConfig {
  isSuccess?: (data: any) => boolean
  dataKey?: string
}

const defaultresponseConfig: responseConfig = {
  isSuccess: (data: any) => data.code === 200,
  dataKey: 'data',
}

export function createResponseInterceptor(responseConfig?: responseConfig): {
  responseInterceptor: ResponseInterceptor
} {
  responseConfig = { ...defaultresponseConfig, ...responseConfig }
  return {
    responseInterceptor: {
      fulfilled: (response) => {
        const { config, status, data } = response
        if (config.returnType === 'raw') {
          return response
        }

        if (status >= 200 && status < 400) {
          if (config.returnType === 'body') {
            return data
          } else if (responseConfig?.isSuccess?.(data)) {
            return data[responseConfig?.dataKey || 'data']
          } else {
            return data
          }
        } else {
          throw response
        }
      }
    }
  }
}
