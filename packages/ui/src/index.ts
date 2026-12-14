import type { Plugin } from 'vue'

import components from './components'
import plugins from './plugins'
import { makeInstaller } from './utils'

export default makeInstaller([...components, ...plugins]) satisfies Plugin
export * from './components'
export * from './plugins'
