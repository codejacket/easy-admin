<script setup lang="ts">
import type { Awaitable } from '@easy/types'
import { EIcon, EInput } from '@easy/ui'
import { ElDialog, ElScrollbar, ElEmpty } from '@easy/ui/element-plus'
import { isWindowsOs } from '@easy/utils'
import { isExternal } from '@easy/utils'
import { useMagicKeys, onKeyStroke, whenever, useLocalStorage } from '@vueuse/core'
import { capitalize } from 'lodash-es'
import { computed, ref, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'

interface SearchItem {
  label: string
  path: string
  icon?: string
  query?: Record<string, string>
}

const props = withDefaults(
  defineProps<{
    shortcut?: string
    enableMacCmd?: boolean
    onSearch?: (keyword: string) => Awaitable<SearchItem[]>
  }>(),
  {
    shortcut: 'Ctrl+K',
    enableMacCmd: true,
  },
)

const router = useRouter()

const keyword = ref('')
const visible = ref(false)
const searchResults = ref<SearchItem[]>([])
const searching = ref(false)
const activeIndex = ref(-1)

const searchHistory = useLocalStorage<SearchItem[]>(
  `__search-history-${location.hostname}__`,
  [] as SearchItem[],
)

const isMac = computed(() => props.enableMacCmd && !isWindowsOs())
const shortcutParts = computed(() => props.shortcut.split('+').map((k) => k.trim()))

const normalizedShortcut = computed(() =>
  shortcutParts.value
    .map((k) => (isMac.value && k.toLowerCase() === 'ctrl' ? 'meta' : k.toLowerCase()))
    .join('+'),
)

const shortcutDisplay = computed(() =>
  shortcutParts.value
    .map((k) => (isMac.value && k.toLowerCase() === 'ctrl' ? '⌘' : capitalize(k)))
    .join(' '),
)

const keys = useMagicKeys({
  passive: false,
  onEventFired: (e) => {
    if (e.type === 'keydown') {
      const modifierPressed = isMac.value ? e.metaKey : e.ctrlKey
      const targetKey = normalizedShortcut.value.split('+').pop()!
      if (modifierPressed && e.key.toLowerCase() === targetKey) {
        e.preventDefault()
      }
    }
  },
})
const keywordInputRef = useTemplateRef<typeof EInput>('keywordInputRef')

whenever(visible, () => {
  if (searchHistory.value.length > 0) {
    searchResults.value = searchHistory.value
  }
})

whenever(() => keys[normalizedShortcut.value]?.value, open)
onKeyStroke('Enter', handleEnter)
onKeyStroke('ArrowUp', handleUp)
onKeyStroke('ArrowDown', handleDown)
onKeyStroke('Escape', close)

function open() {
  visible.value = true
}

function close() {
  visible.value = false
}

function onOpened() {
  keywordInputRef.value?.focus()
}

function onClosed() {
  keyword.value = ''
  searchResults.value = []
  activeIndex.value = -1
}

async function onInput(keyword: string) {
  if (keyword) {
    searching.value = true
    searchResults.value = (await props.onSearch?.(keyword)) || []
    searching.value = false
  } else {
    searchResults.value = searchHistory.value
  }
}

function handleEnter() {
  if (!visible.value) return
  handlePush(searchResults.value[activeIndex.value]!)
}

function handleUp() {
  if (!visible.value) return
  activeIndex.value--
  if (activeIndex.value < 0) {
    activeIndex.value = searchResults.value.length - 1
  }
}

function handleDown() {
  if (!visible.value) return
  activeIndex.value++
  if (activeIndex.value > searchResults.value.length - 1) {
    activeIndex.value = 0
  }
}

function handleMouseenter(e: MouseEvent) {
  const index = (e.target as HTMLElement)?.dataset.index
  activeIndex.value = Number(index)
}

async function handlePush(item: SearchItem) {
  if (isExternal(item.path)) {
    window.open(item.path, '_blank')
  } else {
    await router.push({ path: item.path, query: item.query })
  }
  if (searchHistory.value.every((it) => it.path !== item.path)) {
    searchHistory.value.push(item)
  }
  close()
}

function removeItem(index: number) {
  if (keyword.value) {
    searchResults.value.splice(index, 1)
  } else {
    searchHistory.value.splice(index, 1)
  }
  activeIndex.value = -1
}
</script>

<template>
  <div class="global-search" @click="open">
    <e-icon icon="search" />
    <span class="global-search-text">搜索</span>
    <span class="global-search-shortcut">
      <kbd>{{ shortcutDisplay }}</kbd>
    </span>
    <el-dialog
      v-model="visible"
      append-to-body
      :show-close="false"
      style="padding: 24px 24px 20px"
      width="600"
      @close="onClosed"
      @opened="onOpened"
    >
      <template #header>
        <e-input
          ref="keywordInputRef"
          v-model="keyword"
          clearable
          placeholder="搜索菜单名称或路径"
          prefix-icon="search"
          @input="onInput"
        />
      </template>
      <template #footer>
        <div class="global-search-dialog-footer">
          <span>
            <e-icon icon="enter" />
            选择
          </span>
          <span>
            <e-icon icon="arrow-U" />
            <e-icon icon="arrow-D" />
            切换
          </span>
          <span>
            <kbd>ESC</kbd>
            关闭
          </span>
        </div>
      </template>
      <el-scrollbar v-loading="searching" :height="250">
        <el-empty v-if="searchResults.length === 0" style="padding: 0">
          <template v-if="keyword" #description>
            <span>没有搜索结果</span>
            <span style="font-weight: 600">"{{ keyword }}"</span>
          </template>
          <template v-else #description>
            <span>没有搜索历史</span>
          </template>
        </el-empty>
        <template v-else>
          <div v-if="!keyword && searchHistory.length > 0" style="margin-bottom: 8px">搜索历史</div>
          <ul class="menu-list">
            <li
              v-for="(item, index) in searchResults"
              :key="index"
              :class="{ 'is-active': index === activeIndex }"
              :data-index="index"
              @click="handlePush(item)"
              @mouseenter="handleMouseenter"
            >
              <e-icon v-if="item.icon" class="menu-item-icon" :icon="item.icon" />
              <div class="menu-item-content">
                <span class="menu-item-label">{{ item.label }}</span>
                <span class="menu-item-path">{{ item.path }}</span>
              </div>
              <e-icon class="menu-item-close" icon="wrong" @click.stop="removeItem(index)" />
            </li>
          </ul>
        </template>
      </el-scrollbar>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.global-search {
  display: flex;
  gap: 8px;
  align-items: center;
  height: 28px;
  padding: 2px 8px;
  cursor: pointer;
  background: hsl(0deg 0% 68% / 13%);
  border: 1px dashed hsl(0deg 0% 68% / 14%);
  border-radius: 1rem;
  transition: color 0.3s;

  .global-search-text {
    font-size: 12px;
  }

  .global-search-shortcut {
    margin-right: 2px;
    font-size: 12px;
    opacity: 0.7;

    kbd {
      font-size: 14px;
    }
  }

  &:hover {
    color: var(--el-text-color-primary);
  }
}

.menu-list {
  list-style: none;

  li {
    display: flex;
    gap: 10px;
    align-items: center;
    padding: 10px;
    cursor: pointer;
    border-radius: 8px;
    transition: 0.3s;

    &.is-active {
      color: var(--el-color-primary);
      background: var(--el-color-primary-light-9);
    }

    .menu-item-icon {
      padding: 10px;
      font-size: 40px;
      color: white;
      background: var(--el-color-primary);
      border-radius: 6px;
    }

    .menu-item-content {
      display: flex;
      flex-direction: column;
      gap: 3px;

      .menu-item-label {
        font-weight: 500;
      }

      .menu-item-path {
        font-size: 12px;
        opacity: 0.7;
      }
    }

    .menu-item-close {
      box-sizing: content-box;
      padding: 8px;
      margin-left: auto;
      transition: 0.3s;

      &:hover {
        color: var(--el-color-primary-dark-2);
        transform: scale(1.1);
      }
    }
  }
}

.global-search-dialog-footer {
  display: flex;
  gap: 12px;
  padding: 8px 8px 0;
  font-size: 13px;
  color: var(--el-text-color-placeholder);
  border-top: 1px solid var(--el-border-color-lighter);
}
</style>
