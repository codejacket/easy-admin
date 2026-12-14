import { createPinia } from 'pinia'
import persistedstate from 'pinia-plugin-persistedstate'

import createResetPlugin from './plugins/reset-plugin'

const pinia = createPinia()

pinia.use(persistedstate)
pinia.use(createResetPlugin())

export default pinia
