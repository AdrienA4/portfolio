import { getBatteryAction } from "@/lib/battery-actions"

export type Battery = {
  level: number
  charging: boolean
  updatedAt: number
}

export const STALE_AFTER_MS = 15 * 60 * 1000

const batteryCache = new Map<string, Battery>()

export function peekBattery(id: string) {
  return batteryCache.get(id) ?? null
}

export async function fetchBattery(
  id: string,
  signal?: AbortSignal
): Promise<Battery> {
  const battery = await getBatteryAction(id)

  if (signal?.aborted) throw new DOMException("Aborted", "AbortError")
  if (!battery) throw new Error("Battery not found")

  batteryCache.set(id, battery)
  return battery
}

export function formatAge(updatedAt: number) {
  const age = Math.max(0, Date.now() - updatedAt)
  const minutes = Math.floor(age / 60_000)

  if (minutes < 1) return "just now"
  if (minutes < 60) return `${minutes}m ago`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`

  return `${Math.floor(hours / 24)}d ago`
}
