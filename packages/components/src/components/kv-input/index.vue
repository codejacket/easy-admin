<script setup lang="ts">
import { useSyncRef } from '@easy/composables'
import { EButton } from '@easy/ui'
import { ElInput } from '@easy/ui/element-plus'
import { isEmpty } from 'lodash-es'
import { ref, onUnmounted } from 'vue'

import type { KvInputProps } from './index'

interface KvItem {
  key: string
  value: string
}

const modelValue = defineModel<Record<string, string> | string>()
const props = withDefaults(defineProps<KvInputProps>(), {
  type: 'object',
  keyPlaceholder: '请输入Key',
  valuePlaceholder: '请输入Value',
})

const kvList = ref<KvItem[]>([])

const stop = useSyncRef<any>(modelValue, kvList, {
  deep: true,
  transform: {
    ltr: (left) => {
      let v = props.type === 'json' ? JSON.parse(left) : left
      return Object.entries(v || []).map(([key, value]) => ({ key, value }))
    },
    rtl: (right) => {
      let v = right.reduce((acc: Record<string, string>, item: KvItem) => {
        if (item.key) acc[item.key] = item.value
        return acc
      }, {})
      return props.type === 'json' ? JSON.stringify(v) : v
    },
  },
})

function addKv(index: number = 0) {
  kvList.value.splice(index, 0, { key: '', value: '' })
}

function removeKv(index: number) {
  kvList.value.splice(index, 1)
}

onUnmounted(() => {
  stop()
})
</script>

<template>
  <e-button
    v-if="isEmpty(kvList)"
    $t="common.add"
    class="w-full"
    dashed
    icon="plus"
    @click="addKv"
  />
  <div v-else class="flex flex-col gap-6px">
    <div v-for="(item, index) in kvList" class="flex gap-6px">
      <el-input v-model="item.key" :placeholder="keyPlaceholder" />
      <el-input v-model="item.value" :placeholder="valuePlaceholder" />
      <e-button icon="plus" @click="addKv(index + 1)" />
      <e-button icon="minus" no-margin @click="removeKv(index)" />
    </div>
  </div>
</template>
