<script name="EForm" setup>
import { isFunction, isPlainObject, omit, pick } from 'lodash-es'
import { formContextKey, defaultProps } from './constants'

const modelValue = defineModel()
const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  triggers: {
    type: Object,
    default: () => ({}),
  },
})

const formRef = useTemplateRef('formRef')
const attrs = useAttrs()
const updateProps = ref({})

provide(formContextKey, {
  modelValue,
  inheritProps: computed(() => pick(attrs, Object.keys(defaultProps))),
  updateProps,
})

watchEffect(() => {
  for (const field in props.triggers) {
    const trigger = props.triggers[field]
    if (isFunction(trigger)) {
      const fieldValue = modelValue.value[field]
      const update = trigger(fieldValue)
      if (isPlainObject(update)) {
        updateProps.value = update
      } else {
        updateProps.value = {}
      }
    }
  }
})

const instance = getCurrentInstance()
instance.exposed = formRef
</script>

<template>
  <e-row label-width="auto" class="e-form" :model="modelValue" tag="el-form" ref="formRef">
    <template #default="slotProps">
      <slot v-bind="slotProps ?? {}" name="default" />
      <template v-for="(item, index) in items" :key="index">
        <e-form-item v-bind="omit(item, ['children'])">
          <template v-for="(slot, slotName) in item.children" #[slotName]="slotProps">
            <e-renderer v-if="slot" :items="slot" :item-props="slotProps" />
          </template>
        </e-form-item>
      </template>
    </template>
    <template v-for="(_, slotName) in omit($slots, 'default')" #[slotName]="slotProps">
      <slot v-bind="slotProps ?? {}" :name="slotName" />
    </template>
  </e-row>
</template>
