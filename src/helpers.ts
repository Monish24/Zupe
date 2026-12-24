import placeholder from '@/assets/img/placeholder-imgnotfound.jpg'
import type { Image } from '@/types'

// The first cover, or the placeholder when there is none.
export function cover(item?: { images?: Image[] } | null): string {
  return item?.images?.[0]?.url || placeholder
}

// The same cover as a CSS background
export function background(item?: { images?: Image[] } | null) {
  return { backgroundImage: `url("${cover(item).replace(/"/g, '%22')}")` }
}

// 83000 -> "01:23"
export function getTime(ms: number): string {
  const tmp = new Date(ms || 0).toISOString().slice(11, 19)
  return tmp.startsWith('00') ? tmp.slice(3) : tmp
}

export function capitalizeFirstLetter(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''
}

// "2021-11-05" -> "5/11/2021". Older releases may only have a year.
export function formatDate(date: string): string {
  return (date || '').split('-').map((part) => part.replace(/^0/, '')).reverse().join('/')
}

export function message(e: unknown): string {
  return e instanceof Error ? e.message : 'Something went wrong'
}
