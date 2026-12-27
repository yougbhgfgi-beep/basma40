import { useEffect, useMemo, useState } from 'react'

export type CountdownParts = {
  total: number
  days: number
  hours: number
  minutes: number
  seconds: number
  done: boolean
}

function calc(target: string): CountdownParts {
  const t = new Date(target).getTime()
  const now = Date.now()
  const total = Math.max(0, t - now)
  const days = Math.floor(total / (1000 * 60 * 60 * 24))
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((total / (1000 * 60)) % 60)
  const seconds = Math.floor((total / 1000) % 60)
  return { total, days, hours, minutes, seconds, done: total <= 0 }
}

export function useCountdown(target: string, enabled = true) {
  const [parts, setParts] = useState<CountdownParts>(() => calc(target))
  useEffect(() => {
    if (!enabled || !target) return
    const id = window.setInterval(() => setParts(calc(target)), 1000)
    return () => window.clearInterval(id)
  }, [target, enabled])
  return parts
}

export type ElapsedParts = {
  years: number
  months: number
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calcElapsed(start: string): ElapsedParts {
  const s = new Date(start)
  const now = new Date()
  if (isNaN(s.getTime())) return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 }
  let years = now.getFullYear() - s.getFullYear()
  let months = now.getMonth() - s.getMonth()
  let days = now.getDate() - s.getDate()
  let hours = now.getHours() - s.getHours()
  let minutes = now.getMinutes() - s.getMinutes()
  let seconds = now.getSeconds() - s.getSeconds()

  if (seconds < 0) { seconds += 60; minutes -= 1 }
  if (minutes < 0) { minutes += 60; hours -= 1 }
  if (hours < 0) { hours += 24; days -= 1 }
  if (days < 0) {
    // days in previous month relative to now
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0)
    days += prevMonth.getDate()
    months -= 1
  }
  if (months < 0) { months += 12; years -= 1 }
  if (years < 0) return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 }
  return { years, months, days, hours, minutes, seconds }
}

export function useElapsed(start: string, enabled = true) {
  const [parts, setParts] = useState<ElapsedParts>(() => calcElapsed(start))
  useEffect(() => {
    if (!enabled || !start) return
    setParts(calcElapsed(start))
    const id = window.setInterval(() => setParts(calcElapsed(start)), 1000)
    return () => window.clearInterval(id)
  }, [start, enabled])
  return parts
}
