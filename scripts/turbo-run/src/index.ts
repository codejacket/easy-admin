import { chalk } from '@easy/node-utils'
import { cac } from 'cac'
import { consola } from 'consola'

import { run } from './run'

async function main() {
    const turboRun = cac('turbo-run')

    turboRun
        .command('[script]')
        .usage(`Run turbo interactively.`)
        .action(async (command: string) => {
            await run({ command })
        })

    turboRun.usage('turbo-run')
    turboRun.help()

    try {
        turboRun.parse(process.argv, { run: false })
        await turboRun.runMatchedCommand()
    } catch (error) {
        consola.error(chalk.red('Invalid command!'))
        consola.error(error)
        process.exit(1)
    }
}

main().catch((error) => {
    consola.error(error)
    process.exit(1)
})