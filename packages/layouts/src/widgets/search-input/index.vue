<script setup lang="ts">
import type { Awaitable } from '@easy/types'
import { EIcon } from '@easy/ui'
import { ElSelect } from '@easy/ui/element-plus'
import { isExternal } from '@easy/utils'
import { ref, useTemplateRef, nextTick } from 'vue'
import { useRouter } from 'vue-router'

interface SearchItem {
  label: string
  path: string
  icon?: string
  query?: Record<string, string>
}

const collapse = defineModel<boolean>('collapse')

const props = defineProps<{
  onSearch?: (keyword: string) => Awaitable<SearchItem[]>
}>()

const router = useRouter()

const isFocus = ref(false)
const keyword = ref('')
const searchResults = ref<SearchItem[]>([])
const searchSelectRef = useTemplateRef<typeof ElSelect>('searchSelectRef')

async function handleClick() {
  collapse.value = !collapse.value
  if (collapse.value) {
    await nextTick()
    searchSelectRef.value?.focus()
  }
}

async function querySearch(keyword: string) {
  searchResults.value = await props.onSearch?.(keyword) || []
}

async function change(item: SearchItem) {
  keyword.value = ''
  searchResults.value = []
  if (isExternal(item.path)) {
    window.open(item.path, '_blank')
  } else {
    await router.push({ path: item.path, query: item.query })
  }
}
</script>

<template>
  <div class="search-input" :class="{ 'hover-expand': !collapse, collapse, 'is-focus': isFocus }">
    <e-icon class="search-input-prefix-icon" icon="search" @click.stop="handleClick" />
    <el-select
      ref="searchSelectRef"
      v-model="keyword"
      class="search-input-select"
      default-first-option
      filterable
      :options="searchResults"
      :placeholder="`${$t('common.search')}...`"
      remote
      :remote-method="querySearch"
      @blur="isFocus = false"
      @change="change"
      @focus="isFocus = true"
    />
  </div>
</template>

<style lang="scss" scoped>
.search-input {
  display: flex;
  align-items: center;
  border-radius: 1rem;
  transition: 0.2s;

  .search-input-select {
    display: inline-block;
    width: 0;
    font-size: 18px;
    background: transparent;
    transition: width 0.2s;

    :deep(.el-select__wrapper) {
      min-height: 24px;
      padding: 3px 8px;
      background-color: transparent;
      box-shadow: none;
    }

    :deep(input) {
      padding-right: 0;
      padding-left: 0;
      vertical-align: middle;
      border: 0;
    }
  }

  &.collapse {
    padding: 0 11px;
    box-shadow: 0 0 0 1px var(--el-input-border-color, var(--el-color-info-light-3)) inset;

    &.is-focus {
      box-shadow: 0 0 0 1px var(--el-color-primary) inset;
    }

    .search-input-prefix-icon {
      font-size: 14px;
      color: var(--el-text-color-placeholder);
    }

    .search-input-select {
      width: 200px;
    }
  }
}
</style>
