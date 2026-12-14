<script setup lang="ts">
import { EButton } from '@easy/ui'
import { ElBadge, ElPopover, ElTooltip, ElUpload } from '@easy/ui/element-plus'
import type { BadgeProps, UseTooltipProps, PopoverProps, UploadProps } from '@easy/ui/element-plus'
import { isEmpty } from 'lodash-es'
import { computed, useAttrs, useSlots, h } from 'vue'
import type { Component } from 'vue'

interface Wrapper {
  component: Component
  props?: UseTooltipProps | PopoverProps | BadgeProps | UploadProps
}

const props = defineProps<{
  tooltipOptions?: UseTooltipProps
  popperOptions?: PopoverProps
  badgeOptions?: BadgeProps
  uploadOptions?: UploadProps
}>()

const attrs = useAttrs()
const slots = useSlots()

const coreButton = computed(() => h(EButton, attrs, slots))

const button = computed(() => {
  return withWrap(
    [
      { component: ElTooltip, props: props.tooltipOptions },
      { component: ElPopover, props: props.popperOptions },
      { component: ElBadge, props: props.badgeOptions },
      { component: ElUpload, props: props.uploadOptions },
    ],
    coreButton.value,
  )
})

function withWrap(wrappers: Wrapper[], inner: Component) {
  return wrappers.reduce((vnode, wrapper) => {
    return isEmpty(wrapper.props) ? vnode : h(wrapper.component, wrapper.props, () => vnode)
  }, inner)
}
</script>

<template>
  <component :is="button" />
</template>
