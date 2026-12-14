import type { Recordable } from '@easy/types'
import { stableStringify, coalesce } from '@easy/utils'
import type { FetchEventSourceInit } from '@microsoft/fetch-event-source'
import { fetchEventSource } from '@microsoft/fetch-event-source'
import axios, { mergeConfig } from 'axios'
import { merge } from 'lodash-es'
import qs from 'qs'

import type { CreateRequestConfig, RequestConfig, RequestInstance, InternalRequestConfig } from './types'
import { safeJoinUrl } from './utils'

const defaultCreateRequestConfig: CreateRequestConfig = {
  headers: {
    'Content-Type': 'application/json;charset=utf-8',
  },
  timeout: 10_000,
  isDedupInflight: true,
  paramsSerializer: {
    serialize: params => stringifyParams(params),
  },
}

// 参数序列化
export function stringifyParams(params: Recordable<any>) {
  return qs.stringify(params, {
    skipNulls: true,
    encode: true,
  })
}

function genRequestKey(config: InternalRequestConfig & { _retry?: boolean }) {
  const { method = 'get', url, params, data } = config
  if (config._retry || data instanceof FormData || data instanceof Blob || data instanceof ArrayBuffer) {
    return Date.now()
  } else {
    return `${method.toUpperCase()}|${url}|${stableStringify(params)}|${stableStringify(data)}`
  }
}

export function createRequest(config?: CreateRequestConfig): RequestInstance {
  const {
    isDedupInflight,
    requestInterceptors,
    responseInterceptors,
    ...axiosConfig
  } = merge({}, defaultCreateRequestConfig, config)

  const instance = axios.create(axiosConfig)
  const rawRequest = instance.request.bind(instance)
  const dedupRequest = coalesce(rawRequest, genRequestKey) as typeof instance.request

  requestInterceptors?.forEach(item => {
    instance.interceptors.request.use(item.fulfilled?.bind(instance), item.rejected?.bind(instance), item.options)
  })

  responseInterceptors?.forEach(item => {
    instance.interceptors.response.use(item.fulfilled?.bind(instance), item.rejected?.bind(instance))
  })

  function wrappedRequest<T = any, D = any>(config: RequestConfig<D>): Promise<T>
  function wrappedRequest<T = any, D = any>(url: string, config?: RequestConfig<D>): Promise<T>
  function wrappedRequest<T = any, D = any>(urlOrConfig: string | RequestConfig<D>, config?: RequestConfig<D>): Promise<T> {
    const cfg = typeof urlOrConfig === 'string'
      ? { url: urlOrConfig, ...config }
      : urlOrConfig

    const isDedup = cfg.isDedupInflight !== false
    const res = isDedup ? dedupRequest(cfg) : rawRequest(cfg)
    return res as Promise<T>
  }

  function createMethodNoData(method: keyof RequestInstance) {
    return function <T = any, D = any>(url: string, config?: RequestConfig<D>): Promise<T> {
      return wrappedRequest(
        mergeConfig(config || {}, {
          method,
          url,
          data: (config || {}).data,
        })
      )
    }
  }

  function createMethodWithData(method: keyof RequestInstance, isForm?: boolean) {
    return function <T = any, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<T> {
      return wrappedRequest(
        mergeConfig(config || {}, {
          method,
          headers: isForm
            ? { 'Content-Type': 'multipart/form-data' }
            : {},
          url,
          data,
        })
      )
    }
  }

  function upload<T = any>(
    url: string,
    data: Recordable<any>,
    config?: RequestConfig
  ): Promise<T> {
    const formData = new FormData()
    Object.entries(data).forEach(([key, value]) => {
      if (value) {
        formData.append(key, value)
      }
    })
    return wrappedRequest(
      mergeConfig(config || {}, {
        method: 'post',
        headers: { 'Content-Type': 'multipart/form-data' },
        url,
        data: formData,
      })
    )
  }

  function download<T = any>(
    url: string,
    config?: RequestConfig
  ): Promise<T> {
    return wrappedRequest(
      mergeConfig(config || {}, {
        method: 'get',
        url,
        responseType: 'blob',
      })
    )
  }

  async function requestSSE(
    url: string,
    config?: FetchEventSourceInit
  ): Promise<void> {
    const fullUrl = safeJoinUrl(axiosConfig.baseURL, url)
    fetchEventSource(fullUrl, config || {})
  }

  async function postSSE(
    url: string,
    data?: any,
    config?: FetchEventSourceInit
  ): Promise<void> {
    requestSSE(url, {
      method: 'post',
      body: data,
      ...config
    })
  }

  const { getUri, create, defaults, interceptors } = instance

  const ins = {
    defaults,
    interceptors,
    getUri,
    create,
    request: wrappedRequest,
    get: createMethodNoData('get'),
    delete: createMethodNoData('delete'),
    head: createMethodNoData('head'),
    options: createMethodNoData('options'),
    post: createMethodWithData('post'),
    put: createMethodWithData('put'),
    patch: createMethodWithData('patch'),
    query: createMethodWithData('query'),
    postForm: createMethodWithData('post', true),
    putForm: createMethodWithData('put', true),
    patchForm: createMethodWithData('patch', true),
    upload,
    download,
    requestSSE,
    postSSE,
  }

  return Object.assign(ins, wrappedRequest)
}