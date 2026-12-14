import dayjs, { Dayjs } from 'dayjs'
import type { QUnitType, OpUnitType } from 'dayjs'
import durationPlugin from 'dayjs/plugin/duration'
import relativeTime from 'dayjs/plugin/relativeTime'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

dayjs.extend(durationPlugin)
dayjs.extend(relativeTime)
dayjs.extend(timezone)
dayjs.extend(utc)

export type DateTime = string | number | Date | Dayjs | undefined | null

/**
 * 将UTC时间转换为本地时间
 * @param dateTime UTC时间
 * @param format 时间格式
 * @returns 本地时间
 */
export function utcToLocal(dateTime: DateTime, format = 'YYYY-MM-DD HH:mm:ss') {
  return dayjs.utc(dateTime).local().format(format)
}

/**
 * 计算时间差
 * @param startTime 开始时间
 * @param endTime 结束时间
 * @param unit 时间单位
 * @returns 时间差
 */
export function diff(startTime: DateTime, endTime: DateTime, unit?: QUnitType | OpUnitType) {
  const start = dayjs(startTime)
  const end = dayjs(endTime)
  return end.diff(start, unit)
}

/**
 * 获取时间差
 * @param startTime 开始时间
 * @param endTime 结束时间
 * @returns 时间差
 */
export function getDuration(startTime: DateTime, endTime: DateTime = dayjs()) {
  const d = diff(startTime, endTime, 'second')
  return dayjs.duration(d, 'seconds')
}

/**
 * 获取当前时区
 * @returns 当前时区
 */
export function getSystemTimezone() {
  return dayjs.tz.guess()
}

/**
 * 自定义设置的时区
 */
let currentTimezone = getSystemTimezone()

/**
 * 设置默认时区
 * @param timezone
 */
export function setCurrentTimezone(timezone?: string) {
  currentTimezone = timezone || getSystemTimezone()
  dayjs.tz.setDefault(currentTimezone)
}

/**
 * 获取设置的时区
 * @returns 设置的时区
 */
export function getCurrentTimezone() {
  return currentTimezone
}
