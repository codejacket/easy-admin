enum DetectorType {
  Unknown = -1,
  RegToString = 0, // Check according to regular
  DefineId, // detect based on dom id
  Size, // Detect based on window size // After version 0.3.5, this probe is not enabled by default
  DateToString, // check against Date.toString
  FuncToString, // check according to Function.toString
  Debugger, // According to breakpoint detection, it is only valid in the case of ios chrome real machine
  Performance, // Performance detection based on log big data
  DebugLib, // Detect third-party debugging tools eruda and vconsole
}

// 配置请参考 https://github.com/theajack/disable-devtool
interface PluginDisableDevtoolOptions {
  md5?: string
  url?: string
  tkName?: string
  // cspell:disable-next-line
  ondevtoolopen?(type: DetectorType, next: Function): void
  // cspell:disable-next-line
  ondevtoolclose?(): void
  interval?: number
  disableMenu?: boolean
  stopIntervalTime?: number
  clearIntervalWhenDevOpenTrigger?: boolean
  detectors?: Array<DetectorType>
  clearLog?: boolean
  disableSelect?: boolean
  disableInputSelect?: boolean
  disableCopy?: boolean
  disableCut?: boolean
  disablePaste: boolean
  ignore?: (string | RegExp)[] | null | (() => boolean)
  disableIframeParents?: boolean
  timeOutUrl?: string
  rewriteHTML?: string
}

export default function (options: PluginDisableDevtoolOptions = { disablePaste: true }) {
  return {
    name: 'disable-devtool',
    enforce: 'pre',
    transform(code: string, id: string) {
      if (/src\/main\.(js|ts)$/.test(id)) {
        // 开启防调试
        code = code.concat(`
              import DisableDevtool from 'disable-devtool'
              DisableDevtool(${JSON.stringify(options)})
            `)
        return {
          code,
          map: null,
        }
      }
    }
  }
}
