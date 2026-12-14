<script setup lang="ts">
import { useTemplateRef, computed, getCurrentInstance } from 'vue'

import { addUnit } from '../../../utils'
import type { FlexProps } from './index'

defineOptions({
  name: 'EFlex',
})

const props = withDefaults(defineProps<FlexProps>(), {
  inline: false,
  vertical: false,
  gap: 0,
  flex: 'normal',
  justify: 'normal',
  align: 'normal',
  wrap: 'nowrap',
  tag: 'div',
})

const flexRef = useTemplateRef<HTMLElement>('flexRef')

const style = computed(() => {
  const styles: Record<string, string | number | undefined> = {
    display: props.inline ? 'inline-flex' : 'flex',
    justifyContent: props.justify,
    alignItems: props.align,
    flexWrap: props.wrap,
    flex: props.flex,
  }

  if (props.vertical) {
    styles.flexDirection = 'column'
  }
  if (props.gap) {
    styles.gap = addUnit(props.gap)
  }

  return styles
})

const instance = getCurrentInstance()!
instance.exposed = flexRef
</script>

<template>
  <component :is="tag" ref="flexRef" :style="style">
    <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
      <slot v-bind="{ ...slotProps }" :name="slotName"/>
    </template>
  </component>
</template>
