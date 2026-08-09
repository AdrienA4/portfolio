import "server-only"

const KLIPY_BASE = "https://api.klipy.com/api/v1"

const klipyApiKey = process.env.klipy_api_key

if (!klipyApiKey) {
  throw new Error("Missing klipy_api_key in environment")
}

export type KlipyGif = {
  id: number
  slug: string
  title: string
  file: {
    sm: { gif: { url: string } }
    hd?: { gif: { url: string } }
  }
}

async function klipyRequest(
  path: string,
  params: Record<string, string | number | undefined>
) {
  const url = new URL(`${KLIPY_BASE}/${klipyApiKey}/gifs/${path}`)
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      url.searchParams.set(key, String(value))
    }
  }

  const res = await fetch(url)

  if (!res.ok) {
    throw new Error(`Klipy API error: ${res.status}`)
  }

  const json = (await res.json()) as {
    result: boolean
    data: { data: KlipyGif[] }
  }

  return json.data?.data ?? []
}

export const klipyApi = {
  async trending(perPage = 24, page = 1) {
    return klipyRequest("trending", { per_page: perPage, page, locale: "us" })
  },

  async search(query: string, perPage = 24, page = 1) {
    return klipyRequest("search", {
      q: query,
      per_page: perPage,
      page,
      locale: "us",
    })
  },
}