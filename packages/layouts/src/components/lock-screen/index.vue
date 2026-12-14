<script setup lang="ts">
import type { Awaitable } from '@easy/types'
import { EInput, EIcon, EButton, EModal } from '@easy/ui'
import { ElDialog, ElForm, ElFormItem, ElAvatar } from '@easy/ui/element-plus'
import { reactive, computed, useTemplateRef, onUnmounted } from 'vue'

const showLockScreen = defineModel<boolean>()

const props = withDefaults(
  defineProps<{
    username: string
    avatar?: string
    isLocked: boolean
    lockScreen: (password: string) => Awaitable<void>
    unlockScreen: (password: string) => Awaitable<void>
  }>(),
  {},
)

const emit = defineEmits<{
  returnLogin: []
}>()

const unlockInputRef = useTemplateRef('unlockInputRef')
const lockFormRef = useTemplateRef('lockFormRef')
const unlockFormRef = useTemplateRef('unlockFormRef')
const lockForm = reactive({ password: '' })
const unlockForm = reactive({ password: '' })

const rules = computed(() => ({
  password: [{ required: true, trigger: 'blur', message: '请输入锁屏密码' }],
}))

onUnmounted(() => {
  reset()
})

function reset() {
  lockForm.password = ''
  unlockForm.password = ''
  showLockScreen.value = false
}

async function handleLockScreen() {
  await lockFormRef.value?.validate()
  await props.lockScreen(lockForm.password)
  reset()
}

async function handleUnlockScreen() {
  try {
    await unlockFormRef.value?.validate()
    await props.unlockScreen(unlockForm.password)
    reset()
  } catch (error) {
    handleUnlockError(error)
  }
}

function handleUnlockError(error: any) {
  // 触发抖动动画
  const unlockInputEle = unlockInputRef.value?.$el
  if (unlockInputEle) {
    unlockInputEle.classList.add('shake-animation')
    setTimeout(() => {
      unlockInputEle.classList.remove('shake-animation')
    }, 300)
  }
  EModal.message.error(error?.message || '解锁失败')
}
</script>

<template>
  <el-dialog v-model="showLockScreen" title="锁定屏幕" width="400">
    <el-form ref="lockFormRef" class="lock-form" :model="lockForm" :rules="rules">
      <el-avatar alt="avatar" :size="64" :src="avatar">
        <e-icon icon="user" />
      </el-avatar>
      <el-form-item prop="password">
        <e-input
          v-model.trim="lockForm.password"
          autocomplete="new-password"
          placeholder="请输入锁屏密码"
          prefix-icon="lock"
          show-password
          type="password"
          @keydown.enter="handleLockScreen"
        />
      </el-form-item>
      <e-button t="锁定" type="primary" @click="handleLockScreen" />
    </el-form>
  </el-dialog>
  <teleport v-if="isLocked" to="body">
    <div class="unlock-screen">
      <el-form ref="unlockFormRef" class="unlock-form" :model="unlockForm" :rules="rules">
        <el-avatar alt="avatar" :size="64" :src="avatar">
          <e-icon icon="user" />
        </el-avatar>
        <div class="username">{{ username }}</div>
        <el-form-item prop="password">
          <e-input
            ref="unlockInputRef"
            v-model.trim="unlockForm.password"
            autocomplete="new-password"
            placeholder="请输入锁屏密码"
            prefix-icon="lock"
            show-password
            type="password"
            @keydown.enter="handleUnlockScreen"
          />
        </el-form-item>
        <e-button class="unlock-button" t="解锁" type="primary" @click="handleUnlockScreen" />
        <e-button no-margin t="返回登录" text @click="emit('returnLogin')" />
      </el-form>
    </div>
  </teleport>
</template>

<style lang="scss" scoped>
.lock-form {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 10px;

  .el-avatar {
    font-size: 24px;
  }

  .el-form-item {
    width: 100%;
    margin-top: 30px;
  }

  .e-button {
    width: 100%;
  }
}

.unlock-screen {
  position: fixed;
  inset: 0;
  z-index: 2001;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--el-bg-color-page);

  .unlock-form {
    z-index: 1;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 320px;

    .el-avatar {
      margin-top: 20px;
      font-size: 24px;
    }

    .username {
      margin-top: 12px;
      margin-bottom: 16px;
    }

    .el-form-item,
    .e-button {
      width: 100%;
    }

    .unlock-button {
      margin-bottom: 16px;
    }
  }
}

.shake-animation {
  animation: shake 0.5s ease-in-out;
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translateX(-10px);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translateX(10px);
  }
}
</style>
