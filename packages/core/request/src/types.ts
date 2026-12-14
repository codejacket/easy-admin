import type { Transformer, Recordable } from '@easy/types'
import type { FetchEventSourceInit } from '@microsoft/fetch-event-source'
import type {
  CreateAxiosDefaults,
  InternalAxiosRequestConfig,
  AxiosDefaults,
  AxiosResponse,
  AxiosRequestHeaders,
  AxiosRequestConfig,
  AxiosResponseHeaders,
  RawAxiosResponseHeaders,
  AxiosInterceptorManager
} from 'axios'

export interface RequestInterceptor<T extends InternalAxiosRequestConfig = InternalRequestConfig> {
  fulfilled?: Transformer<T> | null,
  rejected?: Transformer | null
  options?: {
    synchronous?: boolean
    runWhen?: ((config: T) => boolean) | null
  }
}

export interface ResponseInterceptor<T extends AxiosResponse = RequestResponse> {
  fulfilled?: Transformer<T> | null,
  rejected?: Transformer | null
}

export interface RequestConfig<D = any> extends AxiosRequestConfig<D, any> {
  isDedupInflight?: boolean
  [key: string]: any
}

export interface InternalRequestConfig<D = any> extends RequestConfig<D> {
  headers: AxiosRequestHeaders
}

export interface RequestResponse<T = any, D = any, H = {}> {
  data: T
  status: number
  statusText: string
  headers: (H & RawAxiosResponseHeaders) | AxiosResponseHeaders
  config: InternalRequestConfig<D>
  request?: any
}

export interface CreateRequestConfig<T = any> extends CreateAxiosDefaults<T> {
  isDedupInflight?: boolean
  requestInterceptors?: RequestInterceptor[]
  responseInterceptors?: ResponseInterceptor[],
}

export interface RequestInstance {
  defaults: AxiosDefaults
  interceptors: {
    request: AxiosInterceptorManager<InternalRequestConfig>
    response: AxiosInterceptorManager<RequestResponse>
  }
  getUri(config?: RequestConfig): string

  <T = any, D = any>(config: RequestConfig<D>): Promise<T>
  <T = any, D = any>(url: string, config?: RequestConfig<D>): Promise<T>

  request<T = any, D = any>(config: RequestConfig<D>): Promise<T>
  get<T = any, D = any>(url: string, config?: RequestConfig<D>): Promise<T>
  delete<T = any, D = any>(url: string, config?: RequestConfig<D>): Promise<T>
  head<T = any, D = any>(url: string, config?: RequestConfig<D>): Promise<T>
  options<T = any, D = any>(url: string, config?: RequestConfig<D>): Promise<T>
  post<T = any, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<T>
  put<T = any, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<T>
  patch<T = any, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<T>
  postForm<T = any, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<T>
  putForm<T = any, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<T>
  patchForm<T = any, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<T>
  query<T = any, D = any>(url: string, data?: D, config?: RequestConfig<D>): Promise<T>
  upload<T = any, D = any>(url: string, data: Recordable<any>, config?: RequestConfig<D>): Promise<T>
  download<T = any, D = any>(url: string, config?: RequestConfig<D>): Promise<T>
  requestSSE(url: string, config?: FetchEventSourceInit): Promise<void>
  postSSE(url: string, data?: any, config?: FetchEventSourceInit): Promise<void>
}