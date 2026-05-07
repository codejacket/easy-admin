<script name="EButtonGroup" setup>
import { buttonGroupContextKey } from './constants'

const attrs = useAttrs()

provide(buttonGroupContextKey, reactive(attrs))
</script>

<template>
  <el-button-group>
    <slot />
  </el-button-group>
</template>
