import { listIcons } from '@iconify/vue'
import axios from 'axios'
import { ref, reactive, computed, watch } from 'vue'

// 创建 axios 实例
const iconifyApi = axios.create({
  baseURL: 'https://api.iconify.design',
  timeout: 10000,
})

export function useIconify() {
  const icons = ref<string[]>()
  const loading = ref(false)
  const query = reactive({
    prefix: 'icons',
    search: '',
  })

  const searchIcons = computed(() => {
    if (icons.value) {
      return [...new Set(icons.value.filter(item => item.includes(query.search)))]
    } else {
      return []
    }
  })

  async function getIconList(prefix: string) {
    if (prefix === 'icons' || !prefix) {
      return listIcons().filter(item => item.startsWith('icons:'))
    }
    const {
      data: { categories, uncategorized },
    } = await iconifyApi({
      url: '/collection',
      params: { prefix },
    })
    if (categories) {
      return Object.values(categories)
        .flat()
        .map(item => `${prefix}:${item}`)
    } else if (uncategorized) {
      return uncategorized.map((item: string) => `${prefix}:${item}`)
    }
  }

  function resetQuery() {
    query.prefix = 'icons'
    query.search = ''
  }

  watch(
    () => query.prefix,
    async prefix => {
      loading.value = true
      icons.value = await getIconList(prefix)
      loading.value = false
    },
    { immediate: true },
  )

  return {
    icons,
    searchIcons,
    loading,
    query,
    resetQuery,
  }
}
