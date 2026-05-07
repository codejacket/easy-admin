// 给数组添加元素，自动去重
export function add(arr, items, equals = (a, b) => a === b) {
  for (const item of [].concat(items)) {
    if (!arr.some(a => equals(a, item))) {
      arr.push(item)
    }
  }
}
