export type SystemMode = 'auto' | 'light' | 'dark'

export type SystemLayout = 'horizontal' | 'horizontal-mix' | 'vertical' | 'vertical-mix'

export type SystemSize = 'default' | 'small' | 'large'

export type SystemLanguage = 'zh-CN' | 'en'

export interface AppSettings {
  system: {
    mode: SystemMode
    layout: SystemLayout
    size: SystemSize
    language: SystemLanguage
    timezone: string
    pageAnimateType: string
    dynamicTitle: boolean
    watermark: boolean
    copyright: boolean
    gray: boolean
    colorWeak: boolean
  }
  header: {
    height: number
    fixed: boolean
    showBreadcrumb: boolean
    showBreadcrumbIcon: boolean
  }
  tabs: {
    height: number
    style: string
    show: boolean
    showIcon: boolean
    draggable: boolean
    closeByMiddle: boolean
  }
  sidebar: {
    width: number
    itemHeight: number
    style: string
    dark: boolean
    followMainBg: boolean
    resizable: boolean
    showToolbar: boolean
    uniqueOpened: boolean
  }
  theme: {
    primary: string
    success: string
    warning: string
    danger: string
    info: string
  }
  navToolbar: Array<{
    is: string
    show: boolean
  }>
}
