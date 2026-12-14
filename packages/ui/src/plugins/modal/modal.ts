import {
  ElImageViewer,
  ElLoading,
  ElMessage,
  ElMessageBox,
  ElNotification
} from 'element-plus'
import type {
  LoadingInstance,
  MessageParams,
  ElMessageBoxOptions,
  NotificationParams,
  MessageHandler,
  ImageViewerProps
} from 'element-plus'
import { createApp, h } from 'vue'
import type { App, VNode, MaybeRef, Component } from 'vue'

import { EIcon } from '../../components/icon'

const colorTypes = ['primary', 'success', 'info', 'warning', 'error']
type ColorType = (typeof colorTypes)[number]

type ModalMergeOptions = Partial<MessageParams & ElMessageBoxOptions & NotificationParams>
type ModalMessageHandler = MessageHandler & {
  message: ModalMergeOptions['message']
  type: ColorType
}

const messageQueue: ModalMessageHandler[] = []
const messageQueueMaxLength = 5
let loadingInstance: LoadingInstance
let imageViewerInstance: { app: App<Element>, container: HTMLElement } | null

const modal = {
  alert: createTypeFunctions(colorTypes, alertFactory),
  confirm: createTypeFunctions(colorTypes, confirmFactory),
  prompt: createTypeFunctions(colorTypes, promptFactory),
  message: createTypeFunctions(colorTypes, messageFactory),
  notify: createTypeFunctions(colorTypes, notifyFactory),
  loading: {
    // 打开
    open(content: MaybeRef<string | VNode | VNode[]>, options = {}) {
      loadingInstance = ElLoading.service({
        text: content,
        lock: true,
        background: 'rgba(0, 0, 0, 0.7)',
        ...options,
      })
    },
    // 关闭
    close() {
      if (loadingInstance) {
        loadingInstance.close()
      }
    },
  },
  imageViewer: {
    // 打开
    open(props: string | ImageViewerProps = {}) {
      const options = typeof props === 'string' ? { urlList: [props] } : props
      if (imageViewerInstance) {
        modal.imageViewer.close()
      }
      const container = document.createElement('div')
      document.body.appendChild(container)
      const app = createApp({
        render: () =>
          h(ElImageViewer, {
            ...options,
            onClose: () => modal.imageViewer.close(),
          }),
      })
      app.mount(container)
      imageViewerInstance = { app, container }
    },
    // 关闭
    close() {
      if (!imageViewerInstance) {
        return
      }
      const { app, container } = imageViewerInstance
      app.unmount()
      container.parentNode?.removeChild(container)
      imageViewerInstance = null
    },
  },
}

function toOptions(message: ModalMergeOptions['message']): ModalMergeOptions
function toOptions(options: ModalMergeOptions): ModalMergeOptions
function toOptions(message: ModalMergeOptions['message'], options: ModalMergeOptions): ModalMergeOptions
function toOptions(message: ModalMergeOptions['message'], title: string, options: ModalMergeOptions): ModalMergeOptions
function toOptions(...args: unknown[]): ModalMergeOptions {
  const [arg1, arg2, arg3] = args
  if (typeof arg1 === 'string' && arg2 === undefined) {
    return { message: arg1 }
  }
  if (typeof arg1 === 'object' && arg1 !== null) {
    return { ...arg1 }
  }
  if (typeof arg1 === 'string' && typeof arg2 === 'object' && arg2 !== null) {
    return { message: arg1, ...arg2 }
  }
  if (typeof arg1 === 'string' && typeof arg2 === 'string' && typeof arg3 === 'object' && arg3 !== null) {
    return { message: arg1, title: arg2, ...arg3 }
  }
  return {}
}

function createTypeFunctions(types: ColorType[], factory: (type: ColorType) => any) {
  return types.reduce((func, type) => {
    func[type] = factory(type)
    return func
  }, factory(''))
}

function alertFactory(type: ColorType) {
  return function (...args: Parameters<typeof toOptions>) {
    const { message, ...options } = toOptions(...args)
    return ElMessageBox.alert(message, {
      type: type as any,
      ...options,
      icon: createIcon(options.icon),
    })
  }
}

function confirmFactory(type: ColorType) {
  return function (...args: Parameters<typeof toOptions>) {
    const { message, ...options } = toOptions(...args)
    return ElMessageBox.confirm(message, {
      type: type as any,
      ...options,
      icon: createIcon(options.icon),
    })
  }
}

function promptFactory(type: ColorType) {
  return function (...args: Parameters<typeof toOptions>) {
    const { message, ...options } = toOptions(...args)
    return ElMessageBox.prompt(message, {
      type: type as any,
      ...options,
      icon: createIcon(options.icon),
    })
  }
}

function messageFactory(type: ColorType) {
  return function (...args: Parameters<typeof toOptions>) {
    const { message, ...options } = toOptions(...args)
    // 避免重复提示
    let isNew = messageQueue.every(msg => msg.message !== message || msg.type !== type)
    if (isNew) {
      messageQueue
        .splice(0, messageQueue.length - messageQueueMaxLength + 1)
        .forEach(msg => msg.close())
    }
    let messageInstance = {
      message,
      type,
      ...ElMessage({
        grouping: true,
        type: type as any,
        message,
        ...options,
        icon: createIcon(options.icon),
      } as MessageParams),
    }
    if (isNew) {
      messageQueue.push(messageInstance)
    }
    return messageInstance
  }
}

function notifyFactory(type: ColorType) {
  return function (...args: Parameters<typeof toOptions>) {
    const options = toOptions(...args)
    return ElNotification({
      type: type as any,
      ...options,
      icon: createIcon(options.icon),
      closeIcon: createIcon(options.closeIcon),
    } as NotificationParams)
  }
}

function createIcon(icon?: string | Component) {
  if (typeof icon === 'string') {
    return h(EIcon, { icon })
  } else if (typeof icon === 'object') {
    return icon
  }
}

export default modal
