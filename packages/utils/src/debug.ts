// 打印日志并返回值
export function log<T>(obj: T): T {
  console.log(obj)
  return obj
}

// 打印变量类型并返回值
export function type<T>(obj: T): T {
  console.log(typeof obj)
  return obj
}
