import { withInstall, type SFCWithInstall } from '../../utils'
import Button from './src/index.vue'

export * from './src'

export const EButton: SFCWithInstall<typeof Button> = withInstall(Button)
