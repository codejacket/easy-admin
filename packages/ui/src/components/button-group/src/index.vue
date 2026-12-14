<script setup lang="ts">
import { ElButtonGroup } from 'element-plus'
import { useAttrs, provide, reactive } from 'vue'

import { buttonGroupContextKey } from './index'

defineOptions({
  name: 'EButtonGroup',
})

const attrs = useAttrs()

provide(buttonGroupContextKey, reactive(attrs))
</script>

<template>
  <el-button-group>
    <slot/>
  </el-button-group>
</template>
