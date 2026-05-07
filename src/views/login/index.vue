<script name="Login" setup>
import { getCaptcha, verifyCaptcha } from '@/api/login'
import Captcha from '@/components/captcha'
import Copyright from '@/components/copyright'
import LangSelect from '@/layout/components/navbar/toolbar/lang-select'
import ModeSwitch from '@/layout/components/navbar/toolbar/mode-switch'
import { decrypt, encrypt } from '@/utils/jsencrypt'
import { useUserStore } from '@store/user'
import cookies from 'js-cookie'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const loginForm = useTemplateRef('loginForm')
const captchaRef = useTemplateRef('captchaRef')

const loading = ref(false)
const form = reactive({
  username: cookies.get('username') || '',
  password: decrypt(cookies.get('password')) || '',
  rememberMe: Boolean(cookies.get('rememberMe')),
})

const rules = computed(() => {
  return {
    username: [{ required: true, trigger: 'blur', message: t('rules.account') }],
    password: [{ required: true, trigger: 'blur', message: t('rules.password') }],
  }
})

let isFirstCaptcha = true
const firstCaptchaData = ref(null)
getCaptcha().then(data => (firstCaptchaData.value = data))

async function getData() {
  if (isFirstCaptcha) {
    isFirstCaptcha = false
    return firstCaptchaData.value
  } else {
    return await getCaptcha()
  }
}

async function validate() {
  try {
    if (firstCaptchaData.value.type) {
      await loginForm.value.validate()
      captchaRef.value?.test?.()
    } else {
      await handleLogin()
    }
  } catch {}
}

async function handleLogin() {
  if (form.rememberMe) {
    cookies.set('username', form.username, { expires: 30 })
    cookies.set('password', encrypt(form.password), { expires: 30 })
    cookies.set('rememberMe', form.rememberMe, { expires: 30 })
  } else {
    cookies.remove('username')
    cookies.remove('password')
    cookies.remove('rememberMe')
  }
  try {
    loading.value = true
    await userStore.login(form)
    loading.value = false
    router.push({ path: route.query?.redirect || '/' })
  } catch {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <el-form class="login-form" :model="form" :rules="rules" ref="loginForm">
      <el-form-item prop="username">
        <el-input
          v-model.trim="form.username"
          :placeholder="t('account')"
          type="text"
          auto-complete="off"
        >
          <template #prefix>
            <e-icon icon="user" />
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="password">
        <el-input
          v-model.trim="form.password"
          :placeholder="t('password')"
          show-password
          type="password"
          auto-complete="off"
          @keyup.enter="validate"
        >
          <template #prefix>
            <e-icon icon="lock" />
          </template>
        </el-input>
      </el-form-item>
      <el-form-item v-if="firstCaptchaData?.type">
        <Captcha
          :get-data="getData"
          :verify="verifyCaptcha"
          :type="firstCaptchaData?.type"
          ref="captchaRef"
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
        class="w-100%"
        :loading="loading"
        :t="t(loading ? 'logging' : 'login')"
        type="primary"
        auto-insert-space
        @click.native.prevent="validate"
      />
    </el-form>
    <div class="login-tools">
      <ModeSwitch />
      <LangSelect />
    </div>
    <Copyright class="copyright" />
  </div>
</template>

<i18n src="./locales/en.json" locale="en" />
<i18n src="./locales/zh-CN.json" locale="zh-CN" />

<style lang="scss" scoped>
.login-page {
  width: 100vw;
  height: 100vh;
  background:
    radial-gradient(
      65% 52% at 50% 50%,
      hsl(var(--el-color-primary-h) 84% 58% / 40%) 0,
      hsl(calc(var(--el-color-primary-h) - 10) 80% 50% / 30%) 50%,
      hsl(var(--el-color-primary-h) 10% 4% / 0)
    ),
    radial-gradient(
      70% 40% at 20% 20%,
      hsl(var(--el-color-primary-h) 75% 65% / 25%) 0,
      hsl(calc(var(--el-color-primary-h) + 20) 70% 60% / 18%) 40%,
      transparent 75%
    ),
    radial-gradient(
      80% 60% at 80% 80%,
      hsl(calc(var(--el-color-primary-h) - 15) 60% 35% / 22%) 0,
      hsl(calc(var(--el-color-primary-h) - 5) 55% 30% / 15%) 50%,
      transparent 85%
    );
}

.login-form {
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
    width: 400px;
  }

  @include respond-to('desktop') {
    width: 450px;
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

.copyright {
  position: absolute;
  bottom: 16px;
  left: 50%;
  color: #999;
  transform: translateX(-50%);
}
</style>
