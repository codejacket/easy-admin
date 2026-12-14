import { withInstall, type SFCWithInstall } from '../../utils'
import Quote from './src/index.vue'

export * from './src'

export const EQuote: SFCWithInstall<typeof Quote> = withInstall(Quote)
