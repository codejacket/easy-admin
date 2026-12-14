<script setup lang="ts">
import { EIcon } from '@easy/ui'
import { toggleWithTransition } from '@easy/utils'
import { nextTick, useTemplateRef } from 'vue'

const light = defineModel<boolean>({ default: true })

const modeSwitchRef = useTemplateRef('modeSwitchRef')

async function toggleMode() {
  await toggleWithTransition({
    light: light.value,
    triggerElement: modeSwitchRef.value,
    onToggle: async () => {
      light.value = !light.value
      await nextTick()
    },
  })
}
</script>

<template>
  <div ref="modeSwitchRef" class="mode-switch" @click="toggleMode">
    <e-icon icon="light" :style="{ transform: light ? 'scale(1) rotate(360deg)' : 'scale(0)' }" />
    <e-icon
      class="moon"
      icon="dark"
      :style="{ transform: light ? 'rotate(360deg) scale(0)' : '' }"
    />
  </div>
</template>

<style lang="scss" scoped>
.mode-switch {
  display: grid;
  place-items: center;
  font-size: 16px;
  cursor: pointer;

  svg {
    position: relative;
    grid-row: 1 / 1;
    grid-column: 1 / 1;
    transition: 500ms;

    &.moon {
      &:hover {
        background: hsl(60deg 60% 50% / 24%);
        box-shadow: 0 0 18px hsl(60deg 60% 50%);
      }
    }
  }
}
</style>
