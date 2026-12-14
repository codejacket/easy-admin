import { createRequire } from 'node:module'

import type { ComponentResolver, TypeImport } from 'unplugin-vue-components'

const COMPONENT_PREFIX = 'E'
const PACKAGE_NAME = createRequire(import.meta.url)('../package.json').name

const COMPONENT_NAMES = [
  'EButton',
  'EButtonGroup',
  'ECard',
  'ECol',
  'EColorPicker',
  'EColorPickerPanel',
  'EConfigProvider',
  'EDialog',
  'EDrawer',
  'EDropdown',
  'EDropdownPanel',
  'EField',
  'EFlex',
  'EForm',
  'EFormItem',
  'EIcon',
  'EInput',
  'EMenu',
  'ENoticeBar',
  'EQuote',
  'EScope',
  'ERenderer',
  'ERow',
  'ETabPane',
  'ETable',
  'ETableColumn',
  'ETabs',
  'ETag',
  'EText',
  'EVideo',
  'EVideoViewer',
] as const

export function EasyComponentResolver(): ComponentResolver {
  const names = new Set<string>(COMPONENT_NAMES)
  return {
    type: 'component',
    resolve(name: string) {
      if (name.startsWith(COMPONENT_PREFIX) && names.has(name)) {
        return {
          name,
          from: PACKAGE_NAME,
        }
      }
    },
  }
}

export const EasyComponentType: TypeImport = {
  from: PACKAGE_NAME,
  names: [...COMPONENT_NAMES],
}

const PLUGIN_NAMES = ['EModal']

export function EasyPluginResolver() {
  return {
    [PACKAGE_NAME]: [...PLUGIN_NAMES]
  }
}
