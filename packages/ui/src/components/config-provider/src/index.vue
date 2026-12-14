<script setup lang="ts">
import { ElConfigProvider } from 'element-plus'

import en from '../../../locales/langs/en'
import type { ConfigProviderProps } from './index'

defineOptions({
  name: 'EConfigProvider',
})

const props = withDefaults(defineProps<ConfigProviderProps>(), {
  locale: () => en,
})
</script>

<template>
  <el-config-provider :locale="locale">
    <slot/>
  </el-config-provider>
</template>
