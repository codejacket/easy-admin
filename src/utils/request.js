import { REPEAT_SUBMIT } from '@/constants'
import { $t, $tm } from '@/locales'
import modal from '@plugins/modal'
import { useAppStore } from '@store/app'
import { useSettingsStore } from '@store/settings'
import { useUserStore } from '@store/user'
import { useStorage } from '@vueuse/core'
import axios from 'axios'
import { isObjectLike } from 'lodash-es'
import qs from 'qs'

// 参数序列化
export function stringifyParams(params) {
  return qs.stringify(params, {
    skipNulls: true,
    skipEmptyStrings: true,
    encode: true,
  })
}

// http 状态码
const httpState = $tm('httpState')

const request = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10 * 1000,
  paramsSerializer: {
    serialize: params => stringifyParams(params),
  },
})

// 请求拦截器
request.interceptors.request.use(
  config => {
    // 告知后端希望接收的语言
    const settingsStore = useSettingsStore()
    config.headers['Accept-Language'] = settingsStore.system.language
    // 是否需要设置 token
    const isToken = config.headers?.isToken === false
    const userStore = useUserStore()
    const token = userStore.token
    if (token && !isToken) {
      config.headers.Authorization = 'Bearer ' + token
    }
    // 是否需要防止数据重复提交
    const isRepeatSubmit = config.headers?.repeatSubmit === false
    if (!isRepeatSubmit && (config.method === 'post' || config.method === 'put')) {
      const req = {
        url: config.url,
        data: isObjectLike(config.data) ? JSON.stringify(config.data) : config.data,
        time: Date.now(),
      }
      const submit = useStorage(REPEAT_SUBMIT, null, sessionStorage)
      if (submit.value === undefined || submit.value === null || submit.value === '') {
        submit.value = req
      } else {
        const { url, data, time } = submit.value
        // 间隔时间(ms)，小于此时间视为重复提交
        const interval = 1000
        if (data === req.data && req.time - time < interval && url === req.url) {
          const message = $t('message.committing')
          console.warn(`[${url}]: ${message}`)
          return Promise.reject(new Error(message))
        } else {
          submit.value = req
        }
      }
    }
    return config
  },
  error => {
    console.log(error)
    Promise.reject(error)
  },
)

// 响应拦截器
request.interceptors.response.use(
  async res => {
    // 未设置状态码则默认成功状态
    let code = res.data?.code || 200
    // 获取错误信息
    let msg = httpState[code] || res.data?.msg || httpState['default']
    // 二进制数据则直接返回
    if (res.request.responseType === 'blob' || res.request.responseType === 'arraybuffer') {
      return res.data
    }
    // 处理状态码
    if (code === 200) {
      // 如果接口配置了 fullResponse = true，直接返回完整体
      return res.config.fullResponse ? res.data : res.data.data
    } else if (code === 401) {
      const appStore = useAppStore()
      if (!appStore.isRelogin) {
        appStore.isRelogin = true
        try {
          await modal.confirm($t('message.loginExpired'), $t('common.systemTip'), {
            confirmButtonText: $t('common.relogin'),
            cancelButtonText: $t('common.cancel'),
            type: 'warning',
          })
          appStore.isRelogin = false
          await useUserStore().logout()
          location.href = '/'
        } catch (e) {
          appStore.isRelogin = false
        }
      }
      throw new Error($t('message.invalidSession'))
    } else if (code === 500) {
      modal.message.error(msg)
      throw new Error(msg)
    } else if (code === 601) {
      modal.message.warning(msg)
      throw new Error('error')
    } else {
      modal.notify.error(msg)
      throw new Error('error')
    }
  },
  error => {
    console.error('err:' + error)
    console.log('error.response.data.status:' + error.response?.data?.status)
    let { message } = error
    if (message === 'Network Error') {
      message = $t('message.networkError')
    } else if (message.includes('timeout')) {
      message = $t('message.timeout')
    } else if (message.includes('Request failed with status code')) {
      message = message.substr(message.length - 3)
    }
    modal.message.error({ message, duration: 5 * 1000 })
    Promise.reject(error)
  },
)

export default request
