import { readPackageJSON } from '@easy/node-utils'
import { mergeConfig } from 'vite'
import type { UserConfig, ConfigEnv, UserConfig as UserViteConfig } from 'vite'

import { loadDefaultLibraryPlugins } from '../plugins'
import { getCommonDefaultConfig } from '../utils/default'

async function defineLibraryConfig(config: UserConfig, _env: ConfigEnv): Promise<UserConfig> {
  const { dependencies = {}, peerDependencies = {} } = await readPackageJSON(process.cwd())
  const externalPkgs = [
    ...Object.keys(dependencies),
    ...Object.keys(peerDependencies),
  ]

  const libraryConfig: UserViteConfig = {
    build: {
      lib: {
        entry: 'src/index.ts',
        fileName: () => 'index.mjs',
        formats: ['es'],
      },
      rolldownOptions: {
        external: (id) => externalPkgs.some((pkg) => id === pkg || id.startsWith(`${pkg}/`)),
      },
    },
    plugins: config.plugins ? [] : await loadDefaultLibraryPlugins()
  }

  return mergeConfig(
    mergeConfig(
      await getCommonDefaultConfig(),
      libraryConfig
    ),
    config
  )
}

export { defineLibraryConfig }
