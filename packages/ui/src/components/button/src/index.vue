<script lang="ts" setup>
import { ElButton } from 'element-plus'
import { defaults } from 'lodash-es'
import { inject, useAttrs, computed, useTemplateRef, getCurrentInstance } from 'vue'

import { useLocale, useNamespace } from '../../../composables'
import { createIcon } from '../../../utils'
import { buttonGroupContextKey } from '../../button-group/src'
import type { ButtonProps } from './index'

defineOptions({
  name: 'EButton',
})

const props = withDefaults(defineProps<ButtonProps>(), {
  autoInsertSpace: true,
})

const buttonGroupContext = inject(buttonGroupContextKey, {})
const attrs = useAttrs()
const { t } = useLocale()
const ns = useNamespace('button')

const finalProps = computed(() => defaults({}, props, buttonGroupContext))
const text = computed(() => (attrs.$t ? t(attrs.$t as string) : finalProps.value.t))
const finalIcon = computed(() => createIcon(props.icon))
const finalLoadingIcon = computed(() => createIcon(props.loadingIcon))
const shouldAddSpace = computed(() => {
  if (finalProps.value.autoInsertSpace && text.value) {
    return /^\p{Unified_Ideograph}{2}$/u.test(text.value.trim())
  }
})

const buttonKls = computed(() => [
  ns.b(),
  ns.is('auto-insert-space', shouldAddSpace.value),
  ns.is('no-margin', props.noMargin),
])

const buttonRef = useTemplateRef<HTMLElement>('buttonRef')
const instance = getCurrentInstance()!
instance.exposed = buttonRef
</script>

<template>
  <el-button
    v-bind="finalProps"
    ref="buttonRef"
    :class="buttonKls"
    :icon="finalIcon"
    :loading-icon="finalLoadingIcon"
  >
    <template v-if="$slots['default'] || text" #default="slotProps">
      <slot v-bind="{ ...slotProps, text }" name="default">{{ text }}</slot>
    </template>
    <template v-if="$slots['icon']" #icon="slotProps">
      <slot v-bind="{ ...slotProps, icon: finalIcon }" name="icon" />
    </template>
    <template v-if="$slots['loading']" #loading="slotProps">
      <slot v-bind="{ ...slotProps, loading: finalLoadingIcon }" name="loading" />
    </template>
  </el-button>
</template>

<style lang="scss" scoped>
@use '../../../styles/common/mixins.scss' as *;

@include b(button) {
  &.is-auto-insert-space > :deep(span) {
    margin-right: -0.3em;
    letter-spacing: 0.3em;
  }

  &.is-no-margin {
    margin: 0;
  }
}
</style>
