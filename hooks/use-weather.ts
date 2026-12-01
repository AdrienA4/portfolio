"use client"

import { useEffect, useState } from "react"
import { fetchWeather, type Weather } from "@/lib/weather"

export function useWeather() {
  const [weather, setWeather] = useState<Weather | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetchWeather(controller.signal)
      .then(setWeather)
      .catch((error) => {
        if (error.name !== "AbortError") setFailed(true)
      })

    return () => controller.abort()
  }, [])

  return { weather, failed }
}
