export * from './button'
export * from './button-group'
export * from './card'
export * from './col'
export * from './color-picker'
export * from './color-picker-panel'
export * from './config-provider'
export * from './dialog'
export * from './drawer'
export * from './dropdown'
export * from './dropdown-panel'
export * from './field'
export * from './flex'
export * from './form'
export * from './form-item'
export * from './icon'
export * from './input'
export * from './menu'
export * from './notice-bar'
export * from './quote'
export * from './renderer'
export * from './row'
export * from './scope'
export * from './tab-pane'
export * from './table'
export * from './table-column'
export * from './tabs'
export * from './tag'
export * from './text'
export * from './video'
export * from './video-viewer'

import type { Plugin } from 'vue'

import { EButton } from './button'
import { EButtonGroup } from './button-group'
import { ECard } from './card'
import { ECol } from './col'
import { EColorPicker } from './color-picker'
import { EColorPickerPanel } from './color-picker-panel'
import { EConfigProvider } from './config-provider'
import { EDialog } from './dialog'
import { EDrawer } from './drawer'
import { EDropdown } from './dropdown'
import { EDropdownPanel } from './dropdown-panel'
import { EField } from './field'
import { EFlex } from './flex'
import { EForm } from './form'
import { EFormItem } from './form-item'
import { EIcon } from './icon'
import { EInput } from './input'
import { EMenu } from './menu'
import { ENoticeBar } from './notice-bar'
import { EQuote } from './quote'
import { ERenderer } from './renderer'
import { ERow } from './row'
import { EScope } from './scope'
import { ETabPane } from './tab-pane'
import { ETable } from './table'
import { ETableColumn } from './table-column'
import { ETabs } from './tabs'
import { ETag } from './tag'
import { EText } from './text'
import { EVideo } from './video'
import { EVideoViewer } from './video-viewer'

export default [
  EButton,
  EButtonGroup,
  ECard,
  ECol,
  EColorPicker,
  EColorPickerPanel,
  EConfigProvider,
  EDialog,
  EDrawer,
  EDropdown,
  EDropdownPanel,
  EField,
  EFlex,
  EForm,
  EFormItem,
  EIcon,
  EInput,
  EMenu,
  ENoticeBar,
  EQuote,
  EScope,
  ERenderer,
  ERow,
  ETabPane,
  ETable,
  ETableColumn,
  ETabs,
  ETag,
  EText,
  EVideo,
  EVideoViewer,
] satisfies Plugin[]
