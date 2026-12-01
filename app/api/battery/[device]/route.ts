import { timingSafeEqual } from "node:crypto"
import { NextResponse } from "next/server"
import {
  readBattery,
  writeBattery,
  type StoredBattery,
} from "@/lib/battery-server"

export const dynamic = "force-dynamic"

const DEVICE_ID_PATTERN = /^[a-z0-9-]{1,32}$/

function validToken(authorization: string | null) {
  const token = process.env.BATTERY_TOKEN
  if (!token || !authorization?.startsWith("Bearer ")) return false

  const provided = Buffer.from(authorization.slice(7))
  const expected = Buffer.from(token)

  return (
    provided.length === expected.length && timingSafeEqual(provided, expected)
  )
}

function invalidRequest(reason: string) {
  return NextResponse.json(
    { error: "Invalid request", reason },
    { status: 400 }
  )
}

function parseLevel(value: unknown) {
  const candidate =
    typeof value === "string" && value.trim() !== "" ? Number(value) : value
  return typeof candidate === "number" && Number.isFinite(candidate)
    ? candidate
    : null
}

function parseCharging(value: unknown) {
  if (typeof value === "boolean") return value
  if (typeof value === "number") return value !== 0
  if (typeof value !== "string") return null

  const normalized = value.trim().toLowerCase()
  if (["true", "yes", "1", "charging", "full"].includes(normalized)) return true
  if (
    ["false", "no", "0", "not charging", "discharging", "unplugged"].includes(
      normalized
    )
  ) {
    return false
  }
  return null
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ device: string }> }
) {
  const { device } = await params
  if (!DEVICE_ID_PATTERN.test(device)) return invalidRequest("device")
  if (!validToken(request.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const battery = await readBattery(device)
  if (!battery) {
    return NextResponse.json(
      { error: "Battery not found" },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    )
  }

  return NextResponse.json(battery, {
    headers: { "Cache-Control": "no-store" },
  })
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ device: string }> }
) {
  const { device } = await params
  if (!DEVICE_ID_PATTERN.test(device)) return invalidRequest("device")
  if (!validToken(request.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return invalidRequest("body is not valid JSON")
  }

  if (typeof body !== "object" || body === null) {
    return invalidRequest("body is not an object")
  }

  const { level, charging } = body as {
    level?: unknown
    charging?: unknown
  }

  const parsedLevel = parseLevel(level)
  if (parsedLevel === null) {
    return invalidRequest(`level: ${JSON.stringify(level) ?? "missing"}`)
  }

  const parsedCharging = parseCharging(charging)
  if (parsedCharging === null) {
    return invalidRequest(`charging: ${JSON.stringify(charging) ?? "missing"}`)
  }

  const battery: StoredBattery = {
    level: Math.min(100, Math.max(0, Math.round(parsedLevel))),
    charging: parsedCharging,
    updatedAt: Date.now(),
  }

  await writeBattery(device, battery)

  return NextResponse.json({ ok: true })
}
