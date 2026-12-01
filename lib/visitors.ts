import "server-only"

import { createHash, randomUUID } from "node:crypto"
import { isbot } from "isbot"
import { redis } from "@/lib/redis"

export const VISITOR_COOKIE = "visitor_id"
export const VISITOR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

const RATE_LIMIT_MAX = 30
const RATE_LIMIT_WINDOW_SECONDS = 60
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

const environment =
  process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "development"
const prefix = `portfolio:${environment}:`
const visitorsKey = `${prefix}visitors:all`
const rateLimitPrefix = `${prefix}ratelimit:`

let warnedAboutMissingConfig = false

function getRedis() {
  if (!redis && !warnedAboutMissingConfig) {
    warnedAboutMissingConfig = true
    console.warn(
      "Visitor counter is disabled: set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN."
    )
  }

  return redis
}

export function isVisitorCounterConfigured() {
  return Boolean(redis)
}

export function isVisitorId(value: string | undefined): value is string {
  return typeof value === "string" && UUID_PATTERN.test(value)
}

export function createVisitorId() {
  return randomUUID()
}

export async function getVisitorCount(): Promise<number | null> {
  const client = getRedis()
  if (!client) return null

  return client.scard(visitorsKey)
}

export async function recordVisitor(visitorId: string): Promise<number | null> {
  const client = getRedis()
  if (!client) return null

  const [, visitors] = await client
    .pipeline()
    .sadd(visitorsKey, visitorId)
    .scard(visitorsKey)
    .exec()

  return visitors
}

export async function isRateLimited(request: Request): Promise<boolean> {
  const client = getRedis()
  if (!client) return false

  const ip = getClientIp(request)
  if (!ip) return false

  const bucket = Math.floor(Date.now() / (RATE_LIMIT_WINDOW_SECONDS * 1000))
  const key = `${rateLimitPrefix}${hashIp(ip)}:${bucket}`

  const [count] = await client
    .pipeline()
    .incr(key)
    .expire(key, RATE_LIMIT_WINDOW_SECONDS * 2)
    .exec()

  return count > RATE_LIMIT_MAX
}

export function isBotRequest(request: Request) {
  const userAgent = request.headers.get("user-agent")
  return !userAgent || isbot(userAgent)
}

export function isPrefetchRequest(request: Request) {
  const purpose =
    request.headers.get("sec-purpose") ?? request.headers.get("purpose")

  return (
    request.headers.get("next-router-prefetch") === "1" ||
    request.headers.get("rsc") === "1" ||
    purpose?.toLowerCase().includes("prefetch") === true
  )
}

export function isSameOrigin(request: Request) {
  const host = getRequestHost(request)
  if (!host) return false

  const origin = request.headers.get("origin")
  if (origin) {
    try {
      return new URL(origin).host === host
    } catch {
      return false
    }
  }

  const referer = request.headers.get("referer")
  if (referer) {
    try {
      return new URL(referer).host === host
    } catch {
      return false
    }
  }

  return request.headers.get("sec-fetch-site") === "same-origin"
}

function getRequestHost(request: Request) {
  const forwardedHost = request.headers.get("x-forwarded-host")
  if (forwardedHost) return forwardedHost.split(",")[0]?.trim() || null

  return request.headers.get("host")
}

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for")
  if (forwardedFor) return forwardedFor.split(",")[0]?.trim() || null

  return request.headers.get("x-real-ip")
}

function hashIp(ip: string) {
  const salt = process.env.VISITOR_HASH_SALT ?? "portfolio-visitors"

  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 16)
}
