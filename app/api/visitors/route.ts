import { type NextRequest, NextResponse } from "next/server"
import {
  VISITOR_COOKIE,
  VISITOR_COOKIE_MAX_AGE,
  createVisitorId,
  getVisitorCount,
  isBotRequest,
  isPrefetchRequest,
  isRateLimited,
  isSameOrigin,
  isVisitorCounterConfigured,
  isVisitorId,
  recordVisitor,
} from "@/lib/visitors"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

const NO_STORE_HEADERS = { "Cache-Control": "no-store" }

function unavailableResponse() {
  return NextResponse.json(
    { error: "unavailable" },
    { status: 503, headers: NO_STORE_HEADERS }
  )
}

export async function GET() {
  if (!isVisitorCounterConfigured()) {
    return unavailableResponse()
  }

  try {
    const visitors = await getVisitorCount()
    if (visitors === null) return unavailableResponse()

    return NextResponse.json(
      { visitors },
      {
        headers: {
          "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
        },
      }
    )
  } catch (error) {
    console.error("Failed to read visitor count", error)
    return unavailableResponse()
  }
}

export async function POST(request: NextRequest) {
  if (!isVisitorCounterConfigured()) {
    return unavailableResponse()
  }

  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { error: "forbidden" },
      { status: 403, headers: NO_STORE_HEADERS }
    )
  }

  if (
    isPrefetchRequest(request) ||
    request.headers.get("sec-fetch-mode") === "navigate"
  ) {
    return new NextResponse(null, {
      status: 204,
      headers: NO_STORE_HEADERS,
    })
  }

  if (isBotRequest(request)) {
    return new NextResponse(null, {
      status: 204,
      headers: NO_STORE_HEADERS,
    })
  }

  try {
    if (await isRateLimited(request)) {
      return NextResponse.json(
        { error: "rate_limited" },
        {
          status: 429,
          headers: { ...NO_STORE_HEADERS, "Retry-After": "60" },
        }
      )
    }

    const existingVisitorId = request.cookies.get(VISITOR_COOKIE)?.value
    const visitorId = isVisitorId(existingVisitorId)
      ? existingVisitorId
      : createVisitorId()

    const visitors = await recordVisitor(visitorId)
    if (visitors === null) return unavailableResponse()

    const response = NextResponse.json(
      { visitors },
      { headers: NO_STORE_HEADERS }
    )

    response.cookies.set({
      name: VISITOR_COOKIE,
      value: visitorId,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: VISITOR_COOKIE_MAX_AGE,
    })

    return response
  } catch (error) {
    console.error("Failed to record visitor", error)
    return unavailableResponse()
  }
}
