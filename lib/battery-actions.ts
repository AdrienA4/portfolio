"use server"

import { headers } from "next/headers"
import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"
import { readBattery } from "@/lib/battery-server"

const DEVICE_ID_PATTERN = /^[a-z0-9-]{1,32}$/

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.fixedWindow(20, "1 m"),
  prefix: "ratelimit:battery",
})

async function getClientId() {
  const requestHeaders = await headers()
  const forwarded = requestHeaders.get("x-forwarded-for")

  return (
    forwarded?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown"
  )
}

export async function getBatteryAction(id: string) {
  if (typeof id !== "string" || !DEVICE_ID_PATTERN.test(id)) return null

  const { success } = await ratelimit.limit(await getClientId())
  if (!success) return null

  return (await readBattery(id)) ?? null
}
