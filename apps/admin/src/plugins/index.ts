import type { App, Plugin } from 'vue'

const modules = import.meta.glob<{ default: Plugin }>('./modules/*.ts', { eager: true })

const plugins: Plugin = {
  install(app: App) {
    Object.values(modules).forEach((module) => {
      app.use(module.default)
    })
  }
}

export default plugins
