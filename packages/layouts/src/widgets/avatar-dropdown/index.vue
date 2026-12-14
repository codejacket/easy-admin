<script setup lang="ts">
import { EIcon } from '@easy/ui'
import { ElAvatar, ElDropdown, ElDropdownItem, ElDropdownMenu } from '@easy/ui/element-plus'
import { useRouter } from 'vue-router'

import type { AvatarDropdownProps, DropdownOption } from './index'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<AvatarDropdownProps>(), {
  showArrow: true,
})

const router = useRouter()

function handleClick(e: MouseEvent | TouchEvent, option: DropdownOption) {
  if (option?.onClick) {
    option.onClick(e, option)
  } else if (option?.to) {
    router.push(option.to)
  }
}
</script>

<template>
  <el-dropdown teleported trigger="click">
    <slot>
      <div class="avatar-dropdown-wrapper">
        <el-avatar
          alt="avatar"
          class="box-border w-28px h-28px rounded-full"
          :size="28"
          :src="avatar"
          v-bind="$attrs"
        >
          <e-icon icon="user" />
        </el-avatar>
        <template v-if="label">
          <span class="avatar-dropdown-label">{{ label }}</span>
          <e-icon v-if="showArrow" class="avatar-dropdown-arrow-icon" icon="D" />
        </template>
      </div>
    </slot>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item
          v-for="(option, index) in options"
          :key="index"
          @click="handleClick($event, option)"
        >
          <e-icon v-if="option.icon" :icon="option.icon" style="margin-right: 5px" />
          <span>{{ option.label }}</span>
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<style lang="scss" scoped>
.avatar-dropdown-wrapper {
  display: flex;
  align-items: center;
  cursor: pointer;

  .el-avatar {
    box-sizing: border-box;
    margin-right: 5px;
    border-radius: 50%;
    transition: all 0.1s cubic-bezier(0.645, 0.045, 0.355, 1);
  }

  .avatar-dropdown-label {
    max-width: 100px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  svg.avatar-dropdown-arrow-icon {
    transition: var(--el-transition-duration);
  }

  &:hover {
    .el-avatar {
      box-shadow: 0 0 0 3px rgb(168 168 168 / 18%);
    }

    svg.avatar-dropdown-arrow-icon {
      color: var(--el-color-primary);
    }

    svg.avatar-dropdown-arrow-icon {
      color: var(--el-color-primary);
    }
  }

  &[aria-expanded='true'] {
    svg.avatar-dropdown-arrow-icon {
      transform: rotate(180deg);
    }
  }
}
</style>
