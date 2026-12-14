<script setup lang="ts">
import { EIcon, EButton } from '@easy/ui'
import { ElBadge, ElPopover, ElTooltip, ElAvatar, ElEmpty } from '@easy/ui/element-plus'
import { useTemplateRef } from 'vue'

interface NotificationItem {
  id: number | string
  avatar: string
  title: string
  description: string
  date: string
  read?: boolean
  [key: string]: any
}

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(
  defineProps<{
    dotType?: 'primary' | 'success' | 'info' | 'warning' | 'danger'
    notifications?: NotificationItem[]
  }>(),
  {
    dotType: 'danger',
    notifications: () => [],
  },
)

const emit = defineEmits<{
  notificationClick: [notification: NotificationItem]
  markAllRead: []
  viewAll: []
  clear: []
}>()

const notificationPopoverRef = useTemplateRef<typeof ElPopover>('notificationPopoverRef')

function handleNotificationClick(notification: NotificationItem) {
  emit('notificationClick', notification)
  notificationPopoverRef.value?.hide()
}

function handleViewAll() {
  emit('viewAll')
  notificationPopoverRef.value?.hide()
}
</script>

<template>
  <el-badge :hidden="!notifications.length" is-dot :type="dotType">
    <el-popover
      ref="notificationPopoverRef"
      :popper-style="{ padding: 0 }"
      trigger="click"
      :width="320"
    >
      <template #reference>
        <e-icon class="notification-icon" icon="remind" />
      </template>
      <div class="notification-header">
        <div class="notification-header-title">
          <e-icon icon="speaker" />
          通知公告
        </div>
        <div class="notification-header-extra">
          <el-tooltip content="标记已读" :disabled="!notifications.length" placement="left">
            <e-icon icon="email-successfully" @click="emit('markAllRead')" />
          </el-tooltip>
        </div>
      </div>
      <div class="notification-body">
        <div
          v-for="(notification, index) in notifications"
          v-if="notifications.length"
          :key="index"
          class="notification-item"
          @click="handleNotificationClick(notification)"
        >
          <el-avatar :src="notification.avatar">
            <e-icon icon="comment" />
          </el-avatar>
          <div class="notification-item-content">
            <div class="notification-item-title">{{ notification.title }}</div>
            <div class="notification-item-description">{{ notification.description }}</div>
            <div class="notification-item-date">{{ notification.date }}</div>
          </div>
        </div>
        <el-empty v-else description="暂无通知" :image-size="80" />
      </div>
      <div class="notification-footer">
        <e-button @click="emit('clear')">清空</e-button>
        <e-button type="primary" @click="handleViewAll">查看所有</e-button>
      </div>
    </el-popover>
  </el-badge>
</template>

<style lang="scss" scoped>
.notification-icon {
  cursor: pointer;

  &:hover {
    animation: bell-ring 1s both;
  }
}

@keyframes bell-ring {
  0%,
  100% {
    transform-origin: top;
  }

  15% {
    transform: rotateZ(10deg);
  }

  30% {
    transform: rotateZ(-10deg);
  }

  45% {
    transform: rotateZ(5deg);
  }

  60% {
    transform: rotateZ(-5deg);
  }

  75% {
    transform: rotateZ(2deg);
  }
}

.notification-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  font-size: 16px;
  color: var(--el-text-color-primary);
  border-bottom: 1px solid rgb(128 128 128 / 10%);

  .notification-header-title {
    letter-spacing: 1px;
  }

  .notification-header-extra {
    display: flex;
    align-items: center;

    .e-icon {
      box-sizing: content-box;
      padding: 6px 8px;
      font-size: 16px;
      cursor: pointer;
      border-radius: 4px;
      transition: all 0.28s;

      &:hover {
        background: hsl(240deg 10% 50% / 8%);
      }
    }
  }
}

.notification-body {
  display: flex;
  flex-direction: column;
  min-height: 100px;
  padding: 12px;

  .notification-item {
    display: flex;
    gap: 8px;
    padding: 12px;
    cursor: pointer;
    border-bottom: 1px dashed rgb(128 128 128 / 10%);
    border-radius: 6px;

    &:last-child {
      border-bottom: none;
    }

    &:hover {
      background: hsl(240deg 10% 50% / 8%);
    }

    .el-avatar {
      flex-shrink: 0;
    }

    .notification-item-title {
      color: var(--el-text-color-primary);
    }

    .notification-item-description {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      -webkit-line-clamp: 3;
      line-clamp: 3;
      font-size: 12px;
      color: var(--el-text-color-regular);
    }

    .notification-item-date {
      font-size: 12px;
      color: var(--el-text-color-placeholder);
    }
  }
}

.notification-footer {
  display: flex;
  justify-content: space-between;
  padding: 12px 16px;
  border-top: 1px solid rgb(128 128 128 / 10%);

  .e-button {
    height: 28px;
    padding-inline: 12px;
  }
}
</style>
