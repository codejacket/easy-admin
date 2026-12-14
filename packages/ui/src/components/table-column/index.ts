import { withInstall, type SFCWithInstall } from '../../utils'
import TableColumn from './src/index.vue'

export * from './src'

export const ETableColumn: SFCWithInstall<typeof TableColumn> = withInstall(TableColumn)
