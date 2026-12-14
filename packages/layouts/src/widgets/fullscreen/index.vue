<script lang="ts" setup>
import { EIcon } from '@easy/ui'
import { useFullscreen } from '@vueuse/core'

const { isFullscreen, toggle } = useFullscreen()
</script>

<template>
  <e-icon :icon="isFullscreen ? 'fullscreen-exit' : 'fullscreen'" @click="toggle" />
</template>
