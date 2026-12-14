<script setup lang="ts">
import { EIcon } from '@easy/ui'

const collapse = defineModel<boolean>()
</script>

<template>
  <e-icon
    class="hamburger"
    icon="indent"
    :style="{ transform: `rotate(${collapse ? 180 : 0}deg)` }"
    @click="collapse = !collapse"
  />
</template>

<style lang="scss" scoped>
.hamburger {
  font-size: 20px;
  cursor: pointer;
  border-radius: 1px;
  transition: all 0.1s cubic-bezier(0.645, 0.045, 0.355, 1);

  &:hover {
    background: rgb(128 128 128 / 12.2%);
    box-shadow: 0 0 0 6px rgb(128 128 128 / 12.2%);
  }
}
</style>
