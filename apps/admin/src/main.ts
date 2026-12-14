import ElementPlus from '@easy/ui/element-plus'
import { createHead } from '@unhead/vue/client'
import { createApp } from 'vue'

import App from '@/App.vue'
import i18n from '@/locales'
import plugins from '@/plugins'
import router from '@/router'
import '@/assets/svg'
import '@/assets/style/index.scss'
import store from '@/store'

import '@easy/ui/styles'
import 'virtual:uno.css'

const app = createApp(App)
const head = createHead()

app.use(i18n)
app.use(plugins)
app.use(store)
app.use(router)
app.use(head)
app.use(ElementPlus)

app.mount('#app')
