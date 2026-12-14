import type { InjectionKey, Ref } from 'vue'

export const tabsContextKey: InjectionKey<TabsContext> = Symbol('tabsContextKey')

export interface TabsContext {
  modelValue: Ref<string | number | undefined>
  scrollable: Ref<boolean>
}

export interface TabsProps {
  scrollable?: boolean
}
