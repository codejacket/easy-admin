<script name="EFormItem" setup>
import { defaultProps, formContextKey } from '@/components/e-form/constants'
import { defaults, omit } from 'lodash-es'

const props = defineProps({
  hidden: {
    type: Boolean,
    default: false,
  },
  labelTip: {
    type: String,
  },
})

const formItemRef = useTemplateRef('formItemRef')
const attrs = useAttrs()
const formContext = inject(formContextKey, {})
const updateProps = computed(() => formContext.updateProps.value?.[attrs.prop])
const finalProps = computed(() => defaults({}, updateProps.value, props, attrs, formContext.inheritProps.value, defaultProps)) // prettier-ignore
const showLabelSlot = computed(() => attrs.label || finalProps.value.labelTip || finalProps.value.labelColon) // prettier-ignore

const instance = getCurrentInstance()
instance.exposed = formItemRef
</script>

<template>
  <e-col
    :class="{ 'label-bold': finalProps.labelBold }"
    v-if="!finalProps.hidden"
    v-bind="finalProps"
    tag="el-form-item"
    ref="formItemRef"
  >
    <template v-for="(_, slotName) in omit($slots, ['label'])" #[slotName]="slotProps">
      <slot v-bind="slotProps ?? {}" :name="slotName" />
    </template>
    <template v-if="showLabelSlot" #label="slotProps">
      <slot v-bind="{ ...slotProps, labelTip: finalProps.labelTip }" name="label">
        {{ attrs.label }}
        <el-tooltip
          v-if="finalProps.labelTip"
          :content="finalProps.labelTip"
          :show-after="500"
          placement="top"
        >
          <e-icon class="label-tip" icon="circle-question-mark" />
        </el-tooltip>
        <div class="label-colon" v-if="finalProps.labelColon">:</div>
      </slot>
    </template>
  </e-col>
</template>

<style lang="scss" scoped>
.el-form-item {
  box-sizing: border-box;
}

.label-bold {
  :deep(.el-form-item__label) {
    font-weight: 600;
    color: var(--el-text-color-secondary);
  }
}

.label-tip {
  margin-left: 0.2em;
  align-self: center;
  opacity: 0.7;
  cursor: pointer;
}

.label-colon {
  margin-left: 0.2em;
  user-select: none;
}
</style>
