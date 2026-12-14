import { withInstall, type SFCWithInstall } from '../../utils'
import Card from './src/index.vue'

export * from './src'

export const ECard: SFCWithInstall<typeof Card> = withInstall(Card)
