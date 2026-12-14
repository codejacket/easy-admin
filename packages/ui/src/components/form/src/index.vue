<script setup lang="ts">
import { ElForm } from 'element-plus'
import { isFunction, isPlainObject, pick, omit } from 'lodash-es'
import {
  ref,
  computed,
  useAttrs,
  provide,
  useTemplateRef,
  watchEffect,
  getCurrentInstance,
} from 'vue'

import { useNamespace } from '../../../composables'
import { EFormItem } from '../../form-item'
import { ERenderer } from '../../renderer'
import { ERow } from '../../row'
import { formContextKey, defaultProps } from './index'
import type { FormProps } from './index'

defineOptions({
  name: 'EForm',
})

const props = withDefaults(defineProps<FormProps>(), {
  items: () => [],
  triggers: () => ({}),
  grid: true,
})

const ns = useNamespace('form')

const formRef = useTemplateRef('formRef')
const attrs = useAttrs()
const updateProps = ref({})

provide(formContextKey, {
  props: computed(() => ({
    model: props.model,
    grid: props.grid,
  })),
  inheritProps: computed(() => pick(attrs, Object.keys(defaultProps))),
  updateProps,
})

watchEffect(() => {
  for (const field in props.triggers) {
    const trigger = props.triggers[field]
    if (isFunction(trigger)) {
      const fieldValue = props.model?.[field as keyof typeof props.model]
      const update = trigger(fieldValue)
      if (isPlainObject(update)) {
        updateProps.value = update
      } else {
        updateProps.value = {}
      }
    }
  }
})

const instance = getCurrentInstance()!
instance.exposed = formRef
</script>

<template>
  <component
    :is="grid ? ERow : ElForm"
    ref="formRef"
    :class="ns.b()"
    label-width="auto"
    :model="model"
    tag="el-form"
  >
    <template #default="slotProps">
      <slot v-bind="{ ...slotProps }" name="default" />
      <template v-for="(item, index) in items" :key="index">
        <e-form-item v-bind="omit(item, ['children'])">
          <template v-for="(slot, slotName) in item.children" #[slotName]="slotProps">
            <e-renderer v-if="slot" :item-props="slotProps" :items="slot" />
          </template>
        </e-form-item>
      </template>
    </template>
    <template v-for="(_, slotName) in omit($slots, 'default')" #[slotName]="slotProps">
      <slot v-bind="{ ...slotProps }" :name="slotName" />
    </template>
  </component>
</template>
