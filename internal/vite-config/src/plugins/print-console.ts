import { chalk } from '@easy/node-utils'
import type { Plugin } from 'vite'

import { unwrap } from '../utils'

type Chalk = typeof chalk

type PrintText = string | ((chalk: Chalk) => string)

type PluginPrintConsoleOptions = {
  before?: PrintText
  after?: PrintText
} | PrintText

export default function (options: PluginPrintConsoleOptions): Plugin {
  return {
    configureServer(server) {
      const _printUrls = server.printUrls
      server.printUrls = () => {
        switch (typeof options) {
          case 'string':
          case 'function':
            _printUrls()
            console.log(unwrap(options, chalk))
            break
          case 'object':
            if (options.before) {
              console.log(unwrap(options.before, chalk))
            }
            _printUrls()
            if (options.after) {
              console.log(unwrap(options.after, chalk))
            }
            break
        }
      }
    },
    enforce: 'pre',
    name: 'vite-plugin-print-console',
  }
}
