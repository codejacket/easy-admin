import { withInstall, type SFCWithInstall } from '../../utils'
import Renderer from './src/index.vue'

export * from './src'

export const ERenderer: SFCWithInstall<typeof Renderer> = withInstall(Renderer)
