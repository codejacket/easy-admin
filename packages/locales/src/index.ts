import { createI18n } from 'vue-i18n'

const modules = import.meta.glob('./langs/**/*.json', { eager: true })

const i18n = createI18n({
  globalInjection: true,
  legacy: false,
  locale: 'zh-CN',
  fallbackLocale: 'en',
  missingWarn: false,
  silentTranslationWarn: true,
  messages: loadMessages(modules),
})

function loadMessages(modules: Record<string, any>, regexp: RegExp = /\.\/langs\/(.*)\.json$/) {
  const messages: Record<string, any> = {}
  for (const path in modules) {
    const locale = path.match(regexp)?.[1]
    if (locale) {
      messages[locale] = modules[path].default || {}
    }
  }
  return messages
}

function mergeMessages(messages: Record<string, any>) {
  for (const locale in messages) {
    i18n.global.mergeLocaleMessage(locale, messages[locale])
  }
}

function setLocale(locale: string) {
  i18n.global.locale.value = locale
  document?.querySelector('html')?.setAttribute('lang', locale)
}

export {
  i18n,
  loadMessages,
  mergeMessages,
  setLocale,
}

export const {
  t: $t, // 用于根据键（key）获取对应的翻译文本
  te: $te, // 用于检查指定的翻译键是否存在
  tc: $tc, // 用于根据指定的翻译键获取对应的翻译文本
  tm: $tm, // 获取翻译消息对象（message object）而非解析后的字符串
  d: $d, // 用于日期时间格式化
  n: $n, // 用于数字格式化（支持复数、货币、百分比等）
} = i18n.global as any
