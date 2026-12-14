import * as fs from 'fs'
import * as path from 'path'

import { isDirectory } from '@easy/node-utils'
import { convertParsedSVG, parseSVGContent } from '@iconify/utils'
import type { IconifyJSON } from '@iconify/vue'

function getLocalIconSet(
  dir: string,
  currentPath: string[] = [],
  result: Record<string, unknown> = {},
) {
  for (let item of fs.readdirSync(dir)) {
    let extendedPath = currentPath.concat(item)
    let filePath = path.join(dir, item)
    if (isDirectory(filePath)) {
      getLocalIconSet(filePath, extendedPath, result)
    } else if (item.endsWith('.svg')) {
      let key = extendedPath.join(':').replace(/.svg/g, '')
      const parsed = parseSVGContent(fs.readFileSync(filePath, 'utf-8'))
      if (parsed) {
        result[key] = convertParsedSVG(parsed)
      }
    }
  }
  return result
}

export function loadLocalIconify(dir: string): IconifyJSON[] {
  return fs
    .readdirSync(dir)
    .map(item => path.join(dir, item))
    .filter(isDirectory)
    .map(item => ({
      prefix: item.split('\\').at(-1),
      icons: getLocalIconSet(item),
    })) as IconifyJSON[]
}