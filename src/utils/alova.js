import { axiosRequestAdapter } from '@alova/adapter-axios'
import { createAlova } from 'alova'
import http from './request'

export const alovaInstance = createAlova({
  requestAdapter: axiosRequestAdapter({
    axios: http,
  }),
})
