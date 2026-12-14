/**
 * 判断是否为外部链接
 */
export function isExternal(url: string): boolean {
  return /^(http|https):\/\/[^"']+$/.test(url)
}

/**
 * 判断是否为blob格式
 */
export function isBlob(data?: Blob): boolean {
  if (data) {
    return data.type !== 'application/json'
  }
  return false
}

/**
 * 校验中文
 */
export function isChinese(str: string): boolean {
  return /^[\u4e00-\u9fa5]+$/.test(str)
}

/**
 * 验证邮箱格式
 */
export function validEmail(email: string): boolean {
  const reg =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  return reg.test(email)
}

/**
 * 验证手机号格式(中国大陆)
 */
export function validPhoneNumber(str: string): boolean {
  return /^1[3-9]\d{9}$/.test(str)
}

/**
 * 校验身份证 18位 / 15位老身份证
 */
export function validIdCard(idCard: string): boolean {
  const reg18 = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/
  const reg15 = /^[1-9]\d{5}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}$/
  return reg18.test(idCard) || reg15.test(idCard)
}

/**
 * 校验是否合法IP地址 v4
 */
export function validIpv4(ip: string): boolean {
  return /^((25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(25[0-5]|2[0-4]\d|[01]?\d\d?)$/.test(ip)
}
