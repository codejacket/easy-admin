import App from '@/App.vue'
import directive from '@/directive'
import i18n from '@/locales'
import plugins from '@/plugins'
import router from '@/router'
import store from '@/store'
import { createHead } from '@unhead/vue/client'
import { createApp } from 'vue'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'

import '@/assets/style/index.scss'
import '@/assets/svg/index.js'
import 'virtual:uno.css'

import EButton from '@/components/e-button'
import EButtonGroup from '@/components/e-button-group'
import ECol from '@/components/e-col'
import EColorPicker from '@/components/e-color-picker'
import EContextMenu from '@/components/e-context-menu'
import EDialog from '@/components/e-dialog'
import EDrawer from '@/components/e-drawer'
import EFlex from '@/components/e-flex'
import EForm from '@/components/e-form'
import EFormItem from '@/components/e-form-item'
import EIcon from '@/components/e-icon'
import EPagination from '@/components/e-pagination'
import ERenderSlot from '@/components/e-render-slot'
import ERenderer from '@/components/e-renderer'
import ERow from '@/components/e-row'
import ETable from '@/components/e-table'
import ETableColumn from '@/components/e-table-column'
import QueryForm from '@/components/query-form'
import TablePage from '@/components/table-page'
import TableToolbar from '@/components/table-toolbar'

const app = createApp(App)
const head = createHead()

app.use(directive)
app.use(i18n)
app.use(plugins)
app.use(router)
app.use(store)
app.use(head)
app.use(ElementPlus)

app.component(EButton.name || 'EButton', EButton)
app.component(EButtonGroup.name || 'EButtonGroup', EButtonGroup)
app.component(ECol.name || 'ECol', ECol)
app.component(EColorPicker.name || 'EColorPicker', EColorPicker)
app.component(EContextMenu.name || 'EContextMenu', EContextMenu)
app.component(EDialog.name || 'EDialog', EDialog)
app.component(EDrawer.name || 'EDrawer', EDrawer)
app.component(EFlex.name || 'EFlex', EFlex)
app.component(EForm.name || 'EForm', EForm)
app.component(EFormItem.name || 'EFormItem', EFormItem)
app.component(EIcon.name || 'EIcon', EIcon)
app.component(EPagination.name || 'EPagination', EPagination)
app.component(ERenderSlot.name || 'ERenderSlot', ERenderSlot)
app.component(ERenderer.name || 'ERenderer', ERenderer)
app.component(ERow.name || 'ERow', ERow)
app.component(ETable.name || 'ETable', ETable)
app.component(ETableColumn.name || 'ETableColumn', ETableColumn)
app.component(QueryForm.name || 'QueryForm', QueryForm)
app.component(TableToolbar.name || 'TableToolbar', TableToolbar)
app.component(TablePage.name || 'TablePage', TablePage)

app.mount('#app')
