<script setup lang="ts">
import { useTemplateRef, computed, provide, getCurrentInstance } from 'vue'

import { useNamespace } from '../../../composables'
import { toNumeric } from '../../../utils'
import { rowContextKey } from './index'
import type { RowAlign, RowProps } from './index'

defineOptions({
  name: 'ERow',
})

const props = withDefaults(defineProps<RowProps>(), {
  inline: false,
  gutter: 0,
  justify: 'start',
  align: 'stretch',
  wrap: true,
  tag: 'div',
})

const alignMap: Record<RowAlign, string> = {
  top: 'flex-start',
  middle: 'center',
  bottom: 'flex-end',
  stretch: 'stretch',
}

const ns = useNamespace('row')
const rowRef = useTemplateRef<HTMLElement>('rowRef')
const gutter = computed(() => ([] as Array<string | number>).concat(props.gutter).map(toNumeric))

const style = computed(() => {
  const styles: Record<string, string | number> = {
    display: props.inline ? 'inline-flex' : 'flex',
  }

  const [gutterX = 0, gutterY = 0] = gutter.value

  if (gutterX) {
    styles.marginLeft = `-${gutterX / 2}px`
    styles.marginRight = `-${gutterX / 2}px`
  }
  if (gutterY) {
    styles.marginTop = `-${gutterY / 2}px`
    styles.marginBottom = `-${gutterY / 2}px`
  }

  if (props.justify) {
    styles.justifyContent = props.justify
  }
  if (props.align) {
    styles.alignItems = alignMap[props.align] || 'stretch'
  }
  if (props.wrap) {
    styles.flexWrap = 'wrap'
  }

  return styles
})

provide(rowContextKey, {
  gutter,
})

const instance = getCurrentInstance()!
instance.exposed = rowRef
</script>

<template>
  <component :is="tag" ref="rowRef" :class="ns.b()" :style="style">
    <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
      <slot v-bind="{ ...slotProps }" :name="slotName" />
    </template>
  </component>
</template>

<style lang="scss" scoped>
.e-row {
  position: relative;
  box-sizing: border-box;
  display: flex;
}
</style>
