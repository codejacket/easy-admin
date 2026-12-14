<script setup lang="ts">
import { isVNode, h } from 'vue'

import type { RendererProps, RendererItem, RendererItemConfig } from './index'
import Renderer from './index.vue'

defineOptions({
  name: 'ERenderer',
})

const props = withDefaults(defineProps<RendererProps>(), {})

function render(item: RendererItem) {
  if (isVNode(item)) {
    return item
  } else {
    return h(Renderer, { items: item } as RendererProps)
  }
}
</script>

<template>
  <template
    v-for="item in ([] as RendererItem[]).concat(items(itemProps))"
    v-if="typeof items === 'function'"
  >
    <component :is="render(item)" />
  </template>
  <template
    v-for="item in ([] as RendererItem[]).concat(items)"
    v-else-if="typeof items === 'object'"
  >
    <component v-bind="(item as RendererItemConfig).props" :is="(item as RendererItemConfig).name">
      <template v-for="(_item, name) in (item as RendererItemConfig).children" #[name]="slotProps">
        <renderer :item-props="slotProps" :items="_item" />
      </template>
    </component>
  </template>
  <template v-else>
    {{ items }}
  </template>
</template>
