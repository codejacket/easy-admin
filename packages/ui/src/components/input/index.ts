import { withInstall, type SFCWithInstall } from '../../utils'
import Input from './src/index.vue'

export * from './src'

export const EInput: SFCWithInstall<typeof Input> = withInstall(Input)
