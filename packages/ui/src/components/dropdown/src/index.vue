<script setup lang="ts">
import { useNamespace, ElButtonGroup } from 'element-plus'
import { h, mergeProps, computed, useTemplateRef, type VNode } from 'vue'

import { createIcon } from '../../../utils'
import { EButton } from '../../button/index'
import { EDropdownPanel } from '../../dropdown-panel'
import type { DropdownProps, DropdownValue, DropdownOption } from './index'

defineOptions({
  name: 'EDropdown',
})

const props = withDefaults(defineProps<DropdownProps>(), {
  options: () => [],
  splitButton: false,
})

const emit = defineEmits<{
  change: [value: DropdownValue, valuePath: DropdownValue[]]
}>()

const TRIGGER = 'trigger'

const slots = defineSlots<{
  default: (option: DropdownOption) => VNode[]
  label: (option: DropdownOption) => VNode[]
}>()

const ns = useNamespace('dropdown')
const panelRef = useTemplateRef('panelRef')

function renderIcon(attrs?: Record<string, any>) {
  return createIcon('D', { ...attrs } as any)
}

function renderButton(attrs: Record<string, any> = {}, children: VNode[]) {
  const { triggerProps } = props
  return h(
    EButton,
    {
      type: 'primary',
      ...mergeProps(attrs, { ...triggerProps }),
      role: 'trigger',
    },
    { default: () => [triggerProps?.triggerText, ...children] },
  )
}

let tick: any
function rednerButtonGroup() {
  return h(
    ElButtonGroup,
    {},
    {
      default: () => [
        renderButton(
          {
            trigger: 'disabled',
            onClick(e: Event) {
              e.stopPropagation()
            },
            onMouseenter() {
              clearTimeout(tick)
              tick = setTimeout(() => {
                panelRef.value?.close(TRIGGER)
              }, 200)
            },
            onMouseleave() {
              clearTimeout(tick)
            },
          },
          [],
        ),
        h(EButton, {
          type: 'primary',
          ...iconProps.value,
          onMouseenter() {
            panelRef.value?.openItem(TRIGGER, [TRIGGER])
          },
          role: 'icon',
          icon: 'D',
        }),
      ],
    },
  )
}

const hasLabelSlot = computed(() => !!slots.label)

function recursion(options: DropdownOption[]) {
  return options.map((option: DropdownOption) => {
    const newOption = {
      children: [],
      disabled: false,
      divided: false,
      ...option,
    }
    if (hasLabelSlot.value) {
      newOption.renderLabel = (option: DropdownOption) => slots.label?.(option)
    }
    if (option.children) {
      newOption.children = recursion(option.children)
    }
    return newOption
  })
}

const iconProps = computed(() => {
  const { triggerProps = {} } = props
  return Object.keys(triggerProps).reduce((pre: Record<string, any>, key: string) => {
    if (!key.startsWith('on')) {
      pre[key] = (triggerProps as Record<string, any>)[key]
    }
    return pre
  }, {})
})

const userOptions = computed(() => recursion(props.options))

const opts = computed(() => {
  return [
    {
      label: TRIGGER,
      value: TRIGGER,
      children: userOptions.value,
      renderLabel: (option: DropdownOption) => {
        const { splitButton } = props
        if (slots.default) {
          return slots.default(option)
        } else {
          return splitButton
            ? rednerButtonGroup()
            : renderButton({}, [renderIcon({ style: { marginLeft: '8px' } }) as VNode])
        }
      },
    },
  ]
})

function handleSelect(value: DropdownValue, valuePath: DropdownValue[]) {
  emit(
    'change',
    value,
    valuePath.filter((val: DropdownValue) => val !== TRIGGER),
  )
}
</script>

<template>
  <e-dropdown-panel
    ref="panelRef"
    :class="{ [ns.m('split-button')]: splitButton }"
    :options="opts"
    pure
    :tooltip-options="{
      offset: 12,
      placement: 'bottom-start',
    }"
    @select="handleSelect"
  />
</template>
