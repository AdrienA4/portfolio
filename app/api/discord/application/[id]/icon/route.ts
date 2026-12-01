import { NextResponse } from "next/server"

export const revalidate = 86400

const APPLICATION_ID_PATTERN = /^\d{1,32}$/

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  if (!APPLICATION_ID_PATTERN.test(id)) {
    return NextResponse.json(
      { error: "Invalid application ID" },
      { status: 400 }
    )
  }

  const response = await fetch(
    `https://discord.com/api/v10/applications/${id}/rpc`,
    { next: { revalidate: 86400 } }
  )
  if (!response.ok) {
    return NextResponse.json(
      { error: "Application not found" },
      { status: 404 }
    )
  }

  const application: unknown = await response.json()
  if (
    typeof application !== "object" ||
    application === null ||
    !("icon" in application) ||
    typeof application.icon !== "string"
  ) {
    return NextResponse.json(
      { error: "Application icon not found" },
      { status: 404 }
    )
  }

  const iconUrl = new URL(
    `https://cdn.discordapp.com/app-icons/${id}/${application.icon}.png`
  )
  iconUrl.searchParams.set("size", "128")

  return NextResponse.redirect(iconUrl, {
    headers: {
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  })
}
