<script setup lang="ts" generic="T">
import type { Awaitable } from '@easy/types'
import { EDialog, EDrawer, EForm } from '@easy/ui'
import type { FormProps } from '@easy/ui'
import type { FormProps as ElFormProps } from '@easy/ui/element-plus'
import { isFunction } from 'lodash-es'
import { ref, computed, watch, useTemplateRef } from 'vue'

const modelValue = defineModel({ default: false })
const props = withDefaults(
  defineProps<{
    type?: 'dialog' | 'drawer'
    title?: string | ((meta: T) => string)
    meta: T
    loading?: boolean
    form: FormProps & ElFormProps & Record<string, any>
    onInit?: (meta: T) => Awaitable<void>
    onConfirm?: (meta: T) => Awaitable<void>
  }>(),
  {
    type: 'dialog',
    loading: false,
  },
)

const modalRef = useTemplateRef('modalRef')
const formRef = useTemplateRef<any>('formRef')
const initLoading = ref(false)
const t = computed(() => (isFunction(props.title) ? props.title(props.meta) : props.title))

watch(modelValue, async (val) => {
  if (val && props.onInit) {
    initLoading.value = true
    await props.onInit(props.meta)
  } else {
    formRef.value?.resetFields?.()
  }
  initLoading.value = false
})

function handleConfirm() {
  return formRef.value?.validate?.(async (valid: boolean) => {
    if (valid) {
      await props.onConfirm?.(props.meta)
    }
  })
}

defineExpose({
  modalRef,
  formRef,
})
</script>

<template>
  <component
    :is="type === 'dialog' ? EDialog : EDrawer"
    ref="modalRef"
    v-model="modelValue"
    :loading="loading || initLoading"
    :title="t"
    @confirm="handleConfirm"
  >
    <e-form v-bind="form" ref="formRef">
      <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
        <slot v-bind="{ ...slotProps }" :name="slotName" />
      </template>
    </e-form>
  </component>
</template>
