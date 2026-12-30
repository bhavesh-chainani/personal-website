// Adapted from bhavesh-chainani/watch-assembler @ 8c192fa, lib/clock.ts
// NH series, 21,600 vibrations per hour.
const beats = 6
const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
export function reading(now: Date) {
  const seconds = now.getSeconds() + Math.floor((now.getMilliseconds() * beats) / 1000) / beats
  const minutes = now.getMinutes() + seconds / 60
  const hours = (now.getHours() % 12) + minutes / 60
  return {
    weekday: weekdays[now.getDay()],
    date: String(now.getDate()),
    hour: (hours * Math.PI) / 6,
    minute: (minutes * Math.PI) / 30,
    second: (seconds * Math.PI) / 30,
  }
}
export type Reading = ReturnType<typeof reading>

// Each tick samples wall time so suspended tabs and delayed frames never accumulate drift.
export function followClock(rate: 'sweep' | 'minuteHand' | 'calendar', draw: (time: Date) => void) {
  let timer: number | undefined
  function tick() {
    window.clearTimeout(timer)
    if (document.hidden) return
    const now = new Date()
    draw(now)
    const ms = now.getMilliseconds()
    const wait =
      rate === 'sweep'
        ? Math.ceil(((Math.floor((ms * beats) / 1000) + 1) * 1000) / beats) - ms
        : rate === 'minuteHand'
          ? 1000 - ms
          : 60000 - now.getSeconds() * 1000 - ms
    timer = window.setTimeout(tick, Math.max(1, now.getTime() + wait - Date.now()))
  }
  document.addEventListener('visibilitychange', tick)
  tick()
  return () => {
    window.clearTimeout(timer)
    document.removeEventListener('visibilitychange', tick)
  }
}
