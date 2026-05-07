<script name="IconPicker" setup>
import { useIconify } from '@/hooks'
import { chunk } from 'lodash-es'

const modelValue = defineModel()
const props = defineProps({
  wrapOptions: {
    type: Object,
    default: () => ({
      width: 440,
      height: 268,
      gap: 8,
      cols: 10,
    }),
  },
  prefixOptions: {
    type: Array,
    default: () => [
      {
        value: 'icons',
        label: 'Icons',
      },
      {
        value: 'ep',
        label: 'Element Plus',
      },
      {
        value: 'ant-design',
        label: 'Ant Design',
      },
      {
        value: 'icon-park-outline',
        label: 'Icon Park Outline',
      },
      {
        value: 'uil',
        label: 'UnoCSS',
      },
      {
        value: 'line-md',
        label: 'Material Line Icons',
      },
    ],
  },
})

const scrollRef = useTemplateRef('scrollRef')

const popperStyle = computed(() => {
  return {
    width: `${props.wrapOptions.width + 40}px`,
    height: `${props.wrapOptions.height + 72}px`,
  }
})

const iconSize = computed(() => {
  // prettier-ignore
  return (props.wrapOptions.width + props.wrapOptions.gap) / props.wrapOptions.cols - props.wrapOptions.gap
})

const rowStyle = computed(() => {
  return {
    height: `${iconSize.value + props.wrapOptions.gap}px`,
    gap: `${props.wrapOptions.gap}px`,
  }
})

const { searchIcons, query, loading, resetQuery } = useIconify()
const icons = computed(() => chunk(searchIcons.value, props.wrapOptions.cols))

function pickIcon(icon) {
  modelValue.value = icon
}
</script>

<template>
  <el-popover
    :hide-after="0"
    popper-class="icon-picker-popover"
    :popper-style="popperStyle"
    trigger="click"
    @show="resetQuery"
  >
    <template #reference>
      <el-input v-bind="$attrs" :model-value="modelValue" placeholder="Please Select Icon" readonly>
        <template v-if="modelValue" #prefix>
          <e-icon :icon="modelValue" color="var(--el-text-color-regular)" />
        </template>
      </el-input>
    </template>
    <div class="w-full h-full box-border flex flex-col">
      <el-input v-model="query.search" placeholder="请输入图标名称" clearable>
        <template #suffix>
          <e-icon icon="search" />
        </template>
        <template #append>
          <el-select
            style="width: 120px"
            v-model="query.prefix"
            :teleported="false"
            placeholder="请选择图标集合"
          >
            <el-option
              v-for="{ value, label } in prefixOptions"
              :key="value"
              :value="value"
              :label="label"
            />
          </el-select>
        </template>
      </el-input>
      <el-scrollbar v-loading="loading" ref="scrollRef">
        <div
          class="flex overflow-hidden"
          :style="rowStyle"
          v-for="(item, index) in icons"
          :key="index"
        >
          <div
            :class="['icon-item', { 'active': modelValue === icon }]"
            :style="{ width: `${iconSize}px`, height: `${iconSize}px` }"
            v-for="icon in item"
            :title="icon"
            @click="pickIcon(icon)"
          >
            <e-icon :icon="icon" />
          </div>
        </div>
      </el-scrollbar>
    </div>
  </el-popover>
</template>

<style lang="scss">
.icon-picker-popover {
  padding: 10px !important;

  .el-input {
    padding: 10px;

    .el-input__wrapper {
      background: transparent;
    }

    svg {
      color: var(--el-border-color-hover);
    }
  }

  .icon-item {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--el-text-color-secondary);
    cursor: pointer;
    border: 1px solid var(--el-border-color);
    border-radius: 2px;
    transition: var(--el-transition-box-shadow);

    svg {
      width: 75%;
      height: 75%;
    }

    &:hover {
      background: var(--el-color-primary-light-9);
      border-color: var(--el-color-primary);
      box-shadow: 0 0 3px var(--el-color-primary-light-5);

      svg {
        color: var(--el-color-primary);
      }
    }

    &.active {
      background: var(--el-color-primary-light-9);
      border-color: var(--el-color-primary);

      svg {
        color: var(--el-color-primary);
      }
    }
  }

  .el-scrollbar {
    padding: 0 10px;

    .el-scrollbar__bar.is-vertical {
      width: 4px;

      .el-scrollbar__thumb {
        opacity: 0.3;
      }
    }
  }
}
</style>
