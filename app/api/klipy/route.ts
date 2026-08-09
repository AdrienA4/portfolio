import { NextResponse } from "next/server"
import { klipyApi, type KlipyGif } from "@/lib/klipy"

export const revalidate = 0

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("query")
  const page = Math.max(1, Number(searchParams.get("page")) || 1)
  const perPage = Math.min(24, Math.max(1, Number(searchParams.get("per_page")) || 6))

  let gifs: KlipyGif[]
  if (query) {
    gifs = await klipyApi.search(query, perPage, page)
  } else {
    gifs = await klipyApi.trending(perPage, page)
  }

  const mapped = gifs.map((g) => ({
    id: g.id,
    title: g.title,
    url: g.file?.sm?.gif?.url ?? g.file?.hd?.gif?.url ?? "",
  }))

  return NextResponse.json({ gifs: mapped })
}