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

export async function trackVisitor(ip: string): Promise<{ visitorNumber: number; isNew: boolean }> {
  const hashed = hashIp(ip)

  const { data: inserted, error } = await supabase
    .from("visitors")
    .insert({ ip_hash: hashed })
    .select("id")
    .single()

  if (error && error.code !== "23505") {
    throw error
  }

  if (inserted) {
    return { visitorNumber: inserted.id, isNew: true }
  }

  const { data: existing } = await supabase
    .from("visitors")
    .select("id")
    .eq("ip_hash", hashed)
    .single()

  if (!existing) throw new Error("Visitor record not found")

  return { visitorNumber: existing.id, isNew: false }
}
