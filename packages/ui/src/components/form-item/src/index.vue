<script setup lang="ts">
import { ElFormItem, ElTooltip } from 'element-plus'
import { defaults, omit } from 'lodash-es'
import { computed, useTemplateRef, useAttrs, useSlots, inject, getCurrentInstance } from 'vue'

import { useNamespace } from '../../../composables'
import { ECol } from '../../col'
import { formContextKey, defaultProps } from '../../form/src'
import { EIcon } from '../../icon'
import type { FormItemProps } from './index'

defineOptions({
  name: 'EFormItem',
})

const props = withDefaults(defineProps<FormItemProps>(), {})

const ns = useNamespace('form')
const formItemRef = useTemplateRef('formItemRef')
const attrs = useAttrs()
const slots = useSlots()

const formContext = inject(formContextKey)!
const updateProps = computed(() => formContext.updateProps.value?.[attrs.prop as string])
const finalProps = computed(() =>
  defaults({}, updateProps.value, props, attrs, formContext.inheritProps.value, defaultProps),
)
const customLabelSlot = computed(() => finalProps.value.labelTip)
const omitSlots = computed(() => (customLabelSlot.value ? omit(slots, ['label']) : slots))

function getSlotProps(slotProps: any) {
  return {
    ...slotProps,
    labelBold: finalProps.value.labelBold,
    labelTip: finalProps.value.labelTip,
  }
}

const instance = getCurrentInstance()!
instance.exposed = formItemRef
</script>

<template>
  <component
    v-bind="finalProps"
    :is="formContext.props.value.grid ? ECol : ElFormItem"
    v-if="!finalProps.hidden"
    ref="formItemRef"
    :class="ns.is('label-bold', finalProps.labelBold)"
    tag="el-form-item"
  >
    <template v-for="(_, slotName) in omitSlots" #[slotName]="slotProps">
      <slot v-bind="{ ...slotProps }" :name="slotName" />
    </template>
    <template v-if="customLabelSlot" #label="slotProps">
      <slot v-bind="getSlotProps(slotProps)" name="label">
        {{ attrs.label }}
        <el-tooltip
          v-if="finalProps.labelTip"
          :content="finalProps.labelTip"
          placement="top"
          :show-after="500"
        >
          <e-icon class="label-tip" icon="circle-question-mark" />
        </el-tooltip>
      </slot>
    </template>
  </component>
</template>

<style lang="scss" scoped>
.el-form-item {
  box-sizing: border-box;
}

.is-label-bold {
  :deep(.el-form-item__label) {
    font-weight: 600;
    color: var(--el-text-color-secondary);
  }
}

.label-tip {
  align-self: center;
  margin-left: 0.2em;
  cursor: pointer;
  opacity: 0.7;
}
</style>
