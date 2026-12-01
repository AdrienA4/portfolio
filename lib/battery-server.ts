import "server-only"

import { redis } from "@/lib/redis"

export type StoredBattery = {
  level: number
  charging: boolean
  updatedAt: number
}

function getRedis() {
  if (!redis) {
    throw new Error(
      "Battery reporting requires UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN."
    )
  }

  return redis
}

export function readBattery(id: string) {
  return getRedis().get<StoredBattery>(`battery:${id}`)
}

export async function writeBattery(id: string, value: StoredBattery) {
  await getRedis().set(`battery:${id}`, value)
}
