import { withInstall, type SFCWithInstall } from '../../utils'
import Form from './src/index.vue'

export * from './src'

export const EForm: SFCWithInstall<typeof Form> = withInstall(Form)
