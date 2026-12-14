import type { AppSettings } from '@/types'

const settings: AppSettings = {
  // 系统
  system: {
    // 浅色模式
    mode: 'auto',
    // 系统布局
    layout: 'vertical',
    // 全局组件大小
    size: 'default',
    // 系统语言
    language: 'zh-CN',
    // 时区
    timezone: 'Asia/Shanghai',
    // 页面切换动画类型
    pageAnimateType: 'slide-right',
    // 是否开启动态标题
    dynamicTitle: false,
    // 是否开启水印
    watermark: false,
    // 是否显示版权
    copyright: false,
    // 是否开启灰色模式
    gray: false,
    // 是否开启色弱模式
    colorWeak: false,
  },
  // 头部
  header: {
    // 头部高度
    height: 50,
    // 是否固定头部
    fixed: true,
    // 是否显示面包屑
    showBreadcrumb: true,
    // 是否显示面包屑图标
    showBreadcrumbIcon: true,
  },
  // 标签栏
  tabs: {
    // 标签栏高度
    height: 40,
    // 标签栏风格
    style: 'card',
    // 是否显示标签栏
    show: true,
    // 是否显示标签栏图标
    showIcon: true,
    // 是否开启标签拖拽
    draggable: true,
    // 开启鼠标中键关闭
    closeByMiddle: true,
  },
  // 侧边栏
  sidebar: {
    // 宽度
    width: 215,
    // 菜单项高度
    itemHeight: 50,
    // 菜单项风格
    style: 'card',
    // 深色侧边栏
    dark: true,
    // 子栏背景跟随主栏
    followMainBg: false,
    // 是否可调整宽度
    resizable: true,
    // 侧边工具栏
    showToolbar: true,
    // 是否只保持一个子菜单展开
    uniqueOpened: true,
  },
  // 主题颜色
  theme: {
    // 主题色
    primary: '#409eff',
    // 成功色
    success: '#67c23a',
    // 信息色
    info: '#909399',
    // 警告色
    warning: '#e6a23c',
    // 错误色
    danger: '#f56c6c',
  },
  // 工具栏
  navToolbar: [
    { is: 'global-search', show: true },
    { is: 'fullscreen', show: true },
    { is: 'data-screen', show: true },
    { is: 'notification', show: true },
    { is: 'timezone-select', show: true },
    { is: 'lang-select', show: true },
    { is: 'mode-switch', show: true },
    { is: 'lock-screen', show: true },
  ],
}

export default settings
