import { createRequest } from '@easy/request'
import { createResponseInterceptor } from '@easy/request/interceptors'

const { responseInterceptor } = createResponseInterceptor({
  isSuccess: data => data.status === 200,
  dataKey: 'data',
})

const request = createRequest({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  responseInterceptors: [
    responseInterceptor
  ],
})

export default request
