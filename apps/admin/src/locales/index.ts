import { APP_SETTINGS_KEY } from '@easy/constants'
import { i18n, loadMessages, mergeMessages, setLocale, $t, $te, $tm, $d, $n } from '@easy/locales'
import { storage } from '@easy/utils'

import defaultSettings from '@/settings'

const modules = import.meta.glob('./langs/*.ts', { eager: true })
const messages = loadMessages(modules, /\.\/langs\/(.*)\.ts$/)
mergeMessages(messages)

const locale = storage.local.getItem(APP_SETTINGS_KEY)?.system?.language
setLocale(locale || defaultSettings.system.language)

export {
  setLocale,
  $t,
  $te,
  $tm,
  $d,
  $n,
}

export default i18n