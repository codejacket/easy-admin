// 给数组添加元素，自动去重
export function addUniq(arr: any[], items: any | any[], equals = (a: any, b: any) => a === b) {
  for (const item of ([] as any[]).concat(items)) {
    if (!arr.some(a => equals(a, item))) {
      arr.push(item)
    }
  }
}
