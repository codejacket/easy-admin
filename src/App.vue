<script name="App" setup>
import { $tm } from '@/locales'
import { useAppStoreRefs } from '@store/app'
import { useSettingsStoreRefs } from '@store/settings'
import { useHead } from '@unhead/vue'

const { title } = useAppStoreRefs()
const { system } = useSettingsStoreRefs()

useHead({
  title: () => {
    const baseTitle = $tm('system').title || import.meta.env.VITE_APP_TITLE
    const isDynamic = system.value.dynamicTitle && title.value
    return isDynamic ? `${title.value} - ${baseTitle}` : baseTitle
  },
})
</script>

<template>
  <el-config-provider :size="system.size" :locale="$tm('')">
    <router-view />
  </el-config-provider>
</template>

<style scoped></style>
