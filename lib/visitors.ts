import { createHash } from "node:crypto"
import { supabase } from "@/lib/supabase"

function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex")
}

export function extractIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0].trim()
  }
  const realIp = request.headers.get("x-real-ip")
  if (realIp) return realIp
  return "127.0.0.1"
}

export async function trackVisitor(ip: string): Promise<{ count: number; isNew: boolean }> {
  const hashed = hashIp(ip)

  const { error } = await supabase
    .from("visitors")
    .insert({ ip_hash: hashed })

  if (error) {
    if (error.code !== "23505") throw error
  }

  const { count } = await supabase
    .from("visitors")
    .select("*", { count: "exact", head: true })

  return { count: count ?? 0, isNew: !error }
}
