import { withInstall, type SFCWithInstall } from '../../utils'
import Text from './src/index.vue'

export * from './src'

export const EText: SFCWithInstall<typeof Text> = withInstall(Text)
