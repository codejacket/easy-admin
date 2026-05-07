import EIcon from '@/components/e-icon'
import { $t } from '@/locales'
import { overloadFn } from '@/utils'
import { ElLoading, ElMessage, ElMessageBox, ElNotification } from 'element-plus'

const messageQueue = []
const messageQueueMaxLength = 5
let loadingInstance

const types = ['primary', 'success', 'info', 'warning', 'error']
const toOptions = overloadFn(
  {
    types: ['string'],
    method(message) {
      return {
        message,
      }
    },
  },
  {
    types: ['object'],
    method(options) {
      return options
    },
  },
  {
    types: ['string', 'object'],
    method(message, options) {
      return {
        message,
        ...options,
      }
    },
  },
  {
    types: ['string', 'string', 'object'],
    method(message, title, options) {
      return {
        message,
        title,
        ...options,
      }
    },
  },
)

const modal = {
  alert: createTypeFunctions(types, alertFactory),
  confirm: createTypeFunctions(types, confirmFactory),
  prompt: createTypeFunctions(types, promptFactory),
  message: createTypeFunctions(types, messageFactory),
  notify: createTypeFunctions(types, notifyFactory),
  loading: {
    // 打开
    open(content, options = {}) {
      loadingInstance = ElLoading.service({
        text: content,
        lock: true,
        background: 'rgba(0, 0, 0, 0.7)',
        ...options,
      })
    },
    // 关闭
    close() {
      loadingInstance?.close()
    },
  },
}

function createTypeFunctions(types, factory) {
  return types.reduce((func, type) => {
    func[type] = factory(type)
    return func
  }, factory())
}

function getIcon(icon) {
  if (typeof icon === 'string') {
    return h(EIcon, { icon })
  } else if (typeof icon === 'object') {
    return EIcon
  }
}

function alertFactory(type) {
  return function (...args) {
    const { message, ...options } = toOptions(...args)
    return ElMessageBox.alert(message, {
      title: $t('common.systemTip'),
      confirmButtonText: $t('common.confirm'),
      cancelButtonText: $t('common.cancel'),
      type,
      ...options,
      icon: getIcon(options.icon),
    })
  }
}

function confirmFactory(type) {
  return function (...args) {
    const { message, ...options } = toOptions(...args)
    return ElMessageBox.confirm(message, {
      title: $t('common.systemTip'),
      confirmButtonText: $t('common.confirm'),
      cancelButtonText: $t('common.cancel'),
      type,
      ...options,
      icon: getIcon(options.icon),
    })
  }
}

function promptFactory(type) {
  return function (...args) {
    const { message, ...options } = toOptions(...args)
    return ElMessageBox.prompt(message, {
      title: $t('common.systemTip'),
      confirmButtonText: $t('common.confirm'),
      cancelButtonText: $t('common.cancel'),
      type,
      ...options,
      icon: getIcon(options.icon),
    })
  }
}

function messageFactory(type) {
  return function (...args) {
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
        type,
        ...options,
        icon: getIcon(options.icon),
      }),
    }
    if (isNew) {
      messageQueue.push(messageInstance)
    }
    return messageInstance
  }
}

function notifyFactory(type) {
  return function (...args) {
    const options = toOptions(...args)
    return ElNotification({
      title: $t('common.systemTip'),
      type,
      ...options,
      icon: getIcon(options.icon),
      closeIcon: getIcon(options.closeIcon),
    })
  }
}

export default modal
export const { alert, confirm, prompt, message, notify, loading } = modal
