import fs from 'fs'
import { posix } from 'node:path'
import { join } from 'path'

/**
 * 解析相对路径为绝对文件路径
 * @param {string} path - 相对路径
 */
function resolvePath(path: string) {
  // return toPosixPath(resolve(process.cwd(), path))
  return join(process.cwd(), path)
}

/**
 * 将给定的文件路径转换为 POSIX 风格
 * @param {string} path - 原始文件路径
 */
function toPosixPath(path: string) {
  return path.split(`\\`).join(posix.sep)
}

function isDirectory(path: string) {
  return fs.existsSync(path) && fs.statSync(path).isDirectory()
}

export {
  resolvePath,
  toPosixPath,
  isDirectory
}