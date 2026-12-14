<script setup lang="ts">
import { ElInput } from 'element-plus'
import { omit } from 'lodash-es'
import { useSlots, useTemplateRef, getCurrentInstance } from 'vue'

import { createIcon } from '../../../utils'
import { EIcon } from '../../icon'
import type { InputProps } from './index'

defineOptions({
  name: 'EInput',
})

const props = withDefaults(defineProps<InputProps>(), {
  clearIcon: 'circle-wrong'
})

const slots = useSlots()
const omitSlots = omit(slots, ['password-icon'])
const inputRef = useTemplateRef('inputRef')

const instance = getCurrentInstance()!
instance.exposed = inputRef
</script>

<template>
  <el-input
    ref="inputRef"
    :clear-icon="createIcon(clearIcon)"
    :prefix-icon="createIcon(prefixIcon)"
    :suffix-icon="createIcon(suffixIcon)"
  >
    <template v-for="(_, slotName) in omitSlots" #[slotName]="slotProps">
      <slot v-bind="{ ...slotProps }" :name="slotName" />
    </template>
    <template v-if="$slots['password-icon'] || passwordIcon" #password-icon="slotProps">
      <slot v-bind="{ ...slotProps, passwordIcon }" name="password-icon">
        <e-icon :icon="passwordIcon!" />
      </slot>
    </template>
  </el-input>
</template>
