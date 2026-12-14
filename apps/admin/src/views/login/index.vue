<script setup lang="ts">
import { CaptchaPick } from '@easy/components'
import { LangSelect, ModeSwitch } from '@easy/layouts'
import { useSettingsStore } from '@store/settings'
import { useUserStore } from '@store/user'
import cookies from 'js-cookie'
import { useI18n } from 'vue-i18n'

import { getCaptcha, verifyCaptcha } from '@/api'
import { encrypt } from '@/utils'

const router = useRouter()
const route = useRoute()
const { t } = useI18n()
const { settings, light } = storeToRefs(useSettingsStore())
const userStore = useUserStore()

const loginForm = useTemplateRef('loginForm')
const captchaRef = useTemplateRef('captchaRef')

const loading = ref(false)

const form = reactive({
  username: 'root',
  password: '123456',
  rememberMe: true,
})

const rules = computed(() => {
  return {
    username: [{ required: true, trigger: 'blur', message: t('rules.account') }],
    password: [{ required: true, trigger: 'blur', message: t('rules.password') }],
  }
})

const captchaType = ref('pick')
const hasCaptcha = computed(() => captchaType.value && captchaType.value !== 'none')

async function validate() {
  try {
    if (hasCaptcha.value) {
      await loginForm.value?.validate()
      captchaRef.value?.test?.()
    } else {
      await handleLogin()
    }
  } catch {}
}

async function handleLogin() {
  if (form.rememberMe) {
    cookies.set('username', form.username, { expires: 30 })
    cookies.set('password', encrypt(form.password) || '', { expires: 30 })
    cookies.set('rememberMe', form.rememberMe.toString(), { expires: 30 })
  } else {
    cookies.remove('username')
    cookies.remove('password')
    cookies.remove('rememberMe')
  }
  try {
    loading.value = true
    await userStore.login(form)
    loading.value = false
    router.push({ path: (route.query?.redirect as string) || '/' })
  } catch {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-form-container">
      <el-form ref="loginForm" :model="form" :rules="rules">
        <el-form-item prop="username">
          <e-input
            v-model.trim="form.username"
            auto-complete="off"
            :placeholder="t('account')"
            prefix-icon="user"
            type="text"
          />
        </el-form-item>
        <el-form-item prop="password">
          <e-input
            v-model.trim="form.password"
            auto-complete="off"
            :placeholder="t('password')"
            prefix-icon="lock"
            show-password
            type="password"
            @keyup.enter="validate"
          />
        </el-form-item>
        <el-form-item v-if="hasCaptcha">
          <captcha-pick
            ref="captchaRef"
            :get-data="getCaptcha"
            :verify="verifyCaptcha"
            @success="handleLogin"
          />
        </el-form-item>
        <div class="mb-20px flex justify-between items-center">
          <el-checkbox v-model="form.rememberMe">
            {{ t('remember') }}
          </el-checkbox>
          <router-link class="el-link el-link--info is-underline" to="/register">
            {{ t('register') }}
          </router-link>
        </div>
        <e-button
          class="w-full"
          :loading="loading"
          :t="t(loading ? 'logging' : 'login')"
          type="primary"
          @click.native.prevent="validate"
        />
      </el-form>
    </div>
    <div class="login-tools">
      <mode-switch v-model="light" />
      <lang-select v-model="settings.system.language" :options="{}" />
    </div>
  </div>
</template>

<i18n src="./locales/en.json" locale="en" lang="json" />
<i18n src="./locales/zh-CN.json" locale="zh-CN" lang="json" />

<style lang="scss" scoped>
.login-page {
  width: 100vw;
  height: 100vh;
  background:
    radial-gradient(
      65% 52% at 50% 50%,
      hsl(var(--el-color-primary-h) 84% 58% / 40%) 0,
      hsl(calc(var(--el-color-primary-h) - 10) 80% 50% / 30%) 50%,
      hsl(var(--el-color-primary-h) 10% 4% / 0%)
    ),
    radial-gradient(
      70% 40% at 20% 20%,
      hsl(var(--el-color-primary-h) 75% 65% / 25%) 0,
      hsl(calc(var(--el-color-primary-h) + 20) 70% 60% / 18%) 40%,
      transparent 75%
    ),
    radial-gradient(
      80% 60% at 80% 80%,
      hsl(calc(var(--el-color-primary-h) - 25) 60% 35% / 22%) 0,
      hsl(calc(var(--el-color-primary-h) - 5) 55% 30% / 15%) 50%,
      transparent 85%
    );
}

.login-form-container {
  position: absolute;
  top: 50%;
  left: 50%;
  box-sizing: border-box;
  height: auto;
  padding: 30px;
  cursor: default;
  background: var(--el-bg-color);
  border-radius: 6px;
  box-shadow: var(--el-box-shadow-light);
  transform: translate(-50%, -50%);

  @include respond-to('phone') {
    width: 90%;
  }

  @include respond-to('pad') {
    width: 360px;
  }

  @include respond-to('desktop') {
    width: 400px;
  }
}

.login-tools {
  position: absolute;
  top: 30px;
  right: 30px;
  display: flex;
  gap: 16px;
  align-items: center;
  font-size: 18px;
  color: var(--el-text-color-regular);
}
</style>
