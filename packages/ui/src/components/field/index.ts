import { withInstall, type SFCWithInstall } from '../../utils'
import Field from './src/index.vue'

export * from './src'

export const EField: SFCWithInstall<typeof Field> = withInstall(Field)
