<script setup lang="ts" generic="T = any">
import { omit, camelCase, mapKeys } from 'lodash-es'

defineOptions({
  name: 'EScope',
})

defineSlots<{
  [key: string]: any
}>()
</script>

<template>
  <slot
    v-bind="
      mapKeys(
        {
          ...$attrs,
          ...omit($slots, ['default']),
        },
        (_, k) => camelCase(k),
      ) as T
    "
  />
</template>
