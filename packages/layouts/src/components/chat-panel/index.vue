<script setup lang="ts">
import { EButton, EIcon } from '@easy/ui'
import { ElDrawer, ElInput, ElAvatar, ElScrollbar } from '@easy/ui/element-plus'
import { ref, nextTick, watch } from 'vue'

const visible = defineModel<boolean>()

interface Message {
  id: number
  sender: string
  content: string
  time: string
  isMe: boolean
  avatar: string
}

const props = withDefaults(
  defineProps<{
    title?: string
    messages?: Message[]
  }>(),
  {
    title: '聊天助手',
    messages: () => [
      {
        id: 1,
        sender: '用户',
        content: '你好',
        time: '2023-08-01 12:00:00',
        isMe: true,
        avatar: '',
      },
      {
        id: 2,
        sender: '助手',
        content: '你好，有什么我可以帮助你的吗？',
        time: '2023-08-01 12:00:00',
        isMe: false,
        avatar: '',
      },
      {
        id: 3,
        sender: '用户',
        content: '我想知道 HSOJ 是一个什么样的平台',
        time: '2023-08-01 12:00:00',
        isMe: true,
        avatar: '',
      },
      {
        id: 4,
        sender: '助手',
        content: 'HSOJ 是一个基于 Vue3 + Element Plus 的在线 judge 糩家，用于在线 judge 算法题。',
        time: '2023-08-01 12:00:00',
        isMe: false,
        avatar: '',
      },
      {
        id: 5,
        sender: '用户',
        content: '我想知道 HSOJ 有哪些功能',
        time: '2023-08-01 12:00:00',
        isMe: true,
        avatar: '',
      },
      {
        id: 6,
        sender: '助手',
        content:
          'HSOJ 有哪些功能，包括但不限于：1. 在线 judge 算法题 2. 提交代码 3. 查看代码 4. 讨论算法题 5. 上传算法题',
        time: '2023-08-01 12:00:00',
        isMe: false,
        avatar: '',
      },
    ],
  },
)

const emit = defineEmits<{
  sendMessage: [message: string]
}>()

const messageText = ref('')

watch(visible, (v) => {
  if (v) {
    scrollToBottom()
  }
})

function sendMessage() {
  scrollToBottom()
}

async function scrollToBottom() {
  emit('sendMessage', messageText.value)
  messageText.value = ''
  await nextTick()
}
</script>

<template>
  <el-drawer
    v-model="visible"
    class="chat-drawer"
    :modal="false"
    modal-penetrable
    size="480px"
    :with-header="false"
  >
    <div class="chat-drawer-header">
      <div class="chat-drawer-title">{{ title }}</div>
      <div class="chat-drawer-extra">
        <e-icon icon="setting" />
        <e-icon icon="fullscreen" />
        <e-icon icon="wrong" @click="visible = false" />
      </div>
    </div>
    <el-scrollbar>
      <template v-for="(message, index) in messages" :key="index">
        <div class="chat-message-item" :class="{ 'is-me': message.isMe }">
          <el-avatar :size="32" :src="message.avatar" />
          <div class="chat-message-content">
            <div class="chat-message-info" :class="{ 'is-me': message.isMe }">
              <span>{{ message.sender }}</span>
              <span class="chat-message-time">{{ message.time }}</span>
            </div>
            <div class="chat-message-bubble" :class="{ 'is-me': message.isMe }">
              {{ message.content }}
            </div>
            <div class="chat-message-actions">
              <e-icon icon="copy" />
              <e-icon icon="refresh" />
              <e-icon icon="delete" />
              <e-icon icon="more" />
            </div>
          </div>
        </div>
      </template>
    </el-scrollbar>
    <div class="chat-drawer-input">
      <el-input
        v-model="messageText"
        placeholder="输入你的问题，Enter 发送，Shift + Enter 换行"
        :rows="4"
        type="textarea"
        @keyup.enter="sendMessage"
      />
      <div class="chat-drawer-input-btns">
        <div>
          <span style="font-size: 13px; color: var(--el-text-color-placeholder)">
            Enter 发送，Shift + Enter 换行
          </span>
        </div>
        <div>
          <e-button t="发送" type="primary" @click="sendMessage" />
        </div>
      </div>
    </div>
  </el-drawer>
</template>

<style lang="scss">
.el-drawer.chat-drawer {
  top: 24px !important;
  right: 24px !important;
  bottom: 24px !important;
  height: calc(100vh - 48px) !important;
  overflow: hidden;
  border-radius: 8px;
  box-shadow:
    0 0 24px #0f172a1f,
    0 0 8px #0f172a14 !important;

  .el-drawer__body {
    display: flex;
    flex-direction: column;
    padding: 0;
  }

  .chat-drawer-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid var(--el-border-color-light);

    .chat-drawer-title {
      font-size: 16px;
      font-weight: 600;
      color: var(--el-text-color-primary);
    }

    .chat-drawer-extra {
      .e-icon {
        box-sizing: content-box;
        padding: 8px;
        font-size: 16px;
        color: var(--el-text-color-secondary);
        cursor: pointer;
        border-radius: 6px;
        transition: all 0.28s;

        &:hover {
          color: var(--el-text-color-regular);
          background: hsl(240deg 10% 50% / 10%);
        }
      }
    }
  }

  .el-scrollbar {
    .el-scrollbar__view {
      padding: 20px;
    }
  }

  .chat-message-item {
    display: flex;
    gap: 8px;
    margin-bottom: 20px;

    &.is-me {
      flex-direction: row-reverse;

      .chat-message-content {
        align-items: flex-end;
      }
    }

    .el-avatar {
      flex-shrink: 0;
    }

    .chat-message-content {
      display: flex;
      flex-direction: column;
      max-width: 78%;

      .chat-message-info {
        display: flex;
        gap: 8px;
        margin-bottom: 4px;
        font-size: 12px;
        color: var(--el-text-color-primary);

        &.is-me {
          flex-direction: row-reverse;
        }

        .chat-message-time {
          color: var(--el-text-color-secondary);
        }
      }

      .chat-message-bubble {
        padding: 8px 16px;
        font-size: 14px;
        color: var(--el-text-color-primary);
        background: hsl(240deg 10% 50% / 4%);
        border: 1px solid var(--el-border-color-light);
        border-radius: 0 8px 8px;
        box-shadow: 0 2px 6px #0f172a0a;

        &.is-me {
          color: white;
          background: linear-gradient(
            135deg,
            var(--el-color-primary),
            color-mix(in srgb, var(--el-color-primary) 78%, white)
          );
          border: none;
          border-radius: 8px 0 8px 8px;
          box-shadow: none;
        }
      }

      .chat-message-actions {
        display: flex;
        margin-top: 8px;

        .e-icon {
          box-sizing: content-box;
          padding: 6px;
          font-size: 15px;
          color: var(--el-text-color-secondary);
          cursor: pointer;
          border-radius: 4px;
          transition: all 0.28s;

          &:hover {
            color: var(--el-text-color-regular);
            background: hsl(240deg 10% 50% / 10%);
          }
        }
      }
    }
  }

  .chat-drawer-input {
    padding: 16px;
    border-top: 1px solid var(--el-border-color-light);

    .chat-drawer-input-btns {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 12px;
    }
  }
}
</style>
