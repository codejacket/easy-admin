import { localeContextKey, buildLocaleContext } from 'element-plus'
import { computed, inject, ref, getCurrentInstance } from 'vue'
import type { Ref } from 'vue'

import en from '../locales/langs/en'

export type TranslatePair = {
  [key: string]: string | string[] | TranslatePair
}

export type Language = {
  name: string
  el: TranslatePair
}

export const useLocale = (localeOverrides?: Ref<Language | undefined>) => {
  const localeContext = localeOverrides
    || (getCurrentInstance() ? inject(localeContextKey, ref())! : ref())
  return buildLocaleContext(computed(() => localeContext.value || en))
}
