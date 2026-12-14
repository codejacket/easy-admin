<script setup lang="ts">
import { ElTag } from 'element-plus'
import { omit } from 'lodash-es'
import { computed, useAttrs, useSlots } from 'vue'

import { useLocale } from '../../../composables'
import { colord } from '../../../utils'
import { EIcon } from '../../icon'
import type { TagProps } from './index'

defineOptions({
  name: 'ETag',
})

const props = withDefaults(defineProps<TagProps>(), {
  effect: 'light',
})

const attrs = useAttrs()
const slots = useSlots()
const { t } = useLocale()

const omitSlots = omit(slots, ['default'])

const text = computed(() => (attrs.$t ? t(attrs.$t as string) : props.t))

const style = computed(() => {
  if (!props.color) {
    return {}
  }
  const c = colord(props.color)
  switch (props.effect) {
    case 'dark': {
      return {
        backgroundColor: props.color,
        borderColor: props.color,
        color: '#fff',
      }
    }
    case 'light': {
      return {
        backgroundColor: c.alpha(0.1).toHex(),
        borderColor: c.alpha(0.2).toHex(),
        color: props.color,
      }
    }
    case 'plain': {
      return {
        backgroundColor: 'transparent',
        borderColor: c.alpha(0.5).toHex(),
        color: props.color,
      }
    }
  }
})
</script>

<template>
  <el-tag :style="style">
    <template v-if="slots['default'] || text || icon" #default="slotProps">
      <e-icon
        v-if="icon"
        :icon="icon"
        :style="{ marginRight: slots['default'] || text ? '3px' : '0' }"
      />
      <slot v-bind="{ ...slotProps, text }" name="default">
        {{ text }}
      </slot>
    </template>
    <template v-for="(_, slotName) in omitSlots" #[slotName]="slotProps">
      <slot v-bind="{ ...slotProps }" :name="slotName" />
    </template>
  </el-tag>
</template>
