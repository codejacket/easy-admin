export function isWindowsOs() {
  const windowsRegex = /windows|win32/i
  return windowsRegex.test(navigator.userAgent)
}