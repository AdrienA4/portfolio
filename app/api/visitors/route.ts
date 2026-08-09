import { NextResponse } from "next/server"
import { trackVisitor, extractIp } from "@/lib/visitors"
import { checkRateLimit } from "@/lib/rate-limit"

const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN

export async function POST(request: Request) {
  const origin = request.headers.get("origin")
  if (ALLOWED_ORIGIN && origin && origin !== ALLOWED_ORIGIN) {
    return NextResponse.json({ error: "nuh uh buddy" }, { status: 403 })
  }

  const ip = extractIp(request)
  const rate = checkRateLimit(ip)

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "too many requests" },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((rate.resetAt - Date.now()) / 1000)),
          "X-RateLimit-Remaining": "0",
        },
      }
    )
  }

  const result = await trackVisitor(ip)
  return NextResponse.json(
    result,
    {
      headers: {
        "X-RateLimit-Remaining": String(rate.remaining),
      },
    }
  )
}

export async function GET(request: Request) {
  const ip = extractIp(request)
  const rate = checkRateLimit(ip)
  return NextResponse.json(
    {
      message: "not today lil bro"
    },
    {
      headers: {
        "X-RateLimit-Remaining": String(rate.remaining),
      },
    }
  )
}
