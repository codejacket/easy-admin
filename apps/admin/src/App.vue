<script setup lang="ts">
import { useSettingsStore } from '@store/settings'

import { $tm } from '@/locales'

const { settings } = storeToRefs(useSettingsStore())
</script>

<template>
  <e-config-provider :locale="$tm('')" :size="settings.system.size">
    <router-view />
  </e-config-provider>
</template>
