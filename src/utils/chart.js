import { DateTime } from 'luxon'
import 'chartjs-adapter-luxon'

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export function months(config) {
  const cfg = config || {}
  const count = cfg.count || 12
  const { section } = cfg
  const values = []
  let i; let
    value

  for (i = 0; i < count; i += 1) {
    value = MONTHS[Math.ceil(i) % 12]
    values.push(value.substring(0, section))
  }

  return values
}

export function newDate(days) {
  return DateTime.now().plus({ days }).toJSDate()
}

export function newDateString(days) {
  return DateTime.now().plus({ days }).toISO()
}

export function parseISODate(str) {
  return DateTime.fromISO(str)
}
