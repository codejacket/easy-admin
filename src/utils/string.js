// 字符串大小写/格式风格转换
export function formatCase(str, from = 'xX', to = 'x-x') {
  function getRule(str) {
    if (/[xX]{1}([xX]{1}|[\s-_]{1}[xX]{1})/.test(str)) {
      return {
        upperFirst: str[0] === 'X',
        separator: str.length === 2 ? '' : str[1],
        upperBehind: str[str.length - 1] === 'X',
      }
    }
  }

  let fromRule = getRule(from)
  let toRule = getRule(to)
  return str
    .split(fromRule.separator === '' ? /(?=[A-Z])/ : fromRule.separator)
    .map((word, i) => {
      return (toRule.upperFirst && i === 0) || (toRule.upperBehind && i !== 0)
        ? word.charAt(0).toUpperCase() + word.slice(1)
        : word.charAt(0).toLowerCase() + word.slice(1)
    })
    .join(toRule.separator)
}
