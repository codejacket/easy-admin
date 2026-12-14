import type { Awaitable } from '@easy/types'
import { coalesce } from '@easy/utils'
import { ref, computed } from 'vue'

export type Dict = Record<string, DictItem[]>
export type Dicts = Record<string, Dict>

export interface DictItem {
  label: string
  value: string
  [key: string]: any
}

export interface GetDictParams {
  types: string[]
  locale: string
}

export interface UseDictLoaderOptions {
  initialDicts?: Dicts
  locale: () => string
  getDict: (params: GetDictParams) => Awaitable<Dict>
}

export function useDictLoader(options: UseDictLoaderOptions) {
  const dicts = ref<Dicts>({ ...options.initialDicts })
  const locale = computed(options.locale)
  const getDict = coalesce(options.getDict, (params) => {
    return `${params.locale}(${params.types.toSorted().join(',')})`
  })

  async function loadDict(types: string[]) {
    if (!dicts.value[locale.value]) {
      dicts.value[locale.value] = {}
    }

    const current = dicts.value[locale.value]!
    const missing = types.filter(type => !current[type])

    if (missing.length === 0) {
      return
    }

    const dict = await getDict({
      types: missing,
      locale: locale.value,
    })

    for (const [type, items] of Object.entries(dict)) {
      current[type] = items
    }
  }

  return {
    dicts,
    loadDict
  }
}
