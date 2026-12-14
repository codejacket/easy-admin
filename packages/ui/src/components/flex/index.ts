import { withInstall, type SFCWithInstall } from '../../utils'
import Flex from './src/index.vue'

export * from './src'

export const EFlex: SFCWithInstall<typeof Flex> = withInstall(Flex)
