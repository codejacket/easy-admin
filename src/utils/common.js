// 方法重载
export function overloadFn(...methods) {
  return function (...args) {
    for (let { types, method } of methods) {
      let ts = types?.split?.(' ') || types
      if (
        ts.length === args.length &&
        ts.every((type, i) => {
          let t = Object.prototype.toString.call(args[i])
          return type === 'any' || type === t.slice(8, -1).toLowerCase()
        })
      ) {
        return method(...args)
      }
    }
  }
}

// 判断两个对象是否相等
export function isEqual(obj1, obj2) {
  return JSON.stringify(obj1) === JSON.stringify(obj2)
}

// 打印日志并返回值
export function log(obj) {
  console.log(obj)
  return obj
}
